import type { Metadata } from "next";
import { PasswordRecovery } from "./password-recovery";

export const metadata: Metadata = {
  title: "Reset your password | Giftly",
  robots: { index: false, follow: false },
};

export default function ResetPasswordPage() {
  return <PasswordRecovery />;
}
