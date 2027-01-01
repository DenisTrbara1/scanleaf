import { NotifyForm } from "./NotifyForm";
import { ReserveButton } from "./ReserveButton";

export type CtaCopy = {
  price: string;
  reserve: string;
  free: string;
  formButton: string;
  payNote: string;
  formNote: string;
  formLabel: string;
  placeholder: string;
};

export const enCta: CtaCopy = {
  price:
    "Founding offer: $6 for the first 500 pages when you reserve before launch. Normal price: $9. Credits never expire.",
  reserve: "Reserve 500 pages",
  free: "Free test coming soon: 3 pages a day.",
  formButton: "Tell me when it opens",
  payNote: "No payment now. We email you when the tool opens.",
  formNote: "No spam. One email on the day the free test opens.",
  formLabel: "Email address",
  placeholder: "you@example.com",
};

export const idCta: CtaCopy = {
  price:
    "Penawaran perdana: $6 untuk 500 halaman pertama jika Anda memesan sebelum peluncuran. Harga normal: $9. Kredit tidak pernah kedaluwarsa.",
  reserve: "Pesan 500 halaman",
  free: "Uji gratis segera hadir: 3 halaman per hari.",
  formButton: "Beri tahu saya saat dibuka",
  payNote: "Belum ada pembayaran sekarang. Kami kirim email saat alatnya siap.",
  formNote: "Tanpa spam. Satu email saat uji gratis dibuka.",
  formLabel: "Alamat email",
  placeholder: "nama@contoh.com",
};

export function PricePanel({ t }: { t: CtaCopy }) {
  return (
    <section className="section" id="pricing">
      <div className="wrap">
        <div className="price-panel">
          <div>
            <p className="price-line">{t.price}</p>
            <p className="fine">{t.payNote}</p>
          </div>
          <ReserveButton label={t.reserve} />
        </div>
      </div>
    </section>
  );
}

export function FreeTestPanel({ t }: { t: CtaCopy }) {
  return (
    <section className="section section-tight" id="free-test">
      <div className="wrap">
        <div className="free-panel">
          <div>
            <p className="free-line">{t.free}</p>
            <p className="fine">{t.formNote}</p>
          </div>
          <NotifyForm
            buttonLabel={t.formButton}
            placeholder={t.placeholder}
            inputLabel={t.formLabel}
          />
        </div>
      </div>
    </section>
  );
}
