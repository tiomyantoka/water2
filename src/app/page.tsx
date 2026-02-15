import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 via-cyan-400 to-green-400 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Alkaline Water – Hidup Sehat Dimulai dari Air yang Anda Minum
              </h1>
              <p className="text-lg sm:text-xl mb-8 text-blue-50">
                Air alkali kaya antioksidan yang membantu menjaga kesehatan, mencegah penyakit, dan meningkatkan energi setiap hari.
              </p>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold text-lg shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300">
                Pesan Sekarang
              </button>
            </div>
            <div className="flex justify-center">
              <div className="relative w-full max-w-md aspect-square">
                <Image
                  src="https://images.unsplash.com/photo-1548839140-29a749e1cf4d?w=800&q=80"
                  alt="Alkaline Water"
                  fill
                  className="object-contain drop-shadow-2xl"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
      </section>

      {/* Manfaat Utama Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Manfaat Utama Alkaline Water
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Rasakan perubahan nyata dalam kesehatan Anda dengan manfaat luar biasa dari air alkali
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: "🧪",
                title: "Detoksifikasi Tubuh",
                description: "Membantu mengeluarkan racun dan zat berbahaya dari dalam tubuh secara alami"
              },
              {
                icon: "🛡️",
                title: "Antioksidan Alami",
                description: "Melawan radikal bebas dan memperlambat proses penuaan sel"
              },
              {
                icon: "💧",
                title: "Hidrasi Optimal",
                description: "Penyerapan air lebih cepat untuk hidrasi maksimal di tingkat sel"
              },
              {
                icon: "⚖️",
                title: "Keseimbangan pH Tubuh",
                description: "Menjaga pH tubuh tetap seimbang untuk kesehatan optimal"
              }
            ].map((benefit, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="text-5xl mb-4">{benefit.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  {benefit.title}
                </h3>
                <p className="text-gray-600">{benefit.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pencegahan Penyakit Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Pencegahan Penyakit
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Lindungi kesehatan Anda dengan manfaat pencegahan dari Alkaline Water
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                icon: "❤️",
                title: "Menjaga tekanan darah tetap stabil",
                description: "Membantu mengatur tekanan darah untuk kesehatan jantung yang lebih baik"
              },
              {
                icon: "🦠",
                title: "Mendukung sistem imun tubuh",
                description: "Meningkatkan daya tahan tubuh melawan penyakit dan infeksi"
              },
              {
                icon: "🍃",
                title: "Menurunkan risiko gangguan pencernaan",
                description: "Menjaga kesehatan sistem pencernaan dan mencegah masalah lambung"
              },
              {
                icon: "⚡",
                title: "Membantu metabolisme lebih lancar",
                description: "Meningkatkan proses metabolisme untuk energi dan kesehatan optimal"
              }
            ].map((prevention, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 flex gap-4"
              >
                <div className="text-4xl flex-shrink-0">{prevention.icon}</div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">
                    {prevention.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{prevention.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Panduan Penggunaan Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Panduan Penggunaan
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Maksimalkan manfaat Alkaline Water dengan cara penggunaan yang tepat
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                number: "01",
                image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=600&q=80",
                title: "Konsumsi Harian",
                description: "Minum 2–3 liter Alkaline Water setiap hari untuk hidrasi optimal dan detoksifikasi tubuh"
              },
              {
                number: "02",
                image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=600&q=80",
                title: "Untuk Memasak",
                description: "Gunakan untuk memasak agar nutrisi makanan lebih terjaga dan lebih sehat"
              },
              {
                number: "03",
                image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=600&q=80",
                title: "Beauty Water",
                description: "Gunakan Beauty Water untuk perawatan kulit wajah dan rambut yang lebih sehat"
              }
            ].map((guide, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
              >
                <div className="relative h-48 w-full">
                  <Image
                    src={guide.image}
                    alt={guide.title}
                    fill
                    className="object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white text-blue-600 font-bold text-2xl w-12 h-12 rounded-full flex items-center justify-center shadow-lg">
                    {guide.number}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {guide.title}
                  </h3>
                  <p className="text-gray-600">{guide.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimoni Section */}
      <section className="py-20 bg-gradient-to-br from-cyan-50 to-blue-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
              Testimoni Pengguna
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Dengarkan pengalaman nyata dari pengguna Alkaline Water
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Andi",
                age: 35,
                avatar: "https://i.pravatar.cc/150?img=12",
                testimonial: "Sejak rutin minum Alkaline Water, saya merasa lebih bertenaga dan jarang sakit.",
                rating: 5
              },
              {
                name: "Sinta",
                age: 28,
                avatar: "https://i.pravatar.cc/150?img=45",
                testimonial: "Kulit saya lebih segar dan pencernaan lebih lancar.",
                rating: 5
              },
              {
                name: "Budi",
                age: 42,
                avatar: "https://i.pravatar.cc/150?img=33",
                testimonial: "Air ini benar-benar membuat hidup saya lebih sehat dan produktif.",
                rating: 5
              }
            ].map((testimonial, index) => (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="relative w-16 h-16 rounded-full overflow-hidden">
                    <Image
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 text-lg">
                      {testimonial.name}
                    </h4>
                    <p className="text-gray-500 text-sm">{testimonial.age} tahun</p>
                  </div>
                </div>
                <div className="flex gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="text-yellow-400 text-xl">⭐</span>
                  ))}
                </div>
                <p className="text-gray-600 italic">&ldquo;{testimonial.testimonial}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-20 bg-gradient-to-br from-blue-600 via-cyan-500 to-green-500 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
              Mulai Hidup Sehat Hari Ini
            </h2>
            <p className="text-lg sm:text-xl mb-8 text-blue-50">
              Dapatkan mesin Alkaline Water sekarang dan rasakan manfaatnya untuk Anda dan keluarga.
            </p>
            <button className="bg-white text-blue-600 px-10 py-5 rounded-full font-semibold text-xl shadow-2xl hover:shadow-3xl hover:scale-105 transition-all duration-300">
              Pesan Sekarang
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h3 className="text-2xl font-bold mb-4">Alkaline Water</h3>
            <p className="text-gray-400 mb-6">
              Hidup sehat dimulai dari air yang Anda minum
            </p>
            <p className="text-gray-500 text-sm">
              © 2026 Alkaline Water. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
