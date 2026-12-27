import { reserveMailto } from "@/lib/contact";

type Props = {
  label?: string;
  small?: boolean;
};

/**
 * DEMAND TEST ONLY: this is an email link, not a payment button.
 * To add a real checkout later, replace href={reserveMailto()} with your
 * checkout URL. See src/lib/contact.ts for the full checklist.
 */
export function ReserveButton({ label = "Reserve 500 pages", small = false }: Props) {
  return (
    <a className={small ? "btn btn-small" : "btn"} href={reserveMailto()}>
      {label}
    </a>
  );
}
