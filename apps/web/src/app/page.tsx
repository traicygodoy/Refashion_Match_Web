import Link from 'next/link';
import Image from 'next/image';
import { Scan, HeartHandshake, Leaf } from 'lucide-react';
import { Logo } from '@/components/ui/logo';

// ─── Dados estáticos ──────────────────────────────────────────────────────────

const HOW_IT_WORKS = [
  {
    icon: Scan,
    title: 'IA Para Reaproveitamento',
    desc: 'Tire foto da sua peça e receba sugestões de transformação',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
  {
    icon: HeartHandshake,
    title: 'Match De Estilo',
    desc: 'Curta ou descarte até encontrar seu match perfeito',
    color: 'text-accent',
    bg: 'bg-accent/10',
  },
  {
    icon: Leaf,
    title: 'Parcerias Locais e Sustentabilidade',
    desc: 'Transforme roupas, apoie artesãos locais e fique na moda',
    color: 'text-primary',
    bg: 'bg-primary/10',
  },
];

const IMPACTS = [
  { label: 'Ambiental', desc: 'Menos roupas descartadas.' },
  { label: 'Social', desc: 'Geração de renda para costureiras e designers.' },
  { label: 'Educacional', desc: 'Incentivo á economia circular.' },
];

const COMMUNITY = [
  {
    name: 'Joana Silva',
    role: 'Costureira local',
    photo:
      'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Clara Costa',
    role: 'Designer',
    photo:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&h=200&fit=crop&crop=face',
  },
  {
    name: 'Paula Cristina',
    role: 'Usuária REfashion Match',
    photo:
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop&crop=face',
  },
];

// ─── Hero fashion images (stacked composition) ────────────────────────────────
const HERO_IMAGES = [
  {
    src: 'https://images.unsplash.com/photo-1551537482-f2075a1d41f2?auto=format&fit=crop&w=400&h=520&q=80',
    alt: 'Jaqueta jeans reaproveitada',
    cls: 'absolute top-0 right-4 w-44 h-60 rounded-3xl shadow-2xl rotate-3 z-20',
  },
  {
    src: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=400&h=520&q=80',
    alt: 'Vestido floral com bordados',
    cls: 'absolute top-10 left-0 w-40 h-56 rounded-3xl shadow-xl -rotate-2 z-10',
  },
  {
    src: 'https://images.unsplash.com/photo-1591561954557-26941169b49e?auto=format&fit=crop&w=400&h=400&q=80',
    alt: 'Bolsa de tecido reutilizado',
    cls: 'absolute bottom-0 right-0 w-36 h-44 rounded-3xl shadow-lg rotate-6 z-30',
  },
];

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white font-sans">

      {/* ── Header ── */}
      <header className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-gray-100">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 sm:py-3 flex items-center justify-between gap-3">
          <Logo size="sm" className="sm:hidden" />
          <Logo size="md" className="hidden sm:block" />
          <nav className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <Link
              href="/login"
              className="px-4 py-1.5 sm:px-5 sm:py-2 text-sm font-semibold text-gray-700 border border-gray-300 rounded-full hover:border-primary hover:text-primary transition-colors whitespace-nowrap"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="hidden sm:inline-block px-5 py-2 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-400 transition-colors whitespace-nowrap"
            >
              Crie sua Conta
            </Link>
            <Link
              href="/register"
              className="sm:hidden px-4 py-1.5 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-400 transition-colors whitespace-nowrap"
            >
              Cadastrar
            </Link>
          </nav>
        </div>
      </header>

      {/* ── Hero ── */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center">
        {/* Left — copy */}
        <div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
            Transforme roupas usadas em{' '}
            <span className="text-primary">peças exclusivas</span>
          </h1>
          <p className="mt-5 text-lg text-gray-500 leading-relaxed max-w-md">
            A plataforma que une tecnologia e sustentabilidade para criar seu
            match de estilo.
          </p>
          <Link
            href="/register"
            className="inline-block mt-8 px-8 py-3.5 bg-primary text-white rounded-full font-semibold text-base hover:bg-primary-400 transition-colors shadow-md shadow-primary/20"
          >
            Comece agora
          </Link>
        </div>

        {/* Right — product image composition */}
        <div className="relative h-80 md:h-96 hidden md:block">
          {HERO_IMAGES.map((img) => (
            <div key={img.src} className={`overflow-hidden ${img.cls}`}>
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          ))}
          {/* Decorative circle */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-56 h-56 rounded-full border-2 border-primary/15 border-dashed" />
          </div>
        </div>
      </section>

      {/* ── Como Funciona ── */}
      <section className="bg-gray-50 py-16 md:py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-12">
            Como Funciona
          </h2>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {HOW_IT_WORKS.map(({ icon: Icon, title, desc, color, bg }) => (
              <div
                key={title}
                className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center"
              >
                <div
                  className={`w-14 h-14 rounded-full ${bg} flex items-center justify-center mx-auto mb-4`}
                >
                  <Icon size={26} className={color} />
                </div>
                <h3 className={`font-bold text-base mb-2 ${color}`}>{title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link
              href="/register"
              className="inline-block px-8 py-3.5 bg-primary text-white rounded-full font-semibold hover:bg-primary-400 transition-colors"
            >
              Faça Parte da Nossa Comunidade
            </Link>
          </div>
        </div>
      </section>

      {/* ── Impacto + Comunidade ── */}
      <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid md:grid-cols-2 gap-16 items-start">
        {/* Left — Impacto */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-10">
            Impacto Esperado
          </h2>
          <div className="space-y-6">
            {IMPACTS.map(({ label, desc }) => (
              <div key={label} className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <Leaf size={18} className="text-primary" />
                </div>
                <p className="text-gray-700 leading-relaxed">
                  <span className="font-bold">{label}:</span> {desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Right — Comunidade */}
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-accent mb-10">
            Comunidade REfashion Match
          </h2>
          <div className="grid grid-cols-3 gap-4">
            {COMMUNITY.map(({ name, role, photo }) => (
              <div key={name} className="flex flex-col items-center text-center gap-2">
                <div className="w-20 h-20 rounded-full overflow-hidden relative bg-primary/10 border-2 border-primary/20 flex-shrink-0">
                  <Image
                    src={photo}
                    alt={name}
                    fill
                    className="object-cover"
                    unoptimized
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-primary leading-tight">{name}</p>
                  <p className="text-xs text-gray-400 mt-0.5">{role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Footer ── */}
      <footer className="bg-primary py-6">
        <p className="text-center text-white/90 text-sm">
          REfashion Match todos os direitos reservados.
        </p>
      </footer>
    </div>
  );
}
