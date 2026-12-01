import {
  AppShell,
  Badge,
  Card,
  CardBody,
  CardFooter,
  CardHeader,
  Container,
  Footer,
  FooterLink,
  FooterSection,
  Grid,
  Header,
  Heading,
  IconButton,
  Inline,
  Link,
  NavBarLink,
  Stack,
  Tag,
  Text,
  Timeline,
  TimelineItem,
  ToggleButtonGroup,
  ToggleButtonGroupItem,
} from '@frantsiles/components';
import { focusRing } from '@frantsiles/core';
import {
  createIcon,
  IconArrowDown,
  IconExternalLink,
  IconMail,
  IconMoon,
  IconSun,
  type IconComponent,
} from '@frantsiles/icons';
import { useEffect, useState, type ReactNode } from 'react';
import { contenido, enlaces, type Contenido, type Idioma } from './contenido';
import { usePreferencias } from './preferencias';

export function App() {
  const { idioma } = usePreferencias();
  const t = contenido[idioma];
  const activa = useSeccionActiva(t.nav.map((item) => item.id));

  // Un enlace directo (#contacto) llega antes de que React pinte la sección:
  // el navegador no encuentra el destino, así que se baja aquí al montar.
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
  }, []);

  useEffect(() => {
    document.title = t.meta.titulo;
    document.querySelector('meta[name="description"]')?.setAttribute('content', t.meta.descripcion);
  }, [t]);

  return (
    <AppShell
      mainId="contenido"
      header={
        <Header
          sticky
          collapseBelow="lg"
          brand={<Marca />}
          navigationLabel={t.ui.navegacion}
          navigation={t.nav.map((item) => (
            <NavBarLink key={item.id} href={`#${item.id}`} current={activa === item.id}>
              {item.texto}
            </NavBarLink>
          ))}
          actions={<Controles t={t} />}
        />
      }
      footer={<Pie t={t} />}
    >
      <Hero t={t} />
      <Ofrezco t={t} />
      <Casos t={t} />
      <Proyectos t={t} />
      <Experiencia t={t} />
      <Noticias t={t} />
      <ComoTrabajo t={t} />
      <Contacto t={t} />
    </AppShell>
  );
}

function Marca() {
  return (
    <a href="#inicio" className={`${focusRing} rounded-ui-sm font-ui-semibold text-ui-fg no-underline`}>
      Francisco {/* En teléfonos el apellido baja a otra línea: a 320 px el encabezado no cabe en una (WCAG 1.4.10) */}
      <span className="block text-ui-primary ui-sm:inline">Torres Siles</span>
    </a>
  );
}

function Controles({ t }: { t: Contenido }) {
  const { tema, setTema, idioma, setIdioma } = usePreferencias();
  const oscuro = tema === 'dark';
  return (
    <>
      <ToggleButtonGroup
        aria-label={t.ui.idioma}
        size="sm"
        value={[idioma]}
        onChange={(valor) => {
          const nuevo = valor[0];
          if (nuevo === 'es' || nuevo === 'en') setIdioma(nuevo satisfies Idioma);
        }}
      >
        <ToggleButtonGroupItem value="es" aria-label="Español" lang="es">
          ES
        </ToggleButtonGroupItem>
        <ToggleButtonGroupItem value="en" aria-label="English" lang="en">
          EN
        </ToggleButtonGroupItem>
      </ToggleButtonGroup>
      <IconButton
        size="sm"
        variant="ghost"
        label={oscuro ? t.ui.temaClaro : t.ui.temaOscuro}
        onClick={() => setTema(oscuro ? 'light' : 'dark')}
      >
        {oscuro ? <IconSun /> : <IconMoon />}
      </IconButton>
    </>
  );
}

/**
 * Número de sección (01, 02…) según el orden del menú. Los `id` son los mismos
 * en los dos idiomas, así que basta con uno.
 */
function numeroDe(id: string): string | null {
  const i = contenido.es.nav.findIndex((item) => item.id === id);
  return i < 0 ? null : String(i + 1).padStart(2, '0');
}

/** Número decorativo sobre el título: ordena la lectura sin repetir el texto. */
function NumeroSeccion({ id, centrado = false }: { id: string; centrado?: boolean }) {
  const numero = numeroDe(id);
  if (!numero) return null;
  return (
    <span
      aria-hidden="true"
      className={`flex items-center gap-ui-sm font-ui-heading text-ui-label font-ui-semibold text-ui-primary ${centrado ? 'justify-center' : ''}`}
    >
      {numero}
      <span className="h-px w-8 bg-ui-primary" />
    </span>
  );
}

/** Sección de la página con su título de nivel 2, enlazable desde el menú. */
function Seccion({
  id,
  titulo,
  intro,
  muted = false,
  children,
}: {
  id: string;
  titulo: string;
  intro?: string;
  muted?: boolean;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-titulo`} className={muted ? 'bg-ui-surface-muted py-ui-2xl' : 'py-ui-2xl'}>
      <Container width="xl">
        <Stack gap="xl" className="aparece">
          <Stack gap="sm">
            <NumeroSeccion id={id} />
            <Heading level={2} size="xl" id={`${id}-titulo`}>
              {titulo}
            </Heading>
            {intro && (
              <Text tone="muted" variant="body-lg" className="max-w-(--ui-measure)">
                {intro}
              </Text>
            )}
          </Stack>
          {children}
        </Stack>
      </Container>
    </section>
  );
}

function Hero({ t }: { t: Contenido }) {
  return (
    <section id="inicio" aria-labelledby="inicio-titulo" className="fondo-inicio py-ui-2xl">
      <Container width="xl">
        <Stack gap="xl">
          <div className="flex flex-col gap-ui-lg ui-md:flex-row ui-md:items-center ui-md:justify-between">
            <Stack gap="lg" align="start">
              <Badge tone="neutral">{t.hero.disponible}</Badge>
              <Stack gap="sm">
                <Heading level={1} size="display" id="inicio-titulo">
                  {t.hero.nombre}
                </Heading>
                <Text variant="body-lg" weight="semibold" tone="primary">
                  {t.hero.rol}
                </Text>
                <Text tone="muted" variant="caption">
                  {t.hero.ubicacion}
                </Text>
              </Stack>
              <Text variant="body-lg" className="max-w-(--ui-measure)">
                {t.hero.resumen}
              </Text>
              <Inline gap="sm" wrap>
                <a href="#contacto" className={botonEnlace('solid')}>
                  <IconMail aria-hidden="true" />
                  {t.hero.contactar}
                </a>
                <a href="#casos" className={botonEnlace('outline')}>
                  {t.hero.verCasos}
                  <IconArrowDown aria-hidden="true" />
                </a>
                <EnlaceCv t={t} />
              </Inline>
            </Stack>
            <img
              src="/foto.webp"
              alt="" /* Decorativa: el h1 de al lado ya dice el nombre */
              width={480}
              height={480}
              fetchPriority="high"
              className="order-first size-28 shrink-0 rounded-full border border-ui-border-subtle object-cover shadow-ui-raised ui-md:order-none ui-md:size-56"
            />
          </div>
          <Cifras t={t} />
        </Stack>
      </Container>
    </section>
  );
}

/**
 * Cifras del inicio como franja: número grande, sin tarjeta, con una línea
 * arriba. Lista de descripciones: término (qué se mide) y su valor.
 */
function Cifras({ t }: { t: Contenido }) {
  return (
    <dl className="m-0 grid grid-cols-1 gap-ui-lg ui-sm:grid-cols-2 ui-lg:grid-cols-4">
      {t.metricas.map((m) => {
        const caso = t.casos.items.find((c) => c.id === m.caso);
        return (
          <div key={m.etiqueta} className="flex flex-col gap-ui-xs border-t border-ui-border pt-ui-md">
            <dt className="text-ui-caption font-ui-medium text-ui-fg-muted uppercase">{m.etiqueta}</dt>
            <dd className="m-0 font-ui-heading text-ui-heading-xl text-ui-fg">{m.valor}</dd>
            <dd className="m-0 text-ui-body-sm text-ui-fg-muted">
              {m.detalle}
              {caso && (
                <>
                  {' · '}
                  <Link href={`#${caso.id}`}>
                    {t.ui.verCaso}
                    <span className="sr-only">: {caso.titulo}</span>
                  </Link>
                </>
              )}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}

/** Íconos de Lucide que el kit aún no trae, creados con su misma fábrica. */
const IconServerCog = createIcon('IconServerCog', [
  ['path', { d: 'm10.852 14.772-.383.923' }],
  ['path', { d: 'M13.148 14.772a3 3 0 1 0-2.296-5.544l-.383-.923' }],
  ['path', { d: 'm13.148 9.228.383-.923' }],
  ['path', { d: 'm13.53 15.696-.382-.924a3 3 0 1 1-2.296-5.544' }],
  ['path', { d: 'm14.772 10.852.923-.383' }],
  ['path', { d: 'm14.772 13.148.923.383' }],
  [
    'path',
    {
      d: 'M4.5 10H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 1-2 2h-.5',
    },
  ],
  [
    'path',
    {
      d: 'M4.5 14H4a2 2 0 0 0-2 2v4a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-4a2 2 0 0 0-2-2h-.5',
    },
  ],
  ['path', { d: 'M6 18h.01' }],
  ['path', { d: 'M6 6h.01' }],
  ['path', { d: 'm9.228 10.852-.923-.383' }],
  ['path', { d: 'm9.228 13.148-.923.383' }],
]);
const IconShieldCheck = createIcon('IconShieldCheck', [
  [
    'path',
    {
      d: 'M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z',
    },
  ],
  ['path', { d: 'm9 12 2 2 4-4' }],
]);
const IconSparkles = createIcon('IconSparkles', [
  [
    'path',
    {
      d: 'M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z',
    },
  ],
  ['path', { d: 'M20 2v4' }],
  ['path', { d: 'M22 4h-4' }],
  ['circle', { cx: '4', cy: '20', r: '2' }],
]);
const IconNetwork = createIcon('IconNetwork', [
  ['rect', { x: '16', y: '16', width: '6', height: '6', rx: '1' }],
  ['rect', { x: '2', y: '16', width: '6', height: '6', rx: '1' }],
  ['rect', { x: '9', y: '2', width: '6', height: '6', rx: '1' }],
  ['path', { d: 'M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3' }],
  ['path', { d: 'M12 12V8' }],
]);
const IconScanLine = createIcon('IconScanLine', [
  ['path', { d: 'M3 7V5a2 2 0 0 1 2-2h2' }],
  ['path', { d: 'M17 3h2a2 2 0 0 1 2 2v2' }],
  ['path', { d: 'M21 17v2a2 2 0 0 1-2 2h-2' }],
  ['path', { d: 'M7 21H5a2 2 0 0 1-2-2v-2' }],
  ['path', { d: 'M7 12h10' }],
]);

/** Ícono de cada oferta, por la sección a la que lleva. */
const iconoOferta: Record<string, IconComponent> = {
  'rt-virtual': IconServerCog,
  'seguridad-aks': IconShieldCheck,
  ia: IconSparkles,
  marchamo: IconNetwork,
  experiencia: IconScanLine,
};

function Ofrezco({ t }: { t: Contenido }) {
  return (
    <Seccion id="ofrezco" titulo={t.ofrezco.titulo} intro={t.ofrezco.intro} muted>
      <Grid columns={{ base: 1, sm: 2, lg: 3 }} gap="lg">
        {t.ofrezco.items.map((o, i) => {
          const Icono = iconoOferta[o.destino];
          // La primera oferta ocupa dos columnas: es la principal (cuadrícula tipo bento)
          const principal = i === 0;
          return (
            <Card
              key={o.titulo}
              variant="raised"
              className={`tarjeta-viva h-full ${principal ? '@ui-sm:col-span-2' : ''}`}
            >
              <CardHeader
                title={
                  <span className="flex flex-col gap-ui-sm">
                    {Icono && (
                      <span className="flex size-10 items-center justify-center rounded-ui-md bg-ui-primary-soft text-ui-primary [&_svg]:size-5">
                        <Icono aria-hidden="true" />
                      </span>
                    )}
                    {o.titulo}
                  </span>
                }
              />
              <CardBody>
                <Text variant={principal ? 'body' : 'body-sm'} className="max-w-(--ui-measure)">
                  {o.texto}
                </Text>
              </CardBody>
              <CardFooter>
                <Link href={`#${o.destino}`}>
                  {o.destinoTexto}
                  <span className="sr-only">: {o.titulo}</span>
                </Link>
              </CardFooter>
            </Card>
          );
        })}
      </Grid>
    </Seccion>
  );
}

function Casos({ t }: { t: Contenido }) {
  return (
    <Seccion id="casos" titulo={t.casos.titulo} intro={t.casos.intro}>
      <Grid columns={{ base: 1, lg: 2 }} gap="lg">
        {t.casos.items.map((caso) => (
          <Card key={caso.id} id={caso.id} as="article" variant="raised" className="h-full">
            <CardHeader title={caso.titulo} description={caso.cliente} />
            <CardBody>
              <Stack gap="md">
                <p className="m-0 flex flex-col gap-ui-xs border-s-2 border-ui-primary ps-ui-md">
                  <span className="font-ui-heading text-ui-heading-lg text-ui-primary">{caso.cifra.valor}</span>
                  <span className="text-ui-body-sm text-ui-fg-muted">{caso.cifra.texto}</span>
                </p>
                <Text>{caso.contexto}</Text>
                <Stack gap="xs">
                  <Heading level={4} size="sm">
                    {t.ui.loQueHice}
                  </Heading>
                  <ul className="m-0 list-disc space-y-ui-xs ps-ui-lg text-ui-body">
                    {caso.hice.map((linea) => (
                      <li key={linea}>{linea}</li>
                    ))}
                  </ul>
                </Stack>
                <Stack gap="xs">
                  <Heading level={4} size="sm">
                    {t.ui.resultado}
                  </Heading>
                  <Text weight="medium">{caso.resultado}</Text>
                </Stack>
              </Stack>
            </CardBody>
            <CardFooter align="start">
              <Etiquetas items={caso.tecnologias} />
            </CardFooter>
          </Card>
        ))}
      </Grid>
    </Seccion>
  );
}

function Proyectos({ t }: { t: Contenido }) {
  return (
    <Seccion id="proyectos" titulo={t.propios.titulo} intro={t.propios.intro} muted>
      <Grid columns={{ base: 1, md: 2, lg: 3 }} gap="lg">
        {t.propios.items.map((p) => (
          <Card key={p.titulo} as="article" className="tarjeta-viva h-full">
            <CardHeader title={p.titulo} />
            <CardBody>
              <Stack gap="md">
                <Text>{p.descripcion}</Text>
                <ul className="m-0 list-disc space-y-ui-xs ps-ui-lg text-ui-body-sm text-ui-fg-muted">
                  {p.puntos.map((punto) => (
                    <li key={punto}>{punto}</li>
                  ))}
                </ul>
                <Etiquetas items={p.tecnologias} />
              </Stack>
            </CardBody>
            <CardFooter align="start">
              <Inline gap="md" wrap>
                {p.enlaces.map((e) => (
                  <Link key={e.href} href={e.href} external newTabLabel={t.ui.nuevaPestana}>
                    {e.texto}
                  </Link>
                ))}
              </Inline>
            </CardFooter>
          </Card>
        ))}
      </Grid>
    </Seccion>
  );
}

function Experiencia({ t }: { t: Contenido }) {
  return (
    <Seccion id="experiencia" titulo={t.experiencia.titulo} intro={t.experiencia.intro}>
      <Grid columns={{ base: 1, lg: 3 }} gap="xl">
        <div className="@ui-lg:col-span-2">
          <Timeline>
            {t.experiencia.items.map((p) => {
              const [unico] = p.roles;
              // Un solo rol: «cargo · empresa». Varios en la misma empresa: la empresa
              // con su periodo total y los roles anidados, para que se lea como un solo empleo.
              if (p.roles.length === 1 && unico) {
                return (
                  <TimelineItem
                    key={`${p.empresa}-${p.desde}`}
                    tone={unico.actual ? 'primary' : 'neutral'}
                    title={
                      <>
                        <strong className="font-ui-semibold">{unico.cargo}</strong> · {p.empresa}
                      </>
                    }
                    time={unico.periodo}
                    dateTime={unico.desde}
                  >
                    {unico.resumen}
                  </TimelineItem>
                );
              }
              return (
                <TimelineItem
                  key={`${p.empresa}-${p.desde}`}
                  tone={p.actual ? 'primary' : 'neutral'}
                  title={<strong className="font-ui-semibold">{p.empresa}</strong>}
                  time={p.periodo}
                  dateTime={p.desde}
                >
                  <Timeline className="mt-ui-xs">
                    {p.roles.map((r) => (
                      <TimelineItem
                        key={r.desde}
                        tone={r.actual ? 'primary' : 'neutral'}
                        title={<strong className="font-ui-semibold">{r.cargo}</strong>}
                        time={r.periodo}
                        dateTime={r.desde}
                      >
                        {r.resumen}
                      </TimelineItem>
                    ))}
                  </Timeline>
                </TimelineItem>
              );
            })}
          </Timeline>
        </div>
        <Stack gap="lg">
          <Stack gap="sm">
            <Heading level={3} size="md">
              {t.formacion.titulo}
            </Heading>
            <ul className="m-0 list-none space-y-ui-sm p-0">
              {t.formacion.estudios.map((e) => (
                <li key={e.titulo}>
                  <Text weight="medium">{e.titulo}</Text>
                  <Text variant="body-sm" tone="muted">
                    {e.lugar} · {e.periodo}
                  </Text>
                </li>
              ))}
            </ul>
          </Stack>
          <Stack gap="sm">
            <Heading level={3} size="md">
              {t.formacion.certificacionesTitulo}
            </Heading>
            <ul className="m-0 list-disc space-y-ui-xs ps-ui-lg text-ui-body-sm">
              {t.formacion.certificaciones.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </Stack>
          <Stack gap="sm">
            <Heading level={3} size="md">
              {t.formacion.idiomasTitulo}
            </Heading>
            <Text variant="body-sm">{t.formacion.idiomas}</Text>
            <Text variant="body-sm">
              <Link href={enlaces.efset} external newTabLabel={t.ui.nuevaPestana}>
                {t.formacion.idiomasCertificado}
              </Link>
            </Text>
          </Stack>
        </Stack>
      </Grid>
    </Seccion>
  );
}

function Noticias({ t }: { t: Contenido }) {
  return (
    <Seccion id="noticias" titulo={t.noticias.titulo} intro={t.noticias.intro} muted>
      <Grid columns={{ base: 1, md: 2, lg: 3 }} gap="lg">
        {t.noticias.items.map((n) => (
          <Card key={n.href} as="article" className="tarjeta-viva h-full">
            <CardHeader
              title={n.titular}
              description={
                <>
                  {n.medio} · <time dateTime={n.iso}>{n.fecha}</time>
                </>
              }
            />
            <CardBody>
              <Stack gap="md">
                <Inline gap="xs">
                  <Tag size="sm" tone="primary">
                    {n.proyecto}
                  </Tag>
                </Inline>
                <Text>{n.dato}</Text>
                <Stack gap="xs">
                  <Heading level={4} size="sm">
                    {t.ui.miParte}
                  </Heading>
                  <Text variant="body-sm" tone="muted">
                    {n.rol}
                  </Text>
                </Stack>
              </Stack>
            </CardBody>
            <CardFooter align="start">
              <Link href={n.href} external newTabLabel={t.ui.nuevaPestana}>
                {t.noticias.leer}
                <span className="sr-only">: {n.titular}</span>
              </Link>
            </CardFooter>
          </Card>
        ))}
      </Grid>
    </Seccion>
  );
}

function ComoTrabajo({ t }: { t: Contenido }) {
  return (
    <Seccion id="como-trabajo" titulo={t.comoTrabajo.titulo}>
      <Stack gap="2xl">
        <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="lg">
          {t.comoTrabajo.items.map((p) => (
            <Card key={p.titulo} variant="subtle" className="h-full">
              <CardHeader title={p.titulo} />
              <CardBody>
                <Text variant="body-sm">{p.texto}</Text>
              </CardBody>
            </Card>
          ))}
        </Grid>
        <Stack gap="lg">
          <Heading level={3} size="md">
            {t.stack.titulo}
          </Heading>
          <Grid columns={{ base: 1, sm: 2, lg: 4 }} gap="lg">
            {t.stack.grupos.map((g) => (
              <Stack key={g.titulo} gap="sm">
                <Text weight="semibold">{g.titulo}</Text>
                <Etiquetas items={g.items} />
              </Stack>
            ))}
          </Grid>
        </Stack>
      </Stack>
    </Seccion>
  );
}

function Contacto({ t }: { t: Contenido }) {
  return (
    <section id="contacto" aria-labelledby="contacto-titulo" className="bg-ui-surface-muted py-ui-2xl">
      <Container width="md">
        <Stack gap="lg" align="center" className="aparece text-center">
          <NumeroSeccion id="contacto" centrado />
          <Heading level={2} size="lg" id="contacto-titulo">
            {t.contacto.titulo}
          </Heading>
          <Text variant="body-lg" tone="muted">
            {t.contacto.texto}
          </Text>
          <Inline gap="sm" wrap justify="center">
            <a href={enlaces.correo} className={botonEnlace('solid')}>
              <IconMail aria-hidden="true" />
              {t.contacto.correo}
            </a>
            <a href={enlaces.linkedin} target="_blank" rel="noreferrer" className={botonEnlace('outline')}>
              {t.contacto.linkedin}
              <IconExternalLink aria-hidden="true" />
              <span className="sr-only">{t.ui.nuevaPestana}</span>
            </a>
            <a href={enlaces.github} target="_blank" rel="noreferrer" className={botonEnlace('outline')}>
              {t.contacto.github}
              <IconExternalLink aria-hidden="true" />
              <span className="sr-only">{t.ui.nuevaPestana}</span>
            </a>
            <EnlaceCv t={t} />
          </Inline>
          <Text variant="body-sm" tone="muted">
            {enlaces.correoTexto}
          </Text>
        </Stack>
      </Container>
    </section>
  );
}

/** El PDF lo genera `npm run cv` desde este mismo contenido (tools/cv.ts). */
function EnlaceCv({ t }: { t: Contenido }) {
  const { idioma } = usePreferencias();
  const archivo = `Francisco-Torres-Siles-CV-${idioma.toUpperCase()}.pdf`;
  return (
    <a href={`/cv/${archivo}`} download={archivo} className={botonEnlace('outline')}>
      {t.contacto.cv}
    </a>
  );
}

function Pie({ t }: { t: Contenido }) {
  return (
    <Footer
      brand={
        <Text tone="muted" variant="body-sm">
          {t.pie.hecho}
        </Text>
      }
      legal={
        <Text variant="caption" tone="muted">
          {t.pie.legal}
        </Text>
      }
    >
      <FooterSection title={t.pie.sitio}>
        <FooterLink href={enlaces.kitDocs} external>
          {t.pie.kit}
        </FooterLink>
        <FooterLink href={enlaces.repoPortafolio} external>
          {t.pie.codigo}
        </FooterLink>
      </FooterSection>
    </Footer>
  );
}

function Etiquetas({ items }: { items: string[] }) {
  return (
    <ul className="m-0 flex list-none flex-wrap gap-ui-xs p-0">
      {items.map((item) => (
        <li key={item}>
          <Tag size="sm">{item}</Tag>
        </li>
      ))}
    </ul>
  );
}

/**
 * Enlace con aspecto de botón. El kit no tiene todavía un `Button` que
 * renderice `<a>` (ver FALTANTES.md); mismas clases que su variante, así que se replica su estilo aquí.
 */
function botonEnlace(variant: 'solid' | 'outline') {
  const base = `${focusRing} inline-flex min-h-ui-control-md items-center justify-center gap-ui-xs rounded-ui-md border px-4 text-ui-label font-ui-medium no-underline transition-colors duration-(--ui-duration-fast) [&_svg]:size-4`;
  return variant === 'solid'
    ? `${base} border-transparent bg-ui-primary text-ui-surface hover:bg-ui-primary-hover`
    : `${base} border-ui-primary text-ui-primary hover:bg-ui-primary-soft`;
}

/**
 * Sección visible para marcar el enlace del menú. El kit todavía no lo trae
 * (ver FALTANTES.md). Cuenta como activa la que cruza la franja superior.
 */
function useSeccionActiva(ids: string[]): string | null {
  const [activa, setActiva] = useState<string | null>(null);
  const clave = ids.join(',');
  useEffect(() => {
    const secciones = clave
      .split(',')
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    const observer = new IntersectionObserver(
      (entradas) => {
        const visible = entradas.find((e) => e.isIntersecting);
        if (visible) setActiva(visible.target.id);
        else if (window.scrollY < 200) setActiva(null);
      },
      // Franja entre el 20 % y el 40 % de la altura de la ventana
      { rootMargin: '-20% 0px -60% 0px' },
    );
    secciones.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [clave]);
  return activa;
}
