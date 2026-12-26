import { Router } from "express";
import { Prisma } from "@prisma/client";
import { prisma } from "../config/prisma";
import { requireAuth, AuthedRequest } from "../middleware/auth";
import { ensureUsuario } from "../lib/usuario";

const router = Router();

router.use(requireAuth);

export type OnboardingDraft = {
  step: number;
  nombre: string;
  region: string;
  comuna: string;
  direccion: string;
  cantidadPersonas: string;
};

const MAX_ONBOARDING_STEP = 4;

function sanitizeDraft(raw: unknown): OnboardingDraft {
  const obj = raw && typeof raw === "object" ? (raw as Record<string, unknown>) : {};
  const rawStep = Number(obj.step);
  const step = Number.isFinite(rawStep)
    ? Math.min(MAX_ONBOARDING_STEP, Math.max(0, Math.trunc(rawStep)))
    : 0;
  const toStr = (v: unknown, fallback = "") =>
    typeof v === "string" ? v.slice(0, 200) : fallback;

  return {
    step,
    nombre: toStr(obj.nombre),
    region: toStr(obj.region),
    comuna: toStr(obj.comuna),
    direccion: toStr(obj.direccion),
    cantidadPersonas: toStr(obj.cantidadPersonas, "1") || "1",
  };
}

// GET /api/onboarding → indica si el usuario ya completó el onboarding
// (tiene al menos un hogar), devuelve el hogar activo guardado en BD (con
// fallback al primero si no hay uno asignado o ya no existe) y, si sigue
// pendiente, el borrador/paso guardado en BD para retomar desde cualquier dispositivo.
router.get("/", async (req: AuthedRequest, res) => {
  try {
    const [hogares, usuario] = await Promise.all([
      prisma.hogar.findMany({
        where: { usuarioId: req.userId! },
        select: { id: true },
        orderBy: { createdAt: "asc" },
      }),
      prisma.usuario.findUnique({
        where: { id: req.userId! },
        select: { hogarActivoId: true, onboardingDraft: true },
      }),
    ]);

    const completed = hogares.length > 0;

    if (!completed) {
      return res.json({
        completed: false,
        hogarCount: 0,
        hogarId: null,
        draft: usuario?.onboardingDraft ? sanitizeDraft(usuario.onboardingDraft) : null,
      });
    }

    const storedActive = usuario?.hogarActivoId ?? null;
    const validStored = storedActive && hogares.some((h) => h.id === storedActive);
    const effectiveHogarId = validStored ? storedActive : hogares[0].id;

    // Si el usuario aún no tenía hogarActivoId guardado (o apuntaba a uno eliminado),
    // lo sincronizamos en BD para que quede consistente en todos los dispositivos.
    if (usuario && usuario.hogarActivoId !== effectiveHogarId) {
      await prisma.usuario.update({
        where: { id: req.userId! },
        data: { hogarActivoId: effectiveHogarId },
      });
    }

    res.json({
      completed: true,
      hogarCount: hogares.length,
      hogarId: effectiveHogarId,
      draft: null,
    });
  } catch (err) {
    res.status(500).json({ error: "Error al consultar el onboarding" });
  }
});

// PATCH /api/onboarding/draft → guarda el paso actual y los campos del borrador
// del onboarding en BD para poder retomar desde cualquier dispositivo.
router.patch("/draft", async (req: AuthedRequest, res) => {
  try {
    const usuario = await ensureUsuario(req);
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const count = await prisma.hogar.count({ where: { usuarioId: req.userId! } });
    if (count > 0) {
      return res.status(400).json({ error: "El onboarding ya fue completado" });
    }

    const draft = sanitizeDraft(req.body);
    await prisma.usuario.update({
      where: { id: req.userId! },
      data: { onboardingDraft: draft },
    });

    res.json({ draft });
  } catch (err) {
    res.status(500).json({ error: "Error al guardar el borrador del onboarding" });
  }
});

// POST /api/onboarding → crea el primer hogar (completa el onboarding),
// lo marca como hogarActivoId y limpia el borrador en la misma transacción.
router.post("/", async (req: AuthedRequest, res) => {
  const { nombre, region, comuna, direccion, cantidadPersonas } = req.body ?? {};
  if (!nombre || !region || !comuna || !direccion) {
    return res
      .status(400)
      .json({ error: "Faltan datos: nombre, region, comuna y direccion son obligatorios" });
  }

  try {
    const usuario = await ensureUsuario(req);
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    const count = await prisma.hogar.count({ where: { usuarioId: req.userId! } });
    if (count > 0) {
      return res.status(400).json({ error: "Ya tienes un hogar creado" });
    }

    const hogar = await prisma.$transaction(async (tx) => {
      const created = await tx.hogar.create({
        data: {
          usuarioId: req.userId!,
          nombre,
          region,
          comuna,
          direccion,
          cantidadPersonas: Math.max(1, Number(cantidadPersonas) || 1),
        },
      });

      await tx.usuario.update({
        where: { id: req.userId! },
        data: {
          hogarActivoId: created.id,
          onboardingDraft: Prisma.DbNull,
        },
      });

      return created;
    });

    res.status(201).json({ completed: true, hogar });
  } catch (err) {
    res.status(500).json({ error: "Error al crear el hogar" });
  }
});

export default router;