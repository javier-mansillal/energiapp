import { Router } from "express";
import { prisma } from "../config/prisma";
import { requireAuth, AuthedRequest } from "../middleware/auth";
import { ensureUsuario } from "../lib/usuario";

const router = Router();

// Todas las rutas de usuario requieren sesión válida.
router.use(requireAuth);

// GET /api/usuario → perfil del usuario autenticado.
// Si la fila no existe (p.ej. el trigger de Supabase no la creó), se crea
// con los datos del JWT ya verificado por el middleware.
router.get("/", async (req: AuthedRequest, res) => {
  try {
    const usuario = await ensureUsuario(req);
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }

    res.json(usuario);
  } catch (err) {
    res.status(500).json({ error: "Error al consultar el usuario" });
  }
});

// PATCH /api/usuario → actualiza el perfil del usuario autenticado.
// Solo puede modificar su propio perfil: el id sale del token verificado.
router.patch("/", async (req: AuthedRequest, res) => {
  const body = req.body ?? {};
  const data: Record<string, unknown> = {};

  const { nombre } = body;
  if (nombre !== undefined) {
    const nombreTrim = typeof nombre === "string" ? nombre.trim() : "";
    if (!nombreTrim) {
      return res.status(400).json({ error: "El nombre no puede estar vacío" });
    }
    if (nombreTrim.length > 80) {
      return res
        .status(400)
        .json({ error: "El nombre es demasiado largo (máx. 80 caracteres)" });
    }
    data.nombre = nombreTrim;
  }

  // Consentimiento para comparaciones anónimas con otros usuarios de la app.
  if (body.permiteComparaciones !== undefined) {
    data.permiteComparaciones = Boolean(body.permiteComparaciones);
  }

  // Hogar actualmente seleccionado por el usuario (validando pertenencia).
  if (body.hogarActivoId !== undefined) {
    const hogarActivoId =
      typeof body.hogarActivoId === "string" ? body.hogarActivoId.trim() : "";
    if (!hogarActivoId) {
      return res.status(400).json({ error: "hogarActivoId inválido" });
    }
    try {
      const hogar = await prisma.hogar.findFirst({
        where: { id: hogarActivoId, usuarioId: req.userId! },
        select: { id: true },
      });
      if (!hogar) {
        return res.status(404).json({ error: "Hogar no encontrado" });
      }
      data.hogarActivoId = hogar.id;
    } catch (err) {
      return res.status(500).json({ error: "Error al validar el hogar activo" });
    }
  }

  try {
    const usuario = await prisma.usuario.update({
      where: { id: req.userId! },
      data,
    });
    res.json(usuario);
  } catch (err) {
    res.status(500).json({ error: "Error al actualizar el usuario" });
  }
});

export default router;