"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { jsPDF } from "jspdf";

type FormData = {
  namaBayi: string;
  jenisKelamin: string;
  tempatLahir: string;
  tanggalLahir: string;
  waktuLahir: string;
  anakKe: string;
  kewarganegaraan: string;
  namaAyah: string;
  nikAyah: string;
  ttlAyah: string;
  pekerjaanAyah: string;
  namaIbu: string;
  nikIbu: string;
  ttlIbu: string;
  pekerjaanIbu: string;
  namaPelapor: string;
  nikPelapor: string;
  hubunganPelapor: string;
  alamatPelapor: string;
};

const FormulirAktaKelahiran: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("KELURAHAN PORIS PLAWAD INDAH", 20, 20);
    doc.text("Jl. Poris Indah No. 1, Tangerang", 20, 28);
    doc.text(" ", 20, 36);
    doc.text("Permohonan Pembuatan Akta Kelahiran", 20, 44);

    doc.setFontSize(12);
    doc.text(`Nama Bayi: ${data.namaBayi}`, 20, 60);
    doc.text(`Jenis Kelamin: ${data.jenisKelamin}`, 20, 68);
    doc.text(`Tempat Lahir: ${data.tempatLahir}`, 20, 76);
    doc.text(`Tanggal Lahir: ${data.tanggalLahir}`, 20, 84);
    doc.text(`Waktu Lahir: ${data.waktuLahir}`, 20, 92);
    doc.text(`Anak Ke-: ${data.anakKe}`, 20, 100);
    doc.text(`Kewarganegaraan: ${data.kewarganegaraan}`, 20, 108);

    doc.text(`Nama Ayah: ${data.namaAyah}`, 20, 116);
    doc.text(`NIK Ayah: ${data.nikAyah}`, 20, 124);
    doc.text(`TTL Ayah: ${data.ttlAyah}`, 20, 132);
    doc.text(`Pekerjaan Ayah: ${data.pekerjaanAyah}`, 20, 140);

    doc.text(`Nama Ibu: ${data.namaIbu}`, 20, 148);
    doc.text(`NIK Ibu: ${data.nikIbu}`, 20, 156);
    doc.text(`TTL Ibu: ${data.ttlIbu}`, 20, 164);
    doc.text(`Pekerjaan Ibu: ${data.pekerjaanIbu}`, 20, 172);

    doc.text(`Nama Pelapor: ${data.namaPelapor}`, 20, 180);
    doc.text(`NIK Pelapor: ${data.nikPelapor}`, 20, 188);
    doc.text(`Hubungan Pelapor: ${data.hubunganPelapor}`, 20, 196);
    doc.text(`Alamat Pelapor: ${data.alamatPelapor}`, 20, 204);

    doc.text(`Tangerang, ${new Date().toLocaleDateString()}`, 20, 220);
    doc.text("Pemohon,", 20, 240);
    doc.line(20, 260, 100, 260);

    doc.save("Permohonan_Akta_Kelahiran.pdf");
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Permohonan Pembuatan Akta Kelahiran
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {/* Kolom Kiri */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Nama Bayi</label>
            <input
              {...register("namaBayi", { required: true })}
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
            <label className="block mb-1 font-medium">Tempat Lahir</label>
            <input
              {...register("tempatLahir", { required: true })}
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
            <label className="block mb-1 font-medium">Waktu Lahir</label>
            <input
              type="time"
              {...register("waktuLahir", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Anak Ke-</label>
            <input
              {...register("anakKe", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kewarganegaraan</label>
            <input
              {...register("kewarganegaraan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
        </div>

        {/* Kolom Kanan */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Nama Ayah</label>
            <input
              {...register("namaAyah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">NIK Ayah</label>
            <input
              {...register("nikAyah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">TTL Ayah</label>
            <input
              {...register("ttlAyah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Pekerjaan Ayah</label>
            <input
              {...register("pekerjaanAyah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Nama Ibu</label>
            <input
              {...register("namaIbu", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">NIK Ibu</label>
            <input
              {...register("nikIbu", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">TTL Ibu</label>
            <input
              {...register("ttlIbu", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Pekerjaan Ibu</label>
            <input
              {...register("pekerjaanIbu", { required: true })}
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

export default FormulirAktaKelahiran;
