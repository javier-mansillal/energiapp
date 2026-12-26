import { decodeJwt } from "jose";
import type { Usuario } from "@prisma/client";
import { prisma } from "../config/prisma";
import type { AuthedRequest } from "../middleware/auth";

// Obtiene la fila de Usuario autenticado en la BD. Si todavía no existe
// (p.ej. el trigger de Supabase no alcanzó a crearla), la crea a partir del
// JWT ya verificado por requireAuth. Maneja condiciones de carrera si dos
// requests paralelos llegan al mismo tiempo en el primer ingreso.
export async function ensureUsuario(req: AuthedRequest): Promise<Usuario | null> {
  const userId = req.userId!;
  const existing = await prisma.usuario.findUnique({ where: { id: userId } });
  if (existing) return existing;

  if (!req.token) return null;

  const payload = decodeJwt(req.token);
  const email = payload.email as string | undefined;
  const provider = (payload.app_metadata as { provider?: string } | undefined)?.provider;
  if (!email) return null;

  try {
    return await prisma.usuario.create({
      data: {
        id: userId,
        email,
        oauthProvider: provider === "azure" ? "azure" : "google",
        oauthId: userId,
      },
    });
  } catch {
    // Si otro request concurrente creó el usuario en paralelo, lo re-leemos.
    return prisma.usuario.findUnique({ where: { id: userId } });
  }
}
