"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useState } from "react";

export default function PermohonanAkta() {
  const { register, handleSubmit, formState: { errors } } = useForm();
  const [submittedData, setSubmittedData] = useState(null);
  const router = useRouter();

  const onSubmit = (data: any) => {
    setSubmittedData(data);
    console.log(data);
    router.push("/pages/input");
  };

  return (
    <div className="min-h-screen bg-gray-800 flex items-center justify-center p-6">
      <div className="bg-gray-700 p-8 rounded-lg shadow-lg max-w-4xl w-full">
        {/* Header */}
        <h2 className="text-center text-2xl font-bold text-white">Pengaduan</h2>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="grid grid-cols-2 gap-6">
            {/* Kiri */}
            <div>
              <label className="block text-sm font-medium text-white mt-4">Nama Lengkap *</label>
              <input type="text" {...register("namaLengkap", { required: "Nama Lengkap wajib diisi" })}
                className="mt-1 p-2 w-full border rounded-md text-black" />
              {errors.namaLengkap && typeof errors.namaLengkap.message === 'string' && (
                <p className="text-red-500 text-sm">{errors.namaLengkap.message}</p>)}

              <label className="block text-sm font-medium text-white mt-4">NIK *</label>
              <input type="text" {...register("namaLengkap", { required: "NIK wajib diisi" })}
                className="mt-1 p-2 w-full border rounded-md text-black" />
              {errors.nik && typeof errors.nik.message === 'string' && (
                <p className="text-red-500 text-sm">{errors.nik.message}</p>)}

              <label className="block text-sm font-medium text-white mt-4">Pengaduan *</label>
              <select {...register("jenisKelamin", { required: "Pilih Jenis Pengaduan" })}
                className="mt-1 p-2 w-full border rounded-md text-black">
                <option value="">Pilih ...</option>
                <option value="Laki-Laki">Kependudukan</option>
                <option value="Perempuan">Pencatatan Sipil</option>
                <option value="Perempuan">Gratifikasi</option>
              </select>
              {errors.jenisKelamin && typeof errors.jenisKelamin.message === 'string' && (
                <p className="text-red-500 text-sm">{errors.jenisKelamin.message}</p>)}

              <label className="block text-sm font-medium text-white mt-4">Email *</label>
              <input type="text" {...register("tempatDilahirkan", { required: "Email wajib diisi" })}
                className="mt-1 p-2 w-full border rounded-md text-black" />
              {errors.tempatDilahirkan && typeof errors.tempatDilahirkan.message === 'string' && (
                <p className="text-red-500 text-sm">{errors.tempatDilahirkan.message}</p>)}

              <label className="block text-sm font-medium text-white mt-4">Nomor Telepon *</label>
              <input type="text" {...register("tanggalLahir", { required: "Nomor Telepon wajib diisi" })}
                className="mt-1 p-2 w-full border rounded-md text-black" />
              {errors.tanggalLahir && typeof errors.tanggalLahir.message === 'string' && (
                <p className="text-red-500 text-sm">{errors.tanggalLahir.message}</p>)}

              <label className="block text-sm font-medium text-white mt-4">Catatan *</label>
              <input type="text" {...register("jam", { required: "Catatan wajib diisi" })}
                className="mt-1 p-2 w-full border rounded-md text-black" />
              {errors.jam && typeof errors.jam.message === 'string' && (
                <p className="text-red-500 text-sm">{errors.jam.message}</p>)}

              <label className="block text-sm font-medium text-white mt-4">Link Pengaduan Video *</label>
              <input type="text" {...register("jam", { required: "Catatan wajib diisi" })}
                className="mt-1 p-2 w-full border rounded-md text-black" />
              {errors.jam && typeof errors.jam.message === 'string' && (
                <p className="text-red-500 text-sm">{errors.jam.message}</p>)}
            </div>
          </div>

          {/* Tombol Navigasi */}
          <div className="flex justify-between mt-6">
            <button type="submit" className="bg-blue-500 text-white py-2 px-6 rounded hover:bg-blue-600">
              Submit
            </button>
          </div>
          <section className="container mx-auto py-12 text-left">
        <div className="rounded-lg text-white">
          <h4 className="text-2xl font-semibold mb-3">______________________________________________________________</h4>
          <h4 className="text-2xl font-semibold mb-3">Tata Cara Pengaduan</h4>
          <h2 className="text-2x1 font-semibold mt-6">1. Daftar layanan pengaduan, SESUAIKAN dengan permasalahan yang dihadapi</h2>
          <p>- Kependudukan</p>
          <p>  1. Kartu Identitas Anak (KIA)</p>
          <p>  2. KTP-el</p>
          <p>  3. Pindah (SKPWNI)</p>
          <p>  4. Datang (SKDWNI)</p>
          <p>  5. Kartu Keluarga (KK)</p>
          <p>  6. Perubahan data</p>

          <h2 className="text-2x1 mt-6">- Pencatatan Sipil</h2>
          <p>1. Akta kelahiran</p>
          <p>2. Akta kematian</p>
          <p>3. Akta perkawinan</p>
          <p>4. Akta pengesahan anak</p>
          <p>5. Akta pengangkatan anak</p>

          <h2 className="text-2x1 mt-6">Gratifikasi</h2>
          <p>Permasalahan lain-lain</p>

          <h2 className="text-2x1 font-semibold mt-6">2. UNTUK JENIS LAYANAN GRATIFIKASI WAJIB MELAMPIRKAN LINK VIDEO GOOGLE DRIVE</h2>

          <h2 className="text-2x1 font-semibold">3. Pengaduan akan ditangani selama 1x24 jam</h2>
        </div>
      </section>
        </form>
      </div>
    </div>
  );
}
