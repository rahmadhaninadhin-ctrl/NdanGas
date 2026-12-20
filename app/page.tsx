
import React from 'react'

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFDF9] text-gray-800 font-sans antialiased">
      {/* NAVBAR */}
      <nav className="max-w-7xl mx-auto px-6 py-6 flex justify-between items-center">
        <div className="text-2xl font-black text-orange-500 tracking-tight">
          Ndan<span className="text-gray-800">Gas</span>
        </div>
        <div className="hidden md:flex space-x-8 text-sm font-medium text-gray-600">
          <a href="#empathize" className="hover:text-orange-500 transition-colors">Empathize</a>
          <a href="#define" className="hover:text-orange-500 transition-colors">Define</a>
          <a href="#ideate" className="hover:text-orange-500 transition-colors">Ideate</a>
          <a href="#prototype" className="hover:text-orange-500 transition-colors">Prototype</a>
          <a href="#test" className="hover:text-orange-500 transition-colors">Test</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <header className="max-w-4xl mx-auto text-center px-6 py-20 md:py-32 flex flex-col items-center justify-center">
        <h1 className="text-6xl md:text-8xl font-black text-orange-500 tracking-tighter mb-6 animate-fade-in">
          NdanGas
        </h1>
        <h2 className="text-2xl md:text-4xl font-extrabold text-gray-900 tracking-tight max-w-2xl mb-6 leading-tight">
          Solusi Transportasi Modern yang Mengutamakan Kecepatan dan Kemudahan Alur Pemesanan
        </h2>
        <p className="text-base md:text-lg text-gray-600 max-w-2xl mb-10 leading-relaxed">
          Studi kasus UI/UX mendalam menggunakan metode Pendekatan Desain (Design Thinking)
          untuk memangkas kerumitan proses pemesanan kendaraan online.
        </p>

        {/* TOMBOL UTAMA */}
        <div className="flex justify-center">
          <a
            href="#prototype"
            className="bg-orange-500 hover:bg-orange-600 text-white px-10 py-4 rounded-full font-bold shadow-lg transition-all transform hover:scale-105 active:scale-95 text-center"
          >
            Tampilkan Portofolio
          </a>
        </div>
      </header>

      {/* TAHAP 1: EMPATHIZE */}
      <section id="empathize" className="max-w-5xl mx-auto px-6 py-16 border-t border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <span className="bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Tahap 1</span>
          <h3 className="text-2xl font-bold text-gray-900">Empathize</h3>
        </div>
        <p className="text-gray-600 leading-relaxed mb-6">
          Kami melakukan wawancara mendalam dan menyebar kuesioner kepada mahasiswa serta pekerja komuter yang menggunakan layanan transportasi online setiap hari. Tujuannya adalah memahami perilaku, kebutuhan nyata, dan hambatan emosional mereka saat memesan kendaraan di jam sibuk.
        </p>
        <div className="grid md:grid-cols-2 gap-6 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div>
            <h4 className="font-bold text-gray-900 mb-2">💡 Temuan Utama</h4>
            <p className="text-sm text-gray-600">Pengguna sering merasa cemas akibat ketidakpastian tarif dan alur aplikasi yang terlalu banyak klik penawaran promo.</p>
          </div>
          <div>
            <h4 className="font-bold text-gray-900 mb-2">👤 Persona Pengguna</h4>
            <p className="text-sm text-gray-600">Mahasiswa aktif dengan mobilitas tinggi yang membutuhkan kecepatan akses tanpa distraksi iklan pop-up.</p>
          </div>
        </div>
      </section>

      {/* TAHAP 2: DEFINE */}
      <section id="define" className="max-w-5xl mx-auto px-6 py-16 border-t border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <span className="bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Tahap 2</span>
          <h3 className="text-2xl font-bold text-gray-900">Define</h3>
        </div>
        <p className="text-gray-600 leading-relaxed mb-4">
          Dari data empati, kami merumuskan masalah inti menggunakan metode <i>Point of View</i> (POV), yaitu menyusun tantangan desain utama:
        </p>
        <blockquote className="bg-orange-50/50 border-l-4 border-orange-500 p-4 rounded-r-xl my-6">
          <p className="italic text-gray-700 font-medium">
            "Bagaimana kita bisa membantu komuter urban memesan transportasi online secara instan dalam kurang dari 3 kali klik tanpa terganggu informasi non-esensial?"
          </p>
        </blockquote>
      </section>

      {/* TAHAP 3: IDEATE */}
      <section id="ideate" className="max-w-5xl mx-auto px-6 py-16 border-t border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <span className="bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Tahap 3</span>
          <h3 className="text-2xl font-bold text-gray-900">Ideate</h3>
        </div>
        <p className="text-gray-600 leading-relaxed mb-6">
          Sesi <i>brainstorming</i> menghasilkan beberapa prioritas fitur untuk memotong alur pemesanan tradisional yang berbelit-belit menjadi sistem satu halaman terintegrasi.
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="text-xl mb-2">⚡</div>
            <h4 className="font-bold text-gray-900 mb-2">One-Tap Booking</h4>
            <p className="text-xs text-gray-600">Menyimpan rute favorit rumah-kampus atau rumah-kantor agar bisa langsung dipesan dari halaman beranda utama.</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="text-xl mb-2">💰</div>
            <h4 className="font-bold text-gray-900 mb-2">Smart Price Lock</h4>
            <p className="text-xs text-gray-600">Sistem transparan yang mengunci harga estimasi terbaik selama 2 menit pertama untuk menghindari lonjakan mendadak.</p>
          </div>
          <div className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm">
            <div className="text-xl mb-2">🎯</div>
            <h4 className="font-bold text-gray-900 mb-2">Clean Interface</h4>
            <p className="text-xs text-gray-600">Antarmuka minimalis bebas banner iklan yang memprioritaskan peta navigasi dan pilihan jenis kendaraan.</p>
          </div>
        </div>
      </section>

      {/* TAHAP 4: PROTOTYPE */}
      <section id="prototype" className="max-w-5xl mx-auto px-6 py-16 border-t border-gray-100">
        <div className="flex items-center space-x-3 mb-6">
          <span className="bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Tahap 4</span>
          <h3 className="text-2xl font-bold text-gray-900">Prototype</h3>
        </div>
        <p className="text-gray-600 leading-relaxed mb-8">
          Berikut adalah rancangan interaktif fidelitas tinggi (<i>High-Fidelity</i>) dari aplikasi NdanGas. Kamu dapat mencoba alur prototype secara langsung melalui tampilan berikut.
        </p>

        {/* EMBED FIGMA PROTOTYPE */}
        <div className="w-full rounded-2xl shadow-2xl overflow-hidden border border-gray-200 bg-white">
          <iframe
            className="w-full aspect-video"
            src="https://www.figma.com/embed?embed_host=share&url=https%3A%2F%2Fwww.figma.com%2Fproto%2FqttuZOiFPCAXXFi2JMIbfD%2FPrototype-NdanGas%3Fnode-id%3D2427-1148%26p%3Df%26scaling%3Dscale-down%26content-scaling%3Dfixed%26page-id%3D2427%253A870%26starting-point-node-id%3D2427%253A871"
            allowFullScreen
            title="Prototype Aplikasi NdanGas"
          />
        </div>
      </section>

      {/* TAHAP 5: TEST */}
      <section id="test" className="max-w-5xl mx-auto px-6 py-16 border-t border-gray-100 mb-12">
        <div className="flex items-center space-x-3 mb-6">
          <span className="bg-orange-100 text-orange-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">Tahap 5</span>
          <h3 className="text-2xl font-bold text-gray-900">Test</h3>
        </div>
        <p className="text-gray-600 leading-relaxed mb-6">
          Kami menguji prototipe ini menggunakan metode <i>Task-Based Usability Testing</i> kepada 5 pengguna baru berskala metrik keberhasilan tugas (<i>Task Success Rate</i>).
        </p>
        <div className="bg-white border border-gray-100 shadow-sm rounded-xl overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b border-gray-100 text-xs font-bold uppercase text-gray-500 tracking-wider">
                <th className="px-6 py-4">Metrik Evaluasi</th>
                <th className="px-6 py-4">Aplikasi Lama</th>
                <th className="px-6 py-4 text-orange-600">NdanGas Prototype</th>
              </tr>
            </thead>
            <tbody className="text-sm divide-y divide-gray-50 text-gray-600">
              <tr>
                <td className="px-6 py-4 font-medium text-gray-900">Waktu Pemesanan Rata-rata</td>
                <td className="px-6 py-4">45 - 60 Detik</td>
                <td className="px-6 py-4 font-bold text-green-600">12 Detik</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium text-gray-900">Jumlah Klik (<i>Clicks Needed</i>)</td>
                <td className="px-6 py-4">6 - 8 Kali Klik</td>
                <td className="px-6 py-4 font-bold text-green-600">2 Kali Klik</td>
              </tr>
              <tr>
                <td className="px-6 py-4 font-medium text-gray-900">Skor Kepuasan SUS</td>
                <td className="px-6 py-4">64 (Apt)</td>
                <td className="px-6 py-4 font-bold text-green-600">82 (Excellent)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-50 border-t border-gray-100 py-8 text-center text-xs text-gray-500">
        <p>© 2026 NdanGas Studio Case Study. Crafted for Excellence.</p>
      </footer>
    </div>
  )
}
