"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { jsPDF } from "jspdf";

type FormData = {
  nama: string;
  nik: string;
  tanggalLahir: string;
  alamat: string;
  nomorTelepon: string;
  jenisPermohonan: string;
  namaUsaha: string;
  jenisUsaha: string;
  alamatUsaha: string;
  tahunUsaha: string;
  skalaUsaha: string;
};

const FormulirPermohonan: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("KELURAHAN PORIS PLAWAD INDAH", 20, 20);
    doc.text("Jl. Poris Indah No. 1, Tangerang", 20, 28);
    doc.text(" ", 20, 36);
    doc.text("Permohonan Izin Usaha", 20, 44);

    doc.setFontSize(12);
    doc.text(`Nama: ${data.nama}`, 20, 60);
    doc.text(`NIK: ${data.nik}`, 20, 68);
    doc.text(`Tanggal Lahir: ${data.tanggalLahir}`, 20, 76);
    doc.text(`Alamat: ${data.alamat}`, 20, 84);
    doc.text(`Nomor Telepon: ${data.nomorTelepon}`, 20, 92);
    doc.text(`Jenis Permohonan: ${data.jenisPermohonan}`, 20, 100);

    doc.text(`Nama Usaha: ${data.namaUsaha}`, 20, 116);
    doc.text(`Jenis Usaha: ${data.jenisUsaha}`, 20, 124);
    doc.text(`Alamat Usaha: ${data.alamatUsaha}`, 20, 132);
    doc.text(`Tahun Usaha: ${data.tahunUsaha}`, 20, 140);
    doc.text(`Skala Usaha: ${data.skalaUsaha}`, 20, 148);

    doc.text(`Tanggal Permohonan: ${new Date().toLocaleDateString()}`, 20, 160);
    doc.text("Tanda Tangan Pemohon:", 20, 180);
    doc.text("(Tangerang,                             )", 20, 190);
    doc.line(20, 260, 100, 250);
    
    doc.save("Permohonan_Pelayanan.pdf");
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Permohonan Izin Usaha
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Kolom Kiri */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Nama</label>
            <input
              {...register("nama", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan nama lengkap"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">NIK</label>
            <input
              {...register("nik", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan NIK"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Tempat, Tanggal Lahir</label>
            <input
              {...register("tanggalLahir", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Alamat</label>
            <input
              {...register("alamat", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan alamat lengkap"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Nomor Telepon</label>
            <input
              type="tel"
              {...register("nomorTelepon", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan nomor telepon"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Jenis Permohonan</label>
            <select
              {...register("jenisPermohonan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            >
              <option value="">-- Pilih Jenis Permohonan --</option>
              <option value="Surat Domisili">Surat Domisili</option>
              <option value="Surat Pengantar">Surat Pengantar</option>
              <option value="Surat Keterangan">Surat Keterangan</option>
            </select>
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Nama Usaha</label>
            <input
              {...register("namaUsaha", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan nama usaha"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Jenis Usaha</label>
            <input
              {...register("jenisUsaha", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan jenis usaha"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Alamat Usaha</label>
            <input
              {...register("alamatUsaha", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan alamat usaha"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Tahun Usaha</label>
            <input
              type="date"
              {...register("tahunUsaha", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan tahun usaha"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Skala Usaha</label>
            <select
              {...register("skalaUsaha", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            >
              <option value="">-- Pilih Skala Usaha --</option>
              <option value="Kecil">Kecil</option>
              <option value="Menengah">Menengah</option>
              <option value="Besar">Besar</option>
            </select>
          </div>
        </div>

        {/* Tombol Submit Full Width */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700 transition-colors"
          >
            Generate PDF
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormulirPermohonan;
