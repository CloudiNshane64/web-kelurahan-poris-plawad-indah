"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { jsPDF } from "jspdf";

type FormData = {
  namaSuami: string;
  nikSuami: string;
  ttlSuami: string;
  agamaSuami: string;
  pekerjaanSuami: string;
  alamatSuami: string;

  namaIstri: string;
  nikIstri: string;
  ttlIstri: string;
  agamaIstri: string;
  pekerjaanIstri: string;
  alamatIstri: string;

  tanggalPernikahan: string;
  tempatPernikahan: string;
  nomorTelepon: string;
};

const FormulirPermohonanAktaPernikahan: React.FC = () => {
  const { register, handleSubmit, reset } = useForm<FormData>();

  const onSubmit = (data: FormData) => {
    const doc = new jsPDF();

    // ========================
    // Kop Surat
    // ========================
    doc.setFontSize(16);
    doc.setFont("Times", "Bold");
    doc.text("PEMERINTAH KOTA TANGERANG", 105, 20, { align: "center" });
    doc.text("KECAMATAN CIPONDOH", 105, 28, { align: "center" });
    doc.text("KELURAHAN PORIS PLAWAD INDAH", 105, 36, { align: "center" });
    doc.setFontSize(10);
    doc.setFont("Times", "Normal");
    doc.text(
      "Jl. H. Ridan, RT.003/RW.001, Poris Plawad Indah, Cipondoh, Tangerang, Banten 15141",
      105,
      44,
      { align: "center" }
    );
    doc.line(20, 48, 190, 48);
    doc.line(20, 49, 190, 49);

    // ========================
    // Judul Surat
    // ========================
    doc.setFontSize(14);
    doc.setFont("Times", "Bold");
    doc.text("SURAT PERMOHONAN AKTA PERNIKAHAN", 105, 60, { align: "center" });

    doc.setFontSize(12);
    doc.setFont("Times", "Normal");
    doc.text("Yang bertanda tangan di bawah ini:", 20, 75);

    // ========================
    // Data Suami
    // ========================
    let y = 85;
    const lineHeight = 8;
    const contentSuami = [
      ["Nama Suami", data.namaSuami],
      ["NIK Suami", data.nikSuami],
      ["Tempat, Tgl Lahir", data.ttlSuami],
      ["Agama", data.agamaSuami],
      ["Pekerjaan", data.pekerjaanSuami],
      ["Alamat", data.alamatSuami],
    ];
    contentSuami.forEach(([label, value]) => {
      doc.text(label, 30, y);
      doc.text(":", 90, y);
      doc.text(value, 95, y);
      y += lineHeight;
    });

    // ========================
    // Data Istri
    // ========================
    y += 15;
    const contentIstri = [
      ["Nama Istri", data.namaIstri],
      ["NIK Istri", data.nikIstri],
      ["Tempat, Tgl Lahir", data.ttlIstri],
      ["Agama", data.agamaIstri],
      ["Pekerjaan", data.pekerjaanIstri],
      ["Alamat", data.alamatIstri],
    ];
    contentIstri.forEach(([label, value]) => {
      doc.text(label, 30, y);
      doc.text(":", 90, y);
      doc.text(value, 95, y);
      y += lineHeight;
    });

    // ========================
    // Detail Pernikahan
    // ========================
    doc.text(
      "Dengan ini mengajukan permohonan untuk pembuatan Akta Pernikahan, yang telah dilaksanakan pada:",
      20,
      y + 10
    );
    doc.text("Tanggal Pernikahan", 30, y + 20);
    doc.text(":", 90, y + 20);
    doc.text(data.tanggalPernikahan, 95, y + 20);

    doc.text("Tempat Pernikahan", 30, y + 28);
    doc.text(":", 90, y + 28);
    doc.text(data.tempatPernikahan, 95, y + 28);

    doc.text(
      "Demikian surat permohonan ini saya buat untuk dipergunakan sebagaimana mestinya.",
      20,
      y + 40
    );

    // ========================
    // Tanggal & Tanda Tangan
    // ========================
    const today = new Date();
    const tanggal = `${today.getDate()}/${today.getMonth() + 1}/${today.getFullYear()}`;
    doc.text(`Tangerang, ${tanggal}`, 140, y + 60);
    doc.text("Pemohon,", 140, y + 68);
    doc.line(140, y + 100, 180, y + 100); // Garis tanda tangan

    // ========================
    // Simpan PDF
    // ========================
    doc.save("Surat_Permohonan_Akta_Pernikahan.pdf");
    reset();
  };

  return (
    <div className="max-w-5xl mx-auto mt-10 p-6 border rounded-lg shadow">
      <h1 className="text-2xl font-bold mb-6 text-center text-white">
        Formulir Permohonan Akta Pernikahan
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="grid grid-cols-1 md:grid-cols-2 gap-6 text-black"
      >
        {/* ================= Data Suami ================= */}
        <div className="space-y-4">

          {[
            ["Nama Suami", "namaSuami"],
            ["NIK Suami", "nikSuami"],
            ["Tempat, Tgl Lahir", "ttlSuami"],
            ["Agama", "agamaSuami"],
            ["Pekerjaan", "pekerjaanSuami"],
            ["Alamat Lengkap", "alamatSuami"],
          ].map(([label, name]) => (
            <div key={name}>
              <label className="block mb-1 font-medium text-white">{label}</label>
              {name === "alamatSuami" ? (
                <textarea
                  {...register(name as keyof FormData, { required: true })}
                  placeholder={label as string}
                  className="w-full border px-3 py-2 rounded text-black"
                />
              ) : (
                <input
                  {...register(name as keyof FormData, { required: true })}
                  placeholder={label as string}
                  className="w-full border px-3 py-2 rounded text-black"
                />
              )}
            </div>
          ))}
        </div>

        {/* ================= Data Istri ================= */}
        <div className="space-y-4">

          {[
            ["Nama Istri", "namaIstri"],
            ["NIK Istri", "nikIstri"],
            ["Tempat, Tgl Lahir", "ttlIstri"],
            ["Agama", "agamaIstri"],
            ["Pekerjaan", "pekerjaanIstri"],
            ["Alamat Lengkap", "alamatIstri"],
          ].map(([label, name]) => (
            <div key={name}>
              <label className="block mb-1 font-medium text-white">{label}</label>
              {name === "alamatIstri" ? (
                <textarea
                  {...register(name as keyof FormData, { required: true })}
                  placeholder={label as string}
                  className="w-full border px-3 py-2 rounded text-black"
                />
              ) : (
                <input
                  {...register(name as keyof FormData, { required: true })}
                  placeholder={label as string}
                  className="w-full border px-3 py-2 rounded text-black"
                />
              )}
            </div>
          ))}
        </div>

        {/* ================= Detail Pernikahan ================= */}
        <div className="md:col-span-2 space-y-4">

          {[
            ["Tanggal Pernikahan", "tanggalPernikahan"],
            ["Tempat Pernikahan", "tempatPernikahan"],
            ["Nomor Telepon Pemohon", "nomorTelepon"],
          ].map(([label, name]) => (
            <div key={name}>
              <label className="block mb-1 font-medium text-white">{label}</label>
              <input
                {...register(name as keyof FormData, { required: true })}
                placeholder={label as string}
                className="w-full border px-3 py-2 rounded text-black"
              />
            </div>
          ))}
        </div>

        {/* ================= Tombol Submit ================= */}
        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-3 px-6 rounded hover:bg-blue-700 transition-colors"
          >
            Generate Surat Akta Pernikahan (PDF)
          </button>
        </div>
      </form>
    </div>
  );
};

export default FormulirPermohonanAktaPernikahan;
