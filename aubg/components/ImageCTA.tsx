import Link from 'next/link';

export default function ImageCTA() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-8 items-center max-w-6xl mx-auto">
          {/* Image */}
          <div className="relative h-80 md:h-96 rounded-lg overflow-hidden shadow-lg">
            <div className="absolute inset-0 bg-gradient-to-br from-[#005092] to-[#002856]" />
            <div className="absolute inset-0 flex items-center justify-center text-white text-xl font-bold">
              World-Class Education
            </div>
          </div>

          {/* Content */}
          <div className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002856]">
              World-Class U.S. Education in Europe
            </h2>
            <p className="text-lg text-gray-700">
              Get top-quality American education at a renowned university in Europe. 
              Explore the world and enjoy international student life on a state-of-the-art campus.
            </p>
            <Link
              href="/admissions"
              className="inline-flex items-center gap-2 px-6 py-3 bg-[#E55B2B] text-white rounded hover:bg-[#CA2A02] transition-colors font-medium"
            >
              Start Your Journey Today
              <svg className="w-5 h-5" fill="none" viewBox="0 0 31 7" xmlns="http://www.w3.org/2000/svg">
                <path d="M.993 3h-.5v1h.5V3zm29.993.5l-5-2.887v5.774l5-2.887zM.993 4h25.493V3H.993v1z" fill="currentColor"/>
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
