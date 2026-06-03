import Link from 'next/link';

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      <header className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <span className="text-2xl font-bold text-primary">REfashion Match</span>
        <nav className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-medium text-gray-600 hover:text-primary transition-colors"
          >
            Entrar
          </Link>
          <Link
            href="/register"
            className="px-4 py-2 text-sm font-semibold bg-primary text-white rounded-full hover:bg-primary-400 transition-colors"
          >
            Cadastrar
          </Link>
        </nav>
      </header>

      <section className="flex flex-col items-center justify-center px-6 py-24 text-center">
        <h1 className="text-4xl font-bold text-gray-900 max-w-2xl text-balance">
          Transforme roupas usadas em{' '}
          <span className="text-primary">peças exclusivas</span>
        </h1>
        <p className="mt-4 text-lg text-gray-500 max-w-xl text-balance">
          A plataforma que une tecnologia e sustentabilidade para criar seu
          match de estilo.
        </p>
        <div className="mt-8 flex gap-4">
          <Link
            href="/register"
            className="px-6 py-3 bg-primary text-white rounded-full font-semibold hover:bg-primary-400 transition-colors"
          >
            Comece Agora
          </Link>
          <Link
            href="/marketplace"
            className="px-6 py-3 border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-colors"
          >
            Ver Marketplace
          </Link>
        </div>
      </section>
    </main>
  );
}
