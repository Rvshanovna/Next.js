export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50">

      {/* Hero Section */}
      <section className="bg-linear-to-r from-blue-600 to-purple-600 text-white py-24">
        <div className="max-w-6xl mx-auto text-center px-6">
          <h1 className="text-5xl font-bold mb-6">
            Welcome to Our Platform
          </h1>
          <p className="text-lg mb-8 text-blue-100">
            Zamonaviy web platformaga xush kelibsiz. Bu yerda siz turli xizmatlar,
            ma'lumotlar va imkoniyatlardan foydalanishingiz mumkin.
          </p>

          <div className="flex justify-center gap-4">
            <button className="px-6 py-3 bg-white text-blue-600 font-semibold rounded-lg hover:bg-gray-100 transition">
              Get Started
            </button>

            <button className="px-6 py-3 border border-white rounded-lg hover:bg-white hover:text-blue-600 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>


      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-8">
        <div className="max-w-6xl mx-auto text-center">
          <p>© 2026 My Platform. All rights reserved.</p>
        </div>
      </footer>

    </main>
  );
}