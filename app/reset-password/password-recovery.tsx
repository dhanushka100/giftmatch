"use client";

import { useEffect, useState } from "react";
import { ResetPasswordForm } from "../_components/reset-password-form";

export function PasswordRecovery() {
  const [recoveryUserId, setRecoveryUserId] = useState<string | null>(null);
  const [checking, setChecking] = useState(true);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;
    const fragment = new URLSearchParams(window.location.hash.slice(1));
    const recoveryToken = fragment.get("type") === "recovery"
      ? fragment.get("access_token")
      : null;

    async function listenForRecovery() {
      try {
        const { supabase } = await import("@/lib/supabase");
        if (!active) return;
        const { data: { subscription } } = supabase.auth.onAuthStateChange(
          (event, session) => {
            if (event === "PASSWORD_RECOVERY" && session) {
              setRecoveryUserId(session.user.id);
            }
          }
        );
        unsubscribe = () => subscription.unsubscribe();

        const { data: { session } } = await supabase.auth.getSession();
        if (active && recoveryToken && session?.access_token === recoveryToken) {
          setRecoveryUserId(session.user.id);
        }
      } finally {
        if (active) setChecking(false);
      }
    }

    void listenForRecovery().catch(() => {
      if (active) setRecoveryUserId(null);
    });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  if (recoveryUserId) {
    return <ResetPasswordForm recoveryUserId={recoveryUserId} />;
  }

  return (
    <main className="min-h-screen bg-[#0d0a14] px-5 py-14 text-white">
      <div className="mx-auto max-w-md rounded-3xl border border-purple-900 bg-[#15101d] p-7">
        <h1 className="text-3xl font-black">Reset your password</h1>
        {checking ? (
          <p role="status" className="mt-4">Checking your reset link…</p>
        ) : (
          <>
            <p className="mt-4">Open the link in your password reset email. If the link has expired, request a new one from Giftly.</p>
            <a className="mt-4 inline-block text-pink-300 underline" href="/">
              Go to Giftly
            </a>
          </>
        )}
      </div>
    </main>
  );
}
