import Link from 'next/link';

const newsItems = [
  {
    title: 'Student Success Story',
    excerpt: 'Learn how AUBG students achieve their dreams and make a difference in the world.',
    category: 'Student Life',
  },
  {
    title: 'New Research Initiative',
    excerpt: 'AUBG launches groundbreaking research program in partnership with leading universities.',
    category: 'Research',
  },
  {
    title: 'Campus Development Update',
    excerpt: 'Discover the latest improvements and additions to our state-of-the-art campus facilities.',
    category: 'Campus',
  },
];

export default function AUBGToday() {
  return (
    <section className="py-16 md:py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-6">
            <div className="max-w-2xl">
              <h2 className="text-3xl md:text-4xl font-bold text-[#002856] mb-4">
                AUBG Today
              </h2>
              <p className="text-lg text-gray-700">
                Discover what it&apos;s like to study at one of Europe&apos;s top universities, and explore our 
                latest developments, student achievements, and alumni success stories.
              </p>
            </div>
            <Link
              href="/aubg-today"
              className="inline-flex items-center gap-2 px-6 py-3 border-2 border-[#E55B2B] text-[#E55B2B] rounded hover:bg-[#E55B2B] hover:text-white transition-colors font-medium whitespace-nowrap"
            >
              AUBG Today
              <svg className="w-5 h-5" fill="none" viewBox="0 0 31 7" xmlns="http://www.w3.org/2000/svg">
                <path d="M.993 3h-.5v1h.5V3zm29.993.5l-5-2.887v5.774l5-2.887zM.993 4h25.493V3H.993v1z" fill="currentColor"/>
              </svg>
            </Link>
          </div>

          {/* News Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {newsItems.map((item, index) => (
              <article
                key={index}
                className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow"
              >
                {/* Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-[#005092] to-[#002856]" />
                
                {/* Content */}
                <div className="p-6">
                  <span className="inline-block px-3 py-1 text-xs font-semibold text-[#005092] bg-blue-100 rounded-full mb-3">
                    {item.category}
                  </span>
                  <h3 className="text-xl font-bold text-[#002856] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 mb-4">
                    {item.excerpt}
                  </p>
                  <Link
                    href="#"
                    className="inline-flex items-center gap-2 text-[#E55B2B] font-medium hover:gap-3 transition-all"
                  >
                    Read more
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 11 11" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" clipRule="evenodd" d="M8.237 1.676H.404V.322H10.59v10.185H9.236V2.591l-7.86 7.86-.957-.957 7.818-7.818z" fill="currentColor"/>
                    </svg>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
