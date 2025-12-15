import Link from 'next/link';

const programs = [
  {
    title: "Bachelor's Degrees",
    href: '/academics/bachelor-degrees',
  },
  {
    title: 'Summer Programs',
    href: '/academics/summer-programs',
  },
  {
    title: 'Exchange programs',
    href: '/academics/study-abroad',
  },
  {
    title: 'Executive MBA',
    href: '/academics/executive-mba',
  },
  {
    title: 'ELI – English Language Institute',
    href: '/academics/english-language-institute',
  },
];

export default function Academics() {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-12 gap-8 max-w-6xl mx-auto">
          {/* Heading */}
          <div className="md:col-span-4 flex flex-col justify-center">
            <h2 className="text-3xl md:text-4xl font-bold text-[#002856] mb-4">
              AUBG <br /> Academics
            </h2>
            <p className="text-lg text-gray-700">
              Discover the program that sparks your passion and sets you up for success. 
              Your academic journey awaits!
            </p>
          </div>

          {/* Programs Grid */}
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {programs.map((program, index) => (
              <Link
                key={index}
                href={program.href}
                className="group relative bg-gradient-to-br from-[#005092] to-[#002856] rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-all aspect-[4/3]"
              >
                <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-20 transition-opacity" />
                <div className="absolute inset-0 p-6 flex items-end">
                  <h3 className="text-xl font-semibold text-white">
                    {program.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
