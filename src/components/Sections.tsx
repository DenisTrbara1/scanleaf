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
  price: "$9 for 500 pages. Credits never expire.",
  reserve: "Reserve 500 pages",
  free: "Free test coming soon: 3 pages a day.",
  formButton: "Tell me when it opens",
  payNote: "No payment now. We email you when the tool opens.",
  formNote: "No spam. One email on the day the free test opens.",
  formLabel: "Email address",
  placeholder: "you@example.com",
};

export const idCta: CtaCopy = {
  price: "$9 untuk 500 halaman. Kredit tidak pernah kedaluwarsa.",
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
