"use client";

import Link from "next/link";

export default function BerhasilPage() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center bg-gray-800 text-white p-6">
      <h1 className="text-3xl font-bold mb-4 text-green-400">Data Berhasil Dikirim</h1>
      <p className="mb-6 text-center">Terima kasih, data Anda telah berhasil dikirim dan diproses.</p>
      <Link href="/pages/pengaduan">
        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded text-white">
          Kembali ke Halaman Pengaduan
        </button>
      </Link>
    </div>
  );
}
