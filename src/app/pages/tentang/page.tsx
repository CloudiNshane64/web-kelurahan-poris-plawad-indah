"use client";
import { useState } from "react";
import Image from "next/image";
import { Bar, Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from "chart.js";

// Registrasi komponen Chart.js
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend
);

export default function Tentang() {
  // State untuk filter dropdown
  const [kabupaten, setKabupaten] = useState("All");
  const [kecamatan, setKecamatan] = useState("All");
  const [kelurahan, setKelurahan] = useState("All");
  const [rw, setRw] = useState("All");

  return (
    <div className="flex flex-col min-h-screen bg-gray-800 text-white pt-20 p-6">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold">
          Dashboard <span className="text-yellow-400">Kependudukan</span>
        </h1>
        <p className="mt-2 max-w-3xl mx-auto">
          Dashboard Kependudukan Tingkat Rukun Warga di
          Data bersumber dari Data Kependudukan Bersih
          (DKB) Ditjen Dukcapil Kemendagri RI.
        </p>
      </header>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 gap-6">

       {/* Grafik Pie - Jumlah Penduduk & KK */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
           <div className="bg-gray-700 p-4 rounded-lg items-center">
            <Pie
              data={{
                labels: ["Penduduk Laki-laki", "Penduduk Perempuan"],
                datasets: [
                  {
                    data: [17460, 18142], // Dummy data
                    backgroundColor: ["#FFB300", "#FFFFFF"],
                  },
                ],
              }}
            />
            <p className="text-center mt-4 text-lg font-semibold">
              Jumlah Penduduk
            </p>
          </div>

          <div className="bg-gray-700 p-4 rounded-lg">
            <Pie
              data={{
                labels: ["Penduduk Datang", "Penduduk Pindah"],
                datasets: [
                  {
                    data: [170, 254], // Dummy data
                    backgroundColor: ["#FFB300", "#FFFFFF"],
                  },
                ],
              }}
            />
            <p className="text-center mt-4 text-lg font-semibold">
              Jumlah Mutasi Penduduk
            </p>
          </div>
        </div>
      </div>

      {/* Tabel Data Penduduk */}
      <div className="bg-gray-700 p-6 mt-8 rounded-lg">
        <h2 className="text-xl font-bold mb-4">Data Rentang Usia Penduduk</h2>
        <table className="w-full border-collapse">
          <thead className="bg-gray-800">
            <tr>
              <th className="p-2">Usia</th>
              <th className="p-2">Laki-laki</th>
              <th className="p-2">Perempuan</th>
              <th className="p-2">Total</th>
            </tr>
          </thead>
          <tbody>
            {[
                { usia: "0-14", laki: 5150, perempuan: 5742, total: 10877 },
                { usia: "15-64", laki: 11711, perempuan: 11765, total: 23476 },
                { usia: "65+", laki: 599, perempuan: 635, total: 1234 },
              ].map((row, index) => (
                <tr key={index} className="border-t">
                  <td className="p-2">{row.usia}</td>
                  <td className="p-2">{row.laki.toLocaleString("id-ID")}</td>
                  <td className="p-2">{row.perempuan.toLocaleString("id-ID")}</td>
                  <td className="p-2 font-bold">{row.total.toLocaleString("id-ID")}</td>
                </tr>
              ))}
          </tbody>

        </table>
      </div>

      {/* Piramida Penduduk */}
      <div className="bg-gray-700 p-6 mt-8 rounded-lg">
        <h2 className="text-xl font-bold mb-4">Piramida Penduduk</h2>
        <Bar
          data={{
            labels: ["0-14", "15-64", "64+"],
            datasets: [
              {
                label: "Laki-laki",
                data: [5151, 11711, 599], // Dummy Data
                backgroundColor: "#FFB300",
              },
              {
                label: "Perempuan",
                data: [5742, 11765, 635],
                backgroundColor: "#FFFFFF",
              },
            ],
          }}
          options={{
            indexAxis: "y",
            scales: { x: { beginAtZero: true } },
          }}
        />
      </div>

      {/* Section Tentang */}
      <section className="container mx-auto px-6 py-12 text-center">
        <h2 className="text-4xl font-bold">Tentang Kelurahan Poris Plawad Indah</h2>
      </section>

      {/* Informasi Tentang Kelurahan */}
      <section className="container mx-auto px-6 py-12 text-left">
        <div className="bg-gray-800 shadow-lg p-6 rounded-lg">
          <h4 className="text-2xl font-semibold mb-3">Gambaran Umum</h4>
          <p>Kelurahan Poris Plawad Indah merupakan salah satu kelurahan yang berada di wilayah barat Kota Tangerang dengan luas wilayah tercatat seluas 2,08 ha, dan berjarak sekitar 3,9 km dari titik pusat Kota Tangerang.</p>
          <p>Secara geografis, Kelurahan Poris Plawad Indah mempunyai batas wilayah sebagai berikut :</p>
          <p>1. Utara, berbatasan dengan Kelurahan Poris Plawad Utara</p>
          <p>2. Sebelah Selatan, berbatasan dengan Kelurahan Cipete</p>
          <p>3.Sebelah Timur, berbatasan dengan Kelurahan Cipondoh</p>
          <p>4. Sebelah Barat, berbatasan dengan Kelurahan Kelapa Indah</p>

          <h2 className="text-2xl font-semibold mt-6">Letak Geografis</h2>
          <p>Terletak di Kecamatan Cipondoh dengan sekitar 73 RT dan 16 RW. Poris Plawad Indah memiliki luas 103 ha dengan populasi sekitar 16 ribu jiwa.</p>
          <p>Wilayah ini memiliki fasilitas umum yang cukup lengkap, membuatnya nyaman sebagai tempat tinggal.</p>

          <h2 className="text-2xl font-semibold mt-6">Kode Pos Poris Indah</h2>
          <p>Kode pos untuk seluruh wilayah Poris Plawad Indah adalah <strong>15141</strong>.</p>

          <h2 className="text-2xl font-semibold mt-6">Perumahan</h2>
          <p>Perumahan di sekitar wilayah ini meliputi Cluster Hazel Banjar Wijaya, Cluster Alden Banjar Wijaya, Cluster Mulberry, Perumahan Alam Indah, dan Kompleks Poris Indah.</p>

          <h2 className="text-2xl font-semibold mt-6">Kantor Kelurahan</h2>
          <p>Alamat kantor kelurahan: <strong>Jl. H. Ridan, RT.003/RW.001, Poris Plawad Indah, Kec. Cipondoh, Kota Tangerang, Banten 15141</strong>.</p>
          <p>Kontak: <strong>(021) 55764961</strong>.</p>

          <h2 className="text-2xl font-bold mt-10">Fasilitas di Wilayah</h2>

          <h3 className="text-xl font-semibold mt-6">Jasa Pengiriman</h3>
          <p>Beberapa jasa pengiriman di sekitar wilayah ini termasuk TIKI, Lion Parcel, Wahana Logistik, J&T Express, JNE, Ninja Express, dan SiCepat.</p>

          <h3 className="text-xl font-semibold mt-6">Pendidikan</h3>
          <p>Wilayah ini memiliki banyak institusi pendidikan, termasuk SD, SMP, SMA, serta lembaga pendidikan berbasis Islam seperti Pesantren Al-Manshuriyah dan SDIT Asy-Syukriyyah.</p>

          <h3 className="text-xl font-semibold mt-6">Kuliner</h3>
          <p>Berbagai tempat kuliner tersedia di wilayah ini, seperti Milled Artisan Bakery, Bakmie Hasan, Burger King, Holland Bakery, dan Kopi Kenangan.</p>

          <h3 className="text-xl font-semibold mt-6">Keamanan Wilayah</h3>
          <p>Keamanan wilayah didukung oleh <strong>Polsek Cipondoh</strong> di Jl. KH Hasyim Ashari 54.</p>

          <h3 className="text-xl font-semibold mt-6">Pusat Perbelanjaan</h3>
          <p>Terdapat berbagai pusat perbelanjaan, termasuk Indomaret, Alfamart, GS Supermarket Cipondoh, dan Summarecon Mall.</p>

          <h3 className="text-xl font-semibold mt-6">Hiburan</h3>
          <p>Fasilitas hiburan meliputi Paradise Swimming Pool, KingKong Gym Poris, Poris Sport Club, dan Pemancingan Telaga Modern.</p>

          <h3 className="text-xl font-semibold mt-6">Kawasan Industri</h3>
          <p>Wilayah ini memiliki industri seperti <strong>PT Artha Utama Foodindo</strong> (Distributor AICE Ice Cream).</p>

          <h3 className="text-xl font-semibold mt-6">Kesehatan</h3>
          <p>Fasilitas kesehatan meliputi Klinik Poris Indah, Apotek K24, dan Klinik dr. Susanto.</p>
        </div>
      </section>

    </div>
  );
}
