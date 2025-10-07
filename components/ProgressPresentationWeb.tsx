"use client";

import React, { useEffect } from 'react';
import { CheckCircle, Target, Phone, Calendar, Search, Star } from 'lucide-react';

/**
 * Presentación ➜ Formato Web (scroll vertical)
 * - Conserva textos y cifras del documento.
 * - Sin clases dinámicas de Tailwind (mapa de colores estático).
 * - Secciones apiladas con scroll, anclas y cabecera sticky.
 * - Tests ligeros en runtime para detectar typos en datos.
 */

const nf = new Intl.NumberFormat('es-ES');

const resumen = {
  periodo: '15 Julio - 15 Octubre 2025 • 3 meses',
  gmbInteracciones: 7011,
  clicsWeb: 9766,
  reservasTotales: 2950,
  reservasMes: 983,
  llamadasTotales: 4061,
  llamadasMes: 1354,
};

const performanceCards = [
  { name: 'Fellina Chamberí', value: '1.116', color: 'cyan' },
  { name: 'Giulietta', value: '985', color: 'yellow' },
  { name: 'La Morenilla', value: '1.140', color: 'pink' },
  { name: 'Arturo Soria', value: '532', color: 'purple' },
  { name: 'Brodis Kebab', value: '40', color: 'green' },
];

const venues = [
  { name: 'Fellina Chamberí', reservas: '1.116', llamadas: 859, pico: 294, color: 'cyan' },
  { name: 'Fellina Arturo Soria', reservas: 421, llamadas: 532, pico: 109, color: 'purple' },
  { name: 'Giulietta', reservas: 752, llamadas: 985, pico: 137, color: 'yellow' },
  { name: 'La Cerda', reservas: 621, llamadas: 525, pico: 133, color: 'pink' },
  { name: 'La Morenilla', reservas: 404, llamadas: '1.140', pico: 63, color: 'orange' },
  { name: 'Brodis Kebab', reservas: 40, llamadas: 20, pico: 11, color: 'green' },
] as const;

const seoGrupo = {
  title: 'Grupo Le Cocó',
  cards: [
    { label: 'Clics totales', value: '3.400', accent: 'orange' },
    { label: 'Impresiones', value: '61.4K', accent: 'cyan' },
    { label: 'CTR medio', value: '5.5%', accent: 'orange' },
  ],
  metrics: [
    { label: 'Posición media', value: '12', accent: 'orange' },
    { label: 'Ranking promedio', value: 'Top 15', accent: 'yellow' },
  ],
  keywords:
    '"grupo le cocó", "le coco", "grupo lecoco", "le coco madrid", "lecoco", "restaurantes le coco"',
};

const seoFellina = {
  title: 'Fellina (ambas ubicaciones)',
  cards: [
    { label: 'Clics totales', value: '4.250', accent: 'cyan' },
    { label: 'Impresiones', value: '59.4K', accent: 'cyan' },
    { label: 'CTR medio', value: '7.2%', accent: 'yellow' },
  ],
  metrics: [
    { label: 'Posición media', value: '9.7', accent: 'cyan' },
    { label: 'Keywords posicionadas', value: '54', accent: 'yellow' },
  ],
  keywords:
    '"fellina madrid", "fellina", "fellina chamberí", "fellina arturo soria", "restaurante fellina"',
};

const seoLaCerda = {
  title: 'La Cerda de Chueca',
  cards: [
    { label: 'Clics keyword top', value: '1.408', accent: 'pink' },
    { label: 'Impresiones', value: '4.6K', accent: 'cyan' },
    { label: 'Zona fuerte', value: 'Chueca', accent: 'pink' },
  ],
  metrics: [
    { label: 'Conversión local', value: 'Alta', accent: 'pink' },
    { label: 'CTR en búsquedas locales', value: '30%', accent: 'yellow' },
  ],
  keywords:
    '"la cerda de chueca", "la cerda madrid", "la cerda", "restaurante la cerda", "cerda chueca"',
};

const seoLaMorenilla = {
  title: 'La Morenilla',
  cards: [
    { label: 'Visitas mensuales', value: '2.050', accent: 'purple' },
    { label: 'Keywords', value: '42', accent: 'cyan' },
    { label: 'Top 3', value: '7', accent: 'green' },
  ],
  metrics: [
    { label: 'Crecimiento orgánico', value: 'Excelente', accent: 'purple' },
    { label: 'Visitas totales (3 meses)', value: '6.150', accent: 'cyan' },
  ],
  fortalezas:
    'Fuerte presencia en búsquedas locales de Madrid. 7 keywords en Top 3 garantizan visibilidad constante y tráfico cualificado mensual.',
};

const seoTotales = {
  cards: [
    { label: 'Clics totales', value: '9.766', accent: 'cyan' },
    { label: 'Impresiones', value: '141.7K', accent: 'yellow' },
    { label: 'CTR promedio', value: '6.9%', accent: 'green' },
  ],
  distribucion: [
    { label: 'Fellina (global)', value: '4.250', accent: 'cyan', sub: '43.5% del tráfico' },
    { label: 'Grupo Le Cocó', value: '3.400', accent: 'orange', sub: '34.8% del tráfico' },
    { label: 'La Cerda (top KW)', value: '1.408', accent: 'pink', sub: 'Keyword estrella' },
  ],
  resumen:
    'El tráfico orgánico web alcanza casi 10K clics en 3 meses, con una tasa de clics superior al promedio del sector. La estrategia de contenido y optimización técnica está funcionando correctamente.',
};

const roadmap = {
  bloques: [
    { icon: '📈', title: 'Consolidación', desc: 'Mantener posiciones con contenido fresco' },
    { icon: '🎯', title: 'Optimización', desc: 'Mejorar ratio conversión llamadas/reservas' },
    { icon: '🚀', title: 'Expansión', desc: 'Nuevas keywords y zonas geográficas' },
  ],
  objetivosMantener: ['Continuar SEO Local', 'Contenido regular', 'Gestión de reseñas', 'Link building'],
  objetivosAlcanzar: [
    'Mejorar posiciones sobre competencia',
    'Búsquedas no marca',
    'Trabajar palabras clave',
    'Atraer grupos y cenas navidad',
  ],
  ejemplosBusqueda:
    '"restaurante italiano madrid", "kebab cerca de mi", "restaurantes temáticos", "cena de empresa madrid", "reservar cena navidad"',
};

const colorMap = {
  cyan: { text: 'text-cyan-400', border: 'border-cyan-500', ring: 'ring-cyan-500/30', bg: 'bg-cyan-500/10' },
  yellow: { text: 'text-yellow-400', border: 'border-yellow-500', ring: 'ring-yellow-500/30', bg: 'bg-yellow-500/10' },
  pink: { text: 'text-pink-400', border: 'border-pink-500', ring: 'ring-pink-500/30', bg: 'bg-pink-500/10' },
  purple: { text: 'text-purple-400', border: 'border-purple-500', ring: 'ring-purple-500/30', bg: 'bg-purple-500/10' },
  green: { text: 'text-green-400', border: 'border-green-500', ring: 'ring-green-500/30', bg: 'bg-green-500/10' },
  orange: { text: 'text-orange-400', border: 'border-orange-500', ring: 'ring-orange-500/30', bg: 'bg-orange-500/10' },
} as const;

type Accent = keyof typeof colorMap;
const toInt = (v: number | string) => (typeof v === 'string' ? parseInt(v.replace(/\./g, ''), 10) : v);

function runDataTests() {
  const errors: string[] = [];
  venues.forEach((v, i) => {
    if (!('reservas' in v)) errors.push(`venues[${i}] sin 'reservas'`);
    if (!('llamadas' in v)) errors.push(`venues[${i}] sin 'llamadas'`);
    if (!('pico' in v)) errors.push(`venues[${i}] sin 'pico'`);
  });
  if (errors.length) console.error('[Data tests failed]', errors);
}

const Section: React.FC<{ id?: string; children: React.ReactNode }> = ({ id, children }) => (
  <section id={id} className="snap-start min-h-[100dvh] w-full px-4 md:px-10 lg:px-16 py-12 md:py-16 relative">
    <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900" />
    <div className="max-w-7xl mx-auto">{children}</div>
  </section>
);

const Pill: React.FC<{ children: React.ReactNode; accent?: Accent }> = ({ children, accent = 'cyan' }) => (
  <span className={`inline-flex items-center gap-2 rounded-xl border ${colorMap[accent].border} border-opacity-30 ${colorMap[accent].bg} px-4 py-2 text-xs font-bold tracking-wide ${colorMap[accent].text}`}>
    {children}
  </span>
);

const StatCard: React.FC<{ label: string; value: string; accent: Accent }> = ({ label, value, accent }) => (
  <div className={`border ${colorMap[accent].border} border-opacity-30 bg-slate-900 p-6 rounded-xl`}>
    <p className="text-sm text-gray-400 mb-2 font-semibold">{label}</p>
    <p className={`text-5xl font-black ${colorMap[accent].text}`}>{value}</p>
  </div>
);

const VenueSummaryCard: React.FC<{ name: string; value: string; accent: Accent }> = ({ name, value, accent }) => (
  <div className="text-center p-4 bg-slate-950 bg-opacity-50 rounded-lg border border-cyan-500/10">
    <p className="text-xs text-gray-400 mb-2 font-semibold">{name}</p>
    <p className={`text-2xl font-black ${colorMap[accent].text}`}>{value}</p>
    <p className="text-xs text-gray-500 mt-1 font-medium">reservas</p>
  </div>
);

export default function ProgressPresentationWeb() {
  useEffect(() => runDataTests(), []);

  return (
    <main className="w-full h-screen bg-slate-950 text-white">
      <div className="h-screen overflow-y-auto snap-y snap-mandatory">
        <Section id="portada">
          <div className="relative">
            <div className="absolute -top-10 -right-10 w-96 h-96 bg-cyan-400/10 rounded-full blur-3xl" />
            <div className="absolute -bottom-10 -left-10 w-96 h-96 bg-yellow-400/10 rounded-full blur-3xl" />
          </div>

          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-lg">
              <svg className="w-8 h-8" viewBox="0 0 24 24" fill="none">
                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="#9CA3AF"/>
                <circle cx="12" cy="9" r="2.5" fill="#D1D5DB"/>
              </svg>
            </div>
            <Pill accent="cyan">INFORME DE PROGRESO</Pill>
          </div>

          <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">Resultados que <span className="text-yellow-400">transforman</span></h1>
          <div className="flex items-center gap-6 mb-10">
            <div className="w-32 h-32 bg-slate-800 rounded-2xl flex items-center justify-center p-3 shadow-2xl border border-slate-600">
              <img 
                src="/image 2.png" 
                alt="Logo Grupo Le Cocó" 
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <p className="text-2xl font-black">Grupo Le Cocó</p>
              <p className="text-gray-300 font-medium">{resumen.periodo}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 max-w-2xl">
            <StatCard label="Interacciones GMB" value={nf.format(resumen.gmbInteracciones)} accent="cyan" />
            <StatCard label="Clics web orgánicos" value={nf.format(resumen.clicsWeb)} accent="yellow" />
          </div>
        </Section>

        <Section id="overview">
          <Pill accent="cyan">RESUMEN EJECUTIVO</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-10">Visión General</h2>

          <div className="grid grid-cols-2 gap-6 mb-8">
            <div className="border border-cyan-500/30 bg-slate-900 p-8 rounded-xl">
              <Calendar className="w-10 h-10 mb-4 text-cyan-400" />
              <h3 className="text-5xl font-black mb-2">{nf.format(resumen.reservasTotales)}</h3>
              <p className="text-xl text-gray-300 font-semibold">Reservas Totales</p>
              <p className="text-sm text-cyan-400 mt-2 font-black">~{nf.format(resumen.reservasMes)}/mes</p>
            </div>
            <div className="border border-yellow-500/30 bg-slate-900 p-8 rounded-xl">
              <Phone className="w-10 h-10 mb-4 text-yellow-400" />
              <h3 className="text-5xl font-black mb-2">{nf.format(resumen.llamadasTotales)}</h3>
              <p className="text-xl text-gray-300 font-semibold">Llamadas Totales</p>
              <p className="text-sm text-yellow-400 mt-2 font-black">~{nf.format(resumen.llamadasMes)}/mes</p>
            </div>
          </div>

          <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl">
            <h3 className="text-2xl font-black mb-4">Performance por Establecimiento</h3>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
              {performanceCards.map((item, i) => (
                <VenueSummaryCard key={i} name={item.name} value={item.value} accent={item.color as Accent} />
              ))}
            </div>
          </div>
        </Section>

        <Section id="tech">
          <Pill accent="green">INFRAESTRUCTURA</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-10">Mejoras Técnicas</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div className="border border-red-500/30 bg-slate-900 p-8 rounded-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-red-500/20 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">❌</span>
                </div>
                <h3 className="text-2xl font-black">Antes</h3>
              </div>
              <ul className="space-y-3 text-gray-300 font-medium">
                {['Sitios hackeados con spam', 'Penalizaciones de Google', 'Software desactualizado', 'Sin medidas de seguridad'].map((t, i) => (
                  <li key={i} className="flex items-start gap-3"><span className="text-red-400 mt-1">×</span> {t}</li>
                ))}
              </ul>
            </div>

            <div className="border border-green-500/30 bg-slate-900 p-8 rounded-xl">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                  <CheckCircle className="w-7 h-7 text-green-400" />
                </div>
                <h3 className="text-2xl font-black">Después</h3>
              </div>
              <ul className="space-y-3 text-gray-200 font-medium">
                {['100% libre de hackeos', 'Sin penalizaciones', 'Todo actualizado', 'Seguridad reforzada 24/7'].map((t, i) => (
                  <li key={i} className="flex items-start gap-3"><CheckCircle className="w-5 h-5 text-green-400 mt-0.5" /> {t}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl">
            <h3 className="text-xl font-black mb-4">Seguridad Implementada</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { icon: '🛡️', title: 'WAF', desc: 'Firewall activo' },
                { icon: '💾', title: 'Backups', desc: 'Diarios automáticos' },
                { icon: '🔄', title: 'Updates', desc: 'Continuo' },
                { icon: '👁️', title: 'Monitor', desc: '24/7' },
              ].map((it, i) => (
                <div key={i} className="text-center p-4 bg-slate-950/60 rounded-lg">
                  <div className="text-3xl mb-2">{it.icon}</div>
                  <p className="font-black text-sm mb-1">{it.title}</p>
                  <p className="text-xs text-gray-400 font-medium">{it.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </Section>

        <Section id="locales">
          <Pill accent="cyan">ESTABLECIMIENTOS</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-8">Detalle por establecimiento</h2>

          {venues.map((v, idx) => (
            <div key={idx} className={`rounded-2xl border ${colorMap[v.color].border} p-6 md:p-8 bg-slate-900/60 ring-1 ${colorMap[v.color].ring} mb-6`}>
              <h3 className={`text-2xl font-black ${colorMap[v.color].text}`}>{v.name}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
                <div className={`border ${colorMap[v.color].border} border-opacity-30 bg-slate-900 p-6 rounded-xl`}>
                  <Calendar className={`w-8 h-8 mb-3 ${colorMap[v.color].text}`} />
                  <h4 className="text-4xl font-black mb-2">{typeof v.reservas === 'string' ? v.reservas : nf.format(v.reservas)}</h4>
                  <p className="text-lg text-gray-300 font-semibold">Reservas</p>
                  <p className={`text-sm ${colorMap[v.color].text} mt-2 font-black`}>Pico: {nf.format(v.pico)}</p>
                </div>
                <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl">
                  <Phone className="w-8 h-8 mb-3 text-gray-300" />
                  <h4 className="text-4xl font-black mb-2">{typeof v.llamadas === 'string' ? v.llamadas : nf.format(v.llamadas)}</h4>
                  <p className="text-lg text-gray-300 font-semibold">Llamadas</p>
                  <p className="text-sm text-gray-400 mt-2 font-bold">3 meses</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl">
                  <p className="text-sm text-gray-400 mb-1 font-semibold">Promedio mensual</p>
                  <p className={`text-2xl font-black ${colorMap[v.color].text}`}>
                    {Math.round(toInt(v.reservas) / 3).toString()}
                  </p>
                  <p className="text-xs text-gray-500 font-medium">reservas/mes</p>
                </div>
                <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl">
                  <p className="text-sm text-gray-400 mb-1 font-semibold">Rendimiento</p>
                  <p className="text-2xl font-black">
                    {nf.format(Math.round((toInt(v.reservas) + toInt(v.llamadas)) / 3))}
                  </p>
                  <p className="text-xs text-gray-500 font-medium">interacciones/mes</p>
                </div>
              </div>
            </div>
          ))}
        </Section>

        <Section id="seo">
          <Pill accent="orange">SEO WEB • GRUPO LE COCÓ</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-8">{seoGrupo.title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {seoGrupo.cards.map((c, i) => (
              <StatCard key={i} label={c.label} value={c.value} accent={c.accent as Accent} />
            ))}
          </div>

          <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl mb-6">
            <h3 className="text-lg font-black mb-4">Métricas clave</h3>
            <div className="grid grid-cols-2 gap-4">
              {seoGrupo.metrics.map((m, i) => (
                <div key={i} className={`border-l-4 pl-4 ${colorMap[m.accent as Accent].border}`}>
                  <p className={`text-2xl font-black ${colorMap[m.accent as Accent].text}`}>{m.value}</p>
                  <p className="text-sm text-gray-400 font-semibold">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`border ${colorMap.orange.border} border-opacity-30 ${colorMap.orange.bg} p-6 rounded-xl`}>
            <p className="text-sm text-gray-200 font-medium">
              <strong className={`font-black ${colorMap.orange.text}`}>Keywords principales:</strong> {seoGrupo.keywords}
            </p>
          </div>
        </Section>

        <Section>
          <Pill accent="cyan">SEO WEB • FELLINA</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-8">{seoFellina.title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {seoFellina.cards.map((c, i) => (
              <StatCard key={i} label={c.label} value={c.value} accent={c.accent as Accent} />
            ))}
          </div>

          <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl mb-6">
            <h3 className="text-lg font-black mb-4">Métricas clave</h3>
            <div className="grid grid-cols-2 gap-4">
              {seoFellina.metrics.map((m, i) => (
                <div key={i} className={`border-l-4 pl-4 ${colorMap[m.accent as Accent].border}`}>
                  <p className={`text-2xl font-black ${colorMap[m.accent as Accent].text}`}>{m.value}</p>
                  <p className="text-sm text-gray-400 font-semibold">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`border ${colorMap.cyan.border} border-opacity-30 ${colorMap.cyan.bg} p-6 rounded-xl`}>
            <p className="text-sm text-gray-200 font-medium">
              <strong className={`font-black ${colorMap.cyan.text}`}>Keywords principales:</strong> {seoFellina.keywords}
            </p>
          </div>
        </Section>

        <Section>
          <Pill accent="pink">SEO WEB • LA CERDA</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-8">{seoLaCerda.title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {seoLaCerda.cards.map((c, i) => (
              <StatCard key={i} label={c.label} value={c.value} accent={c.accent as Accent} />
            ))}
          </div>

          <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl mb-6">
            <h3 className="text-lg font-black mb-4">Performance destacado</h3>
            <div className="grid grid-cols-2 gap-4">
              {seoLaCerda.metrics.map((m, i) => (
                <div key={i} className={`border-l-4 pl-4 ${colorMap[m.accent as Accent].border}`}>
                  <p className={`text-2xl font-black ${colorMap[m.accent as Accent].text}`}>{m.value}</p>
                  <p className="text-sm text-gray-400 font-semibold">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`border ${colorMap.pink.border} border-opacity-30 ${colorMap.pink.bg} p-6 rounded-xl`}>
            <p className="text-sm text-gray-200 font-medium">
              <strong className={`font-black ${colorMap.pink.text}`}>Keywords principales:</strong> {seoLaCerda.keywords}
            </p>
          </div>
        </Section>

        <Section>
          <Pill accent="purple">SEO WEB • LA MORENILLA</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-8">{seoLaMorenilla.title}</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {seoLaMorenilla.cards.map((c, i) => (
              <StatCard key={i} label={c.label} value={c.value} accent={c.accent as Accent} />
            ))}
          </div>

          <div className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl mb-6">
            <h3 className="text-lg font-black mb-4">Rendimiento SEO</h3>
            <div className="grid grid-cols-2 gap-4">
              {seoLaMorenilla.metrics.map((m, i) => (
                <div key={i} className={`border-l-4 pl-4 ${colorMap[m.accent as Accent].border}`}>
                  <p className={`text-2xl font-black ${colorMap[m.accent as Accent].text}`}>{m.value}</p>
                  <p className="text-sm text-gray-400 font-semibold">{m.label}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`border ${colorMap.purple.border} border-opacity-30 ${colorMap.purple.bg} p-6 rounded-xl`}>
            <p className="text-sm text-gray-200 font-medium">
              <strong className={`font-black ${colorMap.purple.text}`}>Fortalezas:</strong> {seoLaMorenilla.fortalezas}
            </p>
          </div>
        </Section>

        <Section id="totales">
          <Pill accent="green">SEO WEB • TOTALES</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-10">Tráfico Web Total</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {seoTotales.cards.map((c, i) => (
              <StatCard key={i} label={c.label} value={c.value} accent={c.accent as Accent} />
            ))}
          </div>

          <div className="border border-cyan-500/20 bg-slate-900 p-8 rounded-xl mb-8">
            <h3 className="text-2xl font-black mb-6">Distribución por Local</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {seoTotales.distribucion.map((d, i) => (
                <div key={i} className={`border-l-4 pl-4 ${colorMap[d.accent as Accent].border}`}>
                  <p className={`text-3xl font-black ${colorMap[d.accent as Accent].text}`}>{d.value}</p>
                  <p className="text-sm text-gray-300 font-semibold">{d.label}</p>
                  <p className="text-xs text-gray-500 mt-1 font-bold">{d.sub}</p>
                </div>
              ))}
            </div>
          </div>

          <div className={`border ${colorMap.green.border} border-opacity-30 ${colorMap.green.bg} p-6 rounded-xl`}>
            <p className="text-sm text-gray-200 font-medium">
              <strong className={`font-black ${colorMap.green.text}`}>Resumen:</strong> {seoTotales.resumen}
            </p>
          </div>
        </Section>

        <Section id="roadmap">
          <Pill accent="yellow">ROADMAP</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-6 mb-10">Próximos Pasos</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            {roadmap.bloques.map((b, i) => (
              <div key={i} className="border border-cyan-500/20 bg-slate-900 p-6 rounded-xl">
                <div className="text-4xl mb-3">{b.icon}</div>
                <h3 className="text-xl font-black mb-2">{b.title}</h3>
                <p className="text-sm text-gray-300 font-medium">{b.desc}</p>
              </div>
            ))}
          </div>

          <div className="border border-yellow-500/30 bg-slate-900 p-8 rounded-xl">
            <h3 className="text-2xl font-black mb-6">Objetivos Q4 2025</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-black mb-3 text-yellow-400 text-sm tracking-wide">MANTENER</h4>
                <ul className="space-y-2 text-sm text-gray-200">
                  {roadmap.objetivosMantener.map((t, i) => (
                    <li key={i} className="flex gap-2 font-medium"><span className="text-green-400">✓</span> {t}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="font-black mb-3 text-cyan-400 text-sm tracking-wide">ALCANZAR</h4>
                <ul className="space-y-2 text-sm text-gray-200">
                  {roadmap.objetivosAlcanzar.map((t, i) => (
                    <li key={i} className="flex gap-2 font-medium"><span className="text-cyan-400">→</span> {t}</li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-6 pt-6 border-t border-cyan-500/20">
              <p className="text-xs text-gray-400 font-medium">
                <strong className="text-cyan-400">Ejemplos búsquedas objetivo:</strong> {roadmap.ejemplosBusqueda}
              </p>
            </div>
          </div>
        </Section>

        <Section id="cierre">
          <Pill accent="cyan">RESUMEN EJECUTIVO</Pill>
          <h2 className="text-4xl md:text-6xl font-black mt-8 mb-8">Resultados del Trimestre</h2>

          <div className="grid grid-cols-2 gap-6 max-w-3xl mb-10">
            <StatCard label="Interacciones totales" value={'+7.000'} accent="cyan" />
            <StatCard label="Clics web orgánicos" value={'9.766'} accent="yellow" />
          </div>

          <div className="border border-cyan-500/20 bg-slate-900 p-8 rounded-2xl max-w-2xl mb-8">
            <p className="text-xl leading-relaxed text-gray-200 font-medium">
              Cada interacción representa un cliente potencial que ha encontrado tu negocio a través de
              <span className="text-cyan-400 font-black"> estrategias de SEO Local</span> implementadas durante este periodo.
            </p>
          </div>

          <div className="inline-block border border-yellow-500/30 bg-yellow-500/10 px-8 py-4 rounded-xl mb-6">
            <p className="font-black text-lg text-yellow-400">Gracias por confiar en nuestro trabajo</p>
          </div>

          <div className="text-sm text-gray-400 font-black mt-4">www.doscerostudio.com</div>
        </Section>
      </div>
    </main>
  );
}
