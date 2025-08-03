"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { jsPDF } from "jspdf";

type FormData = {
  nama: string;
  nik: string;
  noKK: string;
  alamatAsal: string;
  rtAsal: string;
  provinsiAsal: string;
  kabupatenAsal: string;
  kelurahanAsal: string;
  kecamatanAsal: string;
  rwAsal: string;
  klasifikasiPindah: string;
  alasanPindah: string;
  alamatTujuan: string;
  provinsiTujuan: string;
  kabupatenTujuan: string;
  kecamatanTujuan: string;
  kelurahanTujuan: string;
  rtTujuan: string;
  rwTujuan: string;
};

const FormulirPermohonan: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const doc = new jsPDF();

    doc.setFontSize(14);
    doc.text("KELURAHAN PORIS PLAWAD INDAH", 20, 20);
    doc.text("Jl. Poris Indah No. 1, Tangerang", 20, 28);
    doc.text(" ", 20, 36);
    doc.text("Permohonan Kedatangan", 20, 44);

    doc.setFontSize(12);
    doc.text(`Nama: ${data.nama}`, 20, 60);
    doc.text(`NIK: ${data.nik}`, 20, 68);
    doc.text(`No KK: ${data.noKK}`, 20, 68);
    doc.text(`Alamat Asal: ${data.alamatAsal}`, 20, 76);
    doc.text(`Rt Asal: ${data.rtAsal}`, 20, 84);
    doc.text(`Rw Asal: ${data.rwAsal}`, 20, 92);
    doc.text(`Provinsi Asal: ${data.provinsiAsal}`, 20, 92);
    doc.text(`Kabupaten/Kota Asal: ${data.kabupatenAsal}`, 20, 92);
    doc.text(`Kecamatan Asal: ${data.kecamatanAsal}`, 20, 92);
    doc.text(`Kelurahan Asal: ${data.kelurahanAsal}`, 20, 92);
    
    doc.text(`Klasifikasi Pindah: ${data.klasifikasiPindah}`, 20, 100);
    doc.text(`Alasan Pindah: ${data.alasanPindah}`, 20, 100);
    doc.text(`Alamat Tujuan: ${data.alamatTujuan}`, 20, 116);
    doc.text(`Provinsi Tujuan: ${data.provinsiTujuan}`, 20, 124);
    doc.text(`Kabupaten/Kota Tujuan: ${data.kabupatenTujuan}`, 20, 132);
    doc.text(`Kecamatan Tujuan: ${data.kecamatanTujuan}`, 20, 140);
    doc.text(`Kelurahan Tujuan: ${data.kelurahanTujuan}`, 20, 148);
    doc.text(`Rt Tujuan: ${data.rtTujuan}`, 20, 145);
    doc.text(`Rw Tujuan: ${data.rwTujuan}`, 20, 147);

    doc.text(`Tangerang, ${new Date().toLocaleDateString()}`, 20, 160);
    doc.text("Pemohon,", 20, 180);
    doc.line(20, 260, 100, 250);
    
    doc.save("Permohonan_Pelayanan.pdf");
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Permohonan Kedatangan
      </h1>
      <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Kolom Kiri */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Nama</label>
            <input
              {...register("nama", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">NIK</label>
            <input
              {...register("nik", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">No KK</label>
            <input
              {...register("noKK", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Alamat Asal</label>
            <input
              {...register("alamatAsal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900" 
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Rt Asal</label>
            <input
              {...register("rtAsal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Rw Asal</label>
            <input
              {...register("rwAsal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Provinsi Asal</label>
            <input
              {...register("provinsiAsal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kabupaten Asal</label>
            <input
              {...register("kabupatenAsal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kecamatan Asal</label>
            <input
              {...register("kecamatanAsal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kelurahan Asal</label>
            <input
              {...register("kelurahanAsal", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          
        </div>

        {/* Kolom Kanan */}
        <div className="space-y-4">
          <div>
            <label className="block mb-1 font-medium">Klasifikasi Pindah</label>
            <select
              {...register("klasifikasiPindah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            >
              <option value="">-- Pilih Jenis Klasifikasi --</option>
              <option value="Surat Domisili">Dalam satu desa/kelurahan yang disebut dengan nama lain</option>
              <option value="Surat Pengantar">Antar desa/kelurahan atau yang disebut dengan nama lain dalam satu kecamatan</option>
              <option value="Surat Keterangan">Antar kecamatan atau yang disebut dengan nama lain dalam satu kabupaten/kota</option>
              <option value="Surat Keterangan">Antar kabupaten/kota dalam satu provinsi</option>
              <option value="Surat Keterangan">Antar provinsi</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Alasan Pindah</label>
            <select
              {...register("alasanPindah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            >
              <option value="">-- Pilih Alasan Pindah --</option>
              <option value="Surat Domisili">Pekerjaan</option>
              <option value="Surat Pengantar">Pendidikan</option>
              <option value="Surat Keterangan">Keamanan</option>
              <option value="Surat Keterangan">Kesehatan</option>
              <option value="Surat Keterangan">Keluarga</option>
              <option value="Surat Keterangan">Perumahan</option>
              <option value="Surat Keterangan">Lainnya</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Alamat Tujuan</label>
            <input
              {...register("alamatTujuan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Provinsi Tujuan</label>
            <input
              {...register("provinsiTujuan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kabupaten/Kota Tujuan</label>
            <input
              {...register("kabupatenTujuan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kecamatan Tujuan</label>
            <input
              {...register("kecamatanTujuan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kelurahan Tujuan</label>
            <input
              {...register("kelurahanTujuan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Rt Tujuan</label>
            <input
              {...register("rtTujuan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">(Rw)</label>
            <input
              {...register("rwTujuan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            />
          </div>
           <div>
            <label className="block mb-1 font-medium">Alasan Pindah</label>
            <select
              {...register("alasanPindah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            >
              <option value="">-- Pilih Status --</option>
              <option value="Surat Domisili">Membuat KK baru</option>
              <option value="Surat Pengantar">Numpang KK</option>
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
 