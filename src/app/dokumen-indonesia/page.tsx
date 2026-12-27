import type { Metadata } from "next";
import { UseCasePage } from "@/components/UseCasePage";

export const metadata: Metadata = {
  title: "Dokumen Indonesia hasil pindai ke Markdown",
  description:
    "Ubah laporan, buku, manual, dan arsip Indonesia hasil pindai menjadi Markdown yang bersih untuk Obsidian dan AI.",
};

export default function DokumenIndonesiaPage() {
  return (
    <UseCasePage
      lang="id"
      kicker="Untuk pengguna di Indonesia"
      title="Dokumen Indonesia hasil pindai menjadi Markdown yang bersih"
      lead="Laporan lama, buku, manual, dan arsip keluarga hasil pindai. Jadikan teks yang bisa dicari, disalin, dan dipakai lagi."
    >
      <h2>Masalah yang sama, di mana saja</h2>
      <p>
        Banyak dokumen penting di Indonesia hanya ada sebagai hasil pindai:
        laporan kegiatan, buku pinjaman perpustakaan, manual peralatan, dan
        arsip keluarga. File seperti ini sulit dicari. Teksnya tidak bisa
        disalin. Converter gratis sering mengacak judul, menggabungkan kolom,
        dan memecah tabel.
      </p>
      <p>
        Scanleaf membaca halaman pindai dan mengembalikan Markdown yang bersih.
        Judul bab menjadi heading. Daftar tetap urut. Tabel kembali menjadi
        tabel sungguhan. Bahasa Indonesia dikenali dengan baik, termasuk istilah
        daerah dan singkatan yang sering muncul di dokumen resmi.
      </p>

      <h2>Untuk Obsidian dan alat AI</h2>
      <p>
        Simpan file .md di vault Obsidian Anda, lalu cari satu paragraf dari
        laporan lima tahun lalu dalam hitungan detik. Salin bagian penting ke
        catatan atau tempel ke percakapan AI untuk meminta ringkasan. Tidak ada
        pengaturan yang rumit. Anda cukup mengirim halaman dan menerima file
        jadi. Tidak perlu belajar menu baru atau membersihkan hasilnya dengan
        tangan. Alat ini dirancang untuk orang yang hanya ingin file selesai,
        tanpa mengatur apa pun.
      </p>

      <h2>Mulai dari dokumen terpenting</h2>
      <p>
        Pilih satu dokumen yang selama ini ingin Anda baca ulang. Pesan 500
        halaman sekarang, dan kirim dokumen itu saat alatnya dibuka. Uji gratis
        juga segera hadir, tiga halaman per hari. Harga satu paket hanya $9
        untuk 500 halaman, dan kreditnya tidak pernah kedaluwarsa. Jika hasilnya
        belum rapi, beri tahu kami. Masukan Anda membantu kami menentukan fitur
        berikutnya.
      </p>
    </UseCasePage>
  );
}
