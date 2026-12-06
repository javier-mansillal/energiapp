import type { ReactNode } from 'react'
import { Link } from 'react-router'
import {
  ShieldCheck,
  UserCheck,
  FileText,
  Lock,
  Trash2,
  ArrowLeft,
  ExternalLink,
  EyeOff,
  Check,
  Sparkles,
} from 'lucide-react'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import { Badge } from '@/components/ui/badge'
import { buttonVariants } from '@/components/ui/button-variants'
import { Card, CardContent } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'

const sections = [
  { id: 'resumen', number: '01', title: 'Alcance' },
  { id: 'autenticacion', number: '02', title: 'Inicio de sesión (OAuth)' },
  { id: 'boletas', number: '03', title: 'Boletas en PDF' },
  { id: 'terceros', number: '04', title: 'Privacidad y terceros' },
  { id: 'eliminacion', number: '05', title: 'Eliminación de datos' },
]

const highlights = [
  {
    icon: UserCheck,
    title: 'Solo perfil básico',
    text: 'Nombre, correo y foto vía Google o Microsoft únicamente para iniciar sesión.',
  },
  {
    icon: FileText,
    title: 'Boletas solo para ti',
    text: 'Tus PDFs se analizan exclusivamente para mostrarte tu consumo y ahorro.',
  },
  {
    icon: EyeOff,
    title: 'Cero venta a terceros',
    text: 'Nunca vendemos, alquilamos ni compartimos tu información comercialmente.',
  },
]

const oauthRows = [
  {
    field: 'Nombre',
    purpose: 'Identificar y personalizar tu perfil dentro de la plataforma.',
  },
  {
    field: 'Correo electrónico',
    purpose: 'Crear tu cuenta, autenticar tu acceso y evitar duplicados.',
  },
  {
    field: 'Foto de perfil',
    purpose: 'Mostrar tu imagen de cuenta de forma visual durante la sesión.',
  },
]

interface PolicySectionProps {
  id: string
  number: string
  label: string
  title: string
  children: ReactNode
}

function PolicySection({ id, number, label, title, children }: PolicySectionProps) {
  return (
    <section id={id} className="scroll-mt-28 space-y-4">
      <div className="flex items-center gap-2 text-xs font-mono text-amber-500 dark:text-amber-400">
        <span>{number}</span>
        <span>—</span>
        <span className="uppercase tracking-wider font-sans font-semibold">{label}</span>
      </div>
      <h2 className="text-2xl font-bold tracking-tight">{title}</h2>
      {children}
    </section>
  )
}

export default function Privacidad() {
  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-amber-500/30 selection:text-amber-300 flex flex-col">
      <Navbar />

      {/* Cabecera editorial */}
      <header className="relative pt-28 pb-12 px-6 border-b border-border/50 bg-linear-to-b from-amber-500/6 via-transparent to-transparent">
        <div className="max-w-5xl mx-auto">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground hover:text-amber-500 dark:hover:text-amber-400 transition-colors mb-6"
          >
            <ArrowLeft className="size-3.5" />
            Volver al inicio
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-4">
            <Badge
              variant="secondary"
              className="gap-1.5 px-3 py-1 text-xs rounded-full border-amber-500/40 text-amber-600 dark:text-amber-400"
            >
              <ShieldCheck className="size-3.5" />
              Documento público
            </Badge>
            <span className="text-xs text-muted-foreground">
              Energiapp · Protección de datos
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight">
            Política de Privacidad
          </h1>

          <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed max-w-2xl">
            Explicamos de forma directa qué datos recibe Energiapp cuando inicias sesión
            con Google o Microsoft, cómo tratamos las boletas eléctricas que subes y cómo
            puedes eliminar tu información en cualquier momento.
          </p>

          {/* Franja de resumen rápido */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-border/50">
            {highlights.map(({ icon: Icon, title, text }) => (
              <div key={title} className="flex items-start gap-3">
                <div className="p-2 rounded-lg bg-amber-500/10 shrink-0 mt-0.5">
                  <Icon className="size-4 text-amber-500 dark:text-amber-400" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{title}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground leading-relaxed">
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Cuerpo del documento (Índice lateral + Lectura) */}
      <main className="flex-1 px-6 py-14 max-w-5xl w-full mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[210px_1fr] gap-12 items-start">
          {/* Índice fijo en escritorio */}
          <aside className="hidden lg:block sticky top-28">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              En esta página
            </p>
            <nav aria-label="Índice de Política de Privacidad">
              <ul className="space-y-1 border-l border-border/60">
                {sections.map((section) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="group flex items-center gap-2.5 pl-3.5 py-1.5 -ml-px border-l border-transparent hover:border-amber-500 text-sm text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <span className="font-mono text-[11px] text-muted-foreground/70 group-hover:text-amber-500 dark:group-hover:text-amber-400">
                        {section.number}
                      </span>
                      <span>{section.title}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          {/* Contenido editorial */}
          <article className="max-w-2xl space-y-12">
            <PolicySection
              id="resumen"
              number="01"
              label="Alcance"
              title="Compromiso de transparencia"
            >
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Esta Política de Privacidad describe cómo{' '}
                <span className="font-medium text-foreground">Energiapp</span> recopila,
                utiliza y protege la información personal cuando accedes a nuestra
                plataforma web para monitorear y analizar tu consumo eléctrico doméstico.
              </p>
            </PolicySection>

            <Separator />

            <PolicySection
              id="autenticacion"
              number="02"
              label="Autenticación"
              title="Datos recopilados mediante OAuth (Google y Microsoft)"
            >
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Al iniciar sesión con tu cuenta de{' '}
                <span className="font-medium text-foreground">Google</span> o{' '}
                <span className="font-medium text-foreground">Microsoft</span>, utilizamos
                autenticación OAuth para verificar tu identidad sin almacenar contraseñas.
                En ambos proveedores solicitamos únicamente los datos básicos de perfil
                estrictamente necesarios para identificar tu cuenta:
              </p>

              <div className="rounded-xl border border-border/70 overflow-hidden">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-muted/40 border-b border-border/70">
                      <th className="py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground w-40">
                        Dato
                      </th>
                      <th className="py-2.5 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Finalidad exclusiva
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border/50 text-sm">
                    {oauthRows.map((row) => (
                      <tr key={row.field} className="bg-background/40">
                        <td className="py-3 px-4 font-medium text-foreground align-top">
                          {row.field}
                        </td>
                        <td className="py-3 px-4 text-muted-foreground leading-relaxed">
                          {row.purpose}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                No solicitamos permisos para leer tus correos electrónicos, contactos,
                calendario ni archivos almacenados en Google Drive o OneDrive.
              </p>
            </PolicySection>

            <Separator />

            <PolicySection
              id="boletas"
              number="03"
              label="Contenido del usuario"
              title="Boletas de electricidad y datos que subes"
            >
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Para analizar tu historial energético, puedes subir voluntariamente tus{' '}
                <span className="font-medium text-foreground">
                  boletas de electricidad en formato PDF
                </span>{' '}
                y registrar información de tus hogares y electrodomésticos.
              </p>
              <ul className="space-y-2.5 text-sm sm:text-base text-muted-foreground">
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-amber-500 dark:text-amber-400 shrink-0 mt-1" />
                  <span>
                    Procesamos cada PDF para extraer métricas de consumo (kWh), fechas de
                    facturación y montos asociados.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check className="size-4 text-amber-500 dark:text-amber-400 shrink-0 mt-1" />
                  <span>
                    Esos registros se utilizan únicamente para construir tus gráficos,
                    proyecciones mensuales y recomendaciones de ahorro personalizadas.
                  </span>
                </li>
              </ul>
            </PolicySection>

            <Separator />

            <PolicySection
              id="terceros"
              number="04"
              label="Resguardo"
              title="No vendemos ni compartimos tus datos"
            >
              <blockquote className="border-l-2 border-amber-500 bg-amber-500/6 rounded-r-xl px-4 py-3.5 text-sm sm:text-base font-medium text-foreground leading-relaxed flex items-start gap-3">
                <Lock className="size-4 text-amber-500 dark:text-amber-400 shrink-0 mt-1" />
                <span>
                  Energiapp no vende, alquila ni cede tus datos personales ni tus boletas a
                  terceros con fines publicitarios, comerciales o de perfilamiento externo.
                </span>
              </blockquote>

              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Tu información se almacena en infraestructura segura con acceso autenticado
                por cuenta. De forma opcional, puedes permitir o desactivar en tu
                Configuración el uso de estadísticas agregadas y completamente anónimas para
                comparar el consumo entre hogares similares.
              </p>
            </PolicySection>

            <Separator />

            <PolicySection
              id="eliminacion"
              number="05"
              label="Tus derechos"
              title="Eliminación de cuenta y control total"
            >
              <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
                Conservas el control absoluto sobre tu información. Puedes eliminar en
                cualquier momento las boletas, electrodomésticos y hogares que hayas
                cargado, así como solicitar la{' '}
                <span className="font-medium text-foreground">
                  eliminación definitiva de tu cuenta y de todos los datos asociados
                </span>{' '}
                en Energiapp.
              </p>

              <Card className="mt-6 bg-muted/30 border-border/70">
                <CardContent className="flex flex-col gap-4 py-1">
                  <div className="flex items-start gap-3">
                    <div className="p-2 rounded-lg bg-amber-500/10 shrink-0 mt-0.5">
                      <Trash2 className="size-4 text-amber-500 dark:text-amber-400" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">
                        Controla el acceso desde tu proveedor
                      </p>
                      <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                        Puedes revocar los permisos de Energiapp cuando quieras desde la
                        configuración de seguridad de tu cuenta de Google o Microsoft.
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-2.5 sm:pl-11">
                    <a
                      href="https://myaccount.google.com/permissions"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: 'outline', size: 'sm' }),
                        'rounded-full gap-1.5'
                      )}
                    >
                      Permisos de Google
                      <ExternalLink className="size-3.5" />
                    </a>
                    <a
                      href="https://account.live.com/consent/Manage"
                      target="_blank"
                      rel="noopener noreferrer"
                      className={cn(
                        buttonVariants({ variant: 'outline', size: 'sm' }),
                        'rounded-full gap-1.5'
                      )}
                    >
                      Permisos de Microsoft
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </PolicySection>

            {/* Cierre sutil */}
            <div className="pt-6 border-t border-border/50 flex flex-wrap items-center justify-between gap-4">
              <div className="inline-flex items-center gap-2 text-xs text-muted-foreground">
                <Sparkles className="size-3.5 text-amber-500 dark:text-amber-400" />
                <span>¿Listo para gestionar tu consumo eléctrico?</span>
              </div>
              <div className="flex items-center gap-3">
                <Link
                  to="/"
                  className={cn(
                    buttonVariants({ variant: 'ghost', size: 'sm' }),
                    'rounded-full'
                  )}
                >
                  Inicio
                </Link>
                <Link
                  to="/login"
                  className={cn(
                    buttonVariants({ size: 'sm' }),
                    'rounded-full bg-amber-500 hover:bg-amber-400 text-amber-950 font-semibold'
                  )}
                >
                  Iniciar Sesión
                </Link>
              </div>
            </div>
          </article>
        </div>
      </main>

      <Footer />
    </div>
  )
}
