"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { jsPDF } from "jspdf";

type FormData = {
  nama: string;
  nik: string;
  tanggalLahir: string;
  jenisKelamin: string;
  agama: string;
  nomorTelepon: string;
  jenisPermohonan: string;
  pekerjaan: string;
  alamat: string;
};

const FormulirPermohonan: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const doc = new jsPDF();

    // 📝 Kop Surat
    doc.setFontSize(16);
    doc.setFont("Times", "Bold");
    doc.text("PEMERINTAH KOTA TANGERANG", 105, 20, { align: "center" });
    doc.text("KECAMATAN CIPONDOH", 105, 28, { align: "center" });
    doc.text("KELURAHAN PORIS PLAWAD INDAH", 105, 36, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("Times", "Normal");
    doc.text(
      "Jl. H. Ridan, RT.003/RW.001, Poris Plawad Indah, Kec. Cipondoh, Kota Tangerang, Banten 15141",
      105,
      44,
      { align: "center" }
    );
    doc.line(20, 48, 190, 48);
    doc.line(20, 49, 190, 49);

    // 📝 Judul Surat
    doc.setFontSize(14);
    doc.setFont("Times", "Bold");
    doc.text("SURAT PERMOHONAN DATA KEPENDUDUKAN", 105, 60, {
      align: "center",
    });

    // 📝 Isi Surat
    doc.setFontSize(12);
    doc.setFont("Times", "Normal");
    doc.text(`Yang bertanda tangan di bawah ini:`, 20, 75);

    let y = 85;
    const lineHeight = 8;

    const fields = [
      { label: "Nama Lengkap", value: data.nama || "-" },
      { label: "NIK", value: data.nik || "-" },
      { label: "Tempat, Tanggal Lahir", value: data.tanggalLahir || "-" },
      { label: "Jenis Kelamin", value: data.jenisKelamin || "-" },
      { label: "Agama", value: data.agama || "-" },
      { label: "Pekerjaan", value: data.pekerjaan || "-" },
      { label: "Alamat", value: data.alamat || "-" },
      { label: "Nomor Telepon", value: data.nomorTelepon || "-" },
    ];

    const labelX = 30;
    const colonX = 90;
    const valueX = 95;

    fields.forEach((field) => {
      doc.text(field.label, labelX, y);
      doc.text(":", colonX, y);
      doc.text(field.value, valueX, y);
      y += lineHeight;
    });

    // 📝 Permohonan
    doc.text(
      `Dengan ini mengajukan permohonan untuk ${data.jenisPermohonan?.toLowerCase() || "-"}.`,
      20,
      y + 10
    );
    doc.text(
      `Demikian surat permohonan ini saya buat untuk dipergunakan sebagaimana mestinya.`,
      20,
      y + 20
    );

    // 📝 Tanda Tangan & Tanggal
    const today = new Date();
    const tanggal = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;
    doc.text(`Tangerang, ${tanggal}`, 140, y + 40);
    doc.text(`Pemohon,`, 140, y + 50);
    doc.line(140, y + 90, 180, y + 90); // Garis tanda tangan

    // 💾 Simpan PDF
    doc.save("Surat_Permohonan_Data_Kependudukan.pdf");
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-center">
        Formulir Permohonan Data Kependudukan
      </h1>
      <p className="text-center mb-5">Data Kepala Keluarga</p>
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
              <option value="">-- Pilih Jenis Kelamin --</option>
              <option value="Laki-laki">Laki-laki</option>
              <option value="Perempuan">Perempuan</option>
            </select>
          </div>
          <div>
            <label className="block mb-1 font-medium">Agama</label>
            <input
              {...register("agama", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan agama"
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
            <label className="block mb-1 font-medium">Alamat Lengkap</label>
            <textarea
              {...register("alamat", { required: true })}
              className="w-full border px-3 py-2 rounded text-gray-900"
              placeholder="Masukkan alamat lengkap"
            ></textarea>
          </div>
          <div>
            <label className="block mb-1 font-medium">Nomor Telepon</label>
            <input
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
              <option value="Pembuatan KK Baru">Pembuatan KK Baru</option>
              <option value="Perubahan Data">Perubahan Data</option>
              <option value="Penggantian KK Hilang/Rusak">
                Penggantian KK Hilang/Rusak
              </option>
              <option value="Pemisahan KK">Pemisahan KK</option>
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
