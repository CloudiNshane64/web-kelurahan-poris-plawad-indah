"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { jsPDF } from "jspdf";

type FormData = {
  namaJenazah: string;
  nikJenazah: string;
  tempatLahir: string;
  tanggalLahir: string;
  jenisKelamin: string;
  kewarganegaraan: string;
  agama: string;
  pekerjaan: string;
  alamat: string;
  tanggalMeninggal: string;
  tempatMeninggal: string;
  sebabMeninggal: string;
  namaPelapor: string;
  nikPelapor: string;
  hubunganPelapor: string;
  alamatPelapor: string;
};

const FormulirAktaKematian: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("KELURAHAN PORIS PLAWAD INDAH", 20, 20);
    doc.text("Jl. Poris Indah No. 1, Tangerang", 20, 28);
    doc.text(" ", 20, 36);
    doc.text("Permohonan Pembuatan Akta Kematian", 20, 44);

    doc.setFontSize(12);
    doc.text(`Nama Jenazah: ${data.namaJenazah}`, 20, 60);
    doc.text(`NIK Jenazah: ${data.nikJenazah}`, 20, 68);
    doc.text(`Tempat, Tanggal Lahir: ${data.tempatLahir}, ${data.tanggalLahir}`, 20, 76);
    doc.text(`Jenis Kelamin: ${data.jenisKelamin}`, 20, 84);
    doc.text(`Kewarganegaraan: ${data.kewarganegaraan}`, 20, 92);
    doc.text(`Agama: ${data.agama}`, 20, 100);
    doc.text(`Pekerjaan: ${data.pekerjaan}`, 20, 108);
    doc.text(`Alamat: ${data.alamat}`, 20, 116);
    doc.text(`Tanggal Meninggal: ${data.tanggalMeninggal}`, 20, 124);
    doc.text(`Tempat Meninggal: ${data.tempatMeninggal}`, 20, 132);
    doc.text(`Sebab Meninggal: ${data.sebabMeninggal}`, 20, 140);

    doc.text(`Nama Pelapor: ${data.namaPelapor}`, 20, 156);
    doc.text(`NIK Pelapor: ${data.nikPelapor}`, 20, 164);
    doc.text(`Hubungan Pelapor: ${data.hubunganPelapor}`, 20, 172);
    doc.text(`Alamat Pelapor: ${data.alamatPelapor}`, 20, 180);

    doc.text(`Tangerang, ${new Date().toLocaleDateString()}`, 20, 200);
    doc.text("Pemohon,", 20, 220);
    doc.line(20, 260, 100, 260);

    doc.save("Permohonan_Akta_Kematian.pdf");
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Permohonan Pembuatan Akta Kematian
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Kolom Kiri */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Nama Jenazah</label>
            <input
              {...register("namaJenazah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">NIK Jenazah</label>
            <input
              {...register("nikJenazah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Tempat Lahir</label>
            <input
              {...register("tempatLahir", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Alamat</label>
            <input
              {...register("alamat", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Tanggal Lahir</label>
            <input
              type="date"
              {...register("tanggalLahir", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Jenis Kelamin</label>
            <select
              {...register("jenisKelamin", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            >
              <option value="">-- Pilih Jenis Kelamin --</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Kewarganegaraan</label>
            <input
              {...register("kewarganegaraan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Agama</label>
            <input
              {...register("agama", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Pekerjaan</label>
            <input
              {...register("pekerjaan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Tanggal Meninggal</label>
            <input
              type="date"
              {...register("tanggalMeninggal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Tempat Meninggal</label>
            <input
              {...register("tempatMeninggal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Sebab Meninggal</label>
            <input
              {...register("sebabMeninggal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>

          {/* Data Pelapor */}
          <div>
            <label className="block mb-1 font-medium">Nama Pelapor</label>
            <input
              {...register("namaPelapor", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">NIK Pelapor</label>
            <input
              {...register("nikPelapor", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Hubungan Pelapor</label>
            <input
              {...register("hubunganPelapor", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Alamat Pelapor</label>
            <input
              {...register("alamatPelapor", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
        </div>

        {/* Tombol Submit */}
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

export default FormulirAktaKematian;
