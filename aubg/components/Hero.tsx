import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative bg-gradient-to-br from-[#002856] to-[#005092] text-white pt-24 pb-16 md:pb-24">
      <div className="container mx-auto px-4">
        {/* Hero Content */}
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            American University in Bulgaria
          </h1>
          <p className="text-xl md:text-2xl mb-8 opacity-90">
            World-Class Liberal Arts Education in the Heart of Europe
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-4xl mx-auto">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2">40+</div>
            <p className="text-sm md:text-base opacity-90">nationalities represented on campus</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2">Liberal Arts</div>
            <p className="text-sm md:text-base opacity-90">education</p>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold mb-2">#1</div>
            <p className="text-sm md:text-base opacity-90">in career success</p>
          </div>
        </div>

        {/* CTA Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-6xl mx-auto">
          <Link
            href="/admissions/bachelors/study-in-europe"
            className="bg-white text-gray-900 p-6 rounded-lg hover:shadow-xl transition-shadow group"
          >
            <div className="space-y-2">
              <p className="font-semibold text-lg">Study in Europe</p>
              <p className="text-sm text-gray-600">Graduate with a U.S. Degree</p>
              <span className="inline-flex items-center gap-2 text-[#E55B2B] text-sm font-medium group-hover:gap-3 transition-all">
                Learn more
                <svg className="w-4 h-4" fill="none" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M8.237 1.676H.404V.322H10.59v10.185H9.236V2.591l-7.86 7.86-.957-.957 7.818-7.818z" fill="currentColor"/>
                </svg>
              </span>
            </div>
          </Link>

          <Link
            href="/blagoevgrad-and-bulgaria"
            className="bg-white text-gray-900 p-6 rounded-lg hover:shadow-xl transition-shadow group"
          >
            <div className="space-y-2">
              <p className="font-semibold text-lg">Your European Home Away from Home</p>
              <p className="text-sm text-gray-600">Life in Blagoevgrad, Bulgaria</p>
              <span className="inline-flex items-center gap-2 text-[#E55B2B] text-sm font-medium group-hover:gap-3 transition-all">
                Explore our location
                <svg className="w-4 h-4" fill="none" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M8.237 1.676H.404V.322H10.59v10.185H9.236V2.591l-7.86 7.86-.957-.957 7.818-7.818z" fill="currentColor"/>
                </svg>
              </span>
            </div>
          </Link>

          <Link
            href="/admissions/bachelors/cost-aid/loans"
            className="bg-white text-gray-900 p-6 rounded-lg hover:shadow-xl transition-shadow group"
          >
            <div className="space-y-2">
              <p className="font-semibold text-lg">FAFSA</p>
              <p className="text-sm text-gray-600">Federal Direct Loans</p>
              <span className="inline-flex items-center gap-2 text-[#E55B2B] text-sm font-medium group-hover:gap-3 transition-all">
                Discover here
                <svg className="w-4 h-4" fill="none" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M8.237 1.676H.404V.322H10.59v10.185H9.236V2.591l-7.86 7.86-.957-.957 7.818-7.818z" fill="currentColor"/>
                </svg>
              </span>
            </div>
          </Link>
        </div>

        {/* Scroll Indicator */}
        <div className="flex justify-center mt-12">
          <div className="animate-bounce">
            <svg className="w-6 h-6 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
