"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { jsPDF } from "jspdf";

type FormData = {
  nama: string;
  nik: string;
  tanggalLahir: string;
  jenisKelamin: string;
  golonganDarah: string;
  agama: string;
  status: string;
  pendidikan: string;
  nomorTelepon: string;
  jenisPermohonan: string;
  pekerjaan: string;
  kewarganegaraan: string;
  alamat: string;
  kelurahan: string;
  kecamatan: string;
  kabupaten: string;
  provinsi: string;
  kodePos: string;
};

const FormulirPermohonan: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const doc = new jsPDF();

    // === KOP SURAT ===
    doc.setFont("Times", "Bold");
    doc.setFontSize(16);
    doc.text("PEMERINTAH KOTA TANGERANG", 105, 20, { align: "center" });
    doc.text("KECAMATAN CIPONDOH", 105, 28, { align: "center" });
    doc.text("KELURAHAN PORIS PLAWAD INDAH", 105, 36, { align: "center" });
    doc.setFont("Times", "Normal");
    doc.setFontSize(10);
    doc.text(
      "Jl. H. Ridan, RT.003/RW.001, Poris Plawad Indah, Kec. Cipondoh, Kota Tangerang, Banten 15141",
      105,
      44,
      { align: "center" }
    );
    doc.line(20, 48, 190, 48); // garis tebal
    doc.line(20, 49, 190, 49);

    // === JUDUL SURAT ===
    doc.setFont("Times", "Bold");
    doc.setFontSize(14);
    doc.text("SURAT PERMOHONAN DATA KEPENDUDUKAN", 105, 60, {
      align: "center",
    });

    // === ISI SURAT ===
    doc.setFont("Times", "Normal");
    doc.setFontSize(12);
    doc.text("Yang bertanda tangan di bawah ini:", 20, 75);

    const fields = [
      { label: "Nama Lengkap", value: data.nama },
      { label: "NIK", value: data.nik },
      { label: "Tempat, Tanggal Lahir", value: data.tanggalLahir },
      { label: "Jenis Kelamin", value: data.jenisKelamin },
      { label: "Golongan Darah", value: data.golonganDarah },
      { label: "Agama", value: data.agama },
      { label: "Status Perkawinan", value: data.status },
      { label: "Pendidikan Terakhir", value: data.pendidikan },
      { label: "Pekerjaan", value: data.pekerjaan },
      { label: "Kewarganegaraan", value: data.kewarganegaraan },
      { label: "Alamat Lengkap", value: data.alamat },
      { label: "Kelurahan", value: data.kelurahan },
      { label: "Kecamatan", value: data.kecamatan },
      { label: "Kabupaten/Kota", value: data.kabupaten },
      { label: "Provinsi", value: data.provinsi },
      { label: "Kode Pos", value: data.kodePos },
    ];

    let y = 85;
    const labelX = 30;
    const colonX = 85;
    const valueX = 90;
    const lineHeight = 8;

    fields.forEach((item) => {
      doc.text(item.label, labelX, y);
      doc.text(":", colonX, y);
      doc.text(item.value, valueX, y);
      y += lineHeight;
    });

    // === PERMOHONAN ===
    doc.text(
      `Dengan ini mengajukan permohonan untuk ${data.jenisPermohonan.toLowerCase()}.`,
      20,
      y + 10
    );
    doc.text(
      `Demikian surat permohonan ini saya buat untuk dipergunakan sebagaimana mestinya.`,
      20,
      y + 20
    );

    // === TANDA TANGAN ===
    const today = new Date();
    const tanggal = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;
    doc.text(`Tangerang, ${tanggal}`, 140, y + 40);
    doc.text(`Pemohon,`, 140, y + 48);
    doc.line(140, y + 80, 180, y + 80); // garis tanda tangan

    // === SIMPAN PDF ===
    doc.save("Surat_Permohonan_Data_Kependudukan.pdf");
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Permohonan Data Kependudukan
      </h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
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
              placeholder="Tangerang, 01/01/2000"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Jenis Kelamin</label>
            <select
              {...register("jenisKelamin", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            >
              <option value="">-- Pilih --</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Golongan Darah</label>
            <input
              {...register("golonganDarah", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan golongan darah"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Agama</label>
            <input
              {...register("agama", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan agama"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Status Perkawinan</label>
            <input
              {...register("status", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Belum Kawin / Kawin / Cerai"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Pendidikan Terakhir</label>
            <input
              {...register("pendidikan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="SD/SMP/SMA/D3/S1/S2"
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
              placeholder="Masukkan pekerjaan"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kewarganegaraan</label>
            <input
              {...register("kewarganegaraan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="WNI / WNA"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Alamat Lengkap</label>
            <textarea
              {...register("alamat", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan alamat lengkap"
            ></textarea>
          </div>
          <div>
            <label className="block mb-1 font-medium">Kelurahan</label>
            <input
              {...register("kelurahan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan kelurahan"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kecamatan</label>
            <input
              {...register("kecamatan", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan kecamatan"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kabupaten/Kota</label>
            <input
              {...register("kabupaten", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan kabupaten/kota"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Provinsi</label>
            <input
              {...register("provinsi", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan provinsi"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Kode Pos</label>
            <input
              {...register("kodePos", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan kode pos"
            />
          </div>
          <div>
            <label className="block mb-1 font-medium">Jenis Permohonan</label>
            <select
              {...register("jenisPermohonan", {
                required: "Pilih jenis permohonan",
              })}
              className="w-full border px-3 py-2 rounded text-gray-900"
            >
              <option value="">-- Pilih Jenis Permohonan --</option>
              <option value="KTP Baru">KTP Baru</option>
              <option value="KTP Hilang/Rusak">KTP Hilang/Rusak</option>
              <option value="Pembaruan Data">Pembaruan Data</option>
            </select>
          </div>
        </div>

        {/* Tombol Submit */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700 transition-colors"
          >
            Generate Surat Resmi (PDF)
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormulirPermohonan;
