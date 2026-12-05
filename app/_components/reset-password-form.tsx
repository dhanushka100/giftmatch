"use client";

import { useState, type FormEvent } from "react";

export function ResetPasswordForm({ recoveryUserId }: { recoveryUserId: string }) {
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  async function updatePassword(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setErrorMessage("");

    if (password !== confirmation) {
      setErrorMessage("The two passwords must match.");
      return;
    }

    setSaving(true);
    try {
      const { supabase } = await import("@/lib/supabase");
      const { data: { session }, error: sessionError } = await supabase.auth.getSession();
      if (sessionError || session?.user.id !== recoveryUserId) {
        setErrorMessage("Your reset link has expired. Request another link from Giftly.");
        return;
      }

      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setErrorMessage(error.message);
        return;
      }

      setPassword("");
      setConfirmation("");
      setSaved(true);
    } catch {
      setErrorMessage("We couldn’t save your password. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#0d0a14] px-5 py-14 text-white">
      <div className="mx-auto max-w-md rounded-3xl border border-purple-900 bg-[#15101d] p-7">
        <h1 className="text-3xl font-black">Set a new password</h1>
        {saved ? (
          <div className="mt-5">
            <p role="status">Your password has been updated.</p>
            <a className="mt-4 inline-block text-pink-300 underline" href="/">
              Continue to Giftly
            </a>
          </div>
        ) : (
          <form className="mt-5 space-y-4" onSubmit={updatePassword}>
            <label className="block">
              New password
              <input
                className="mt-1 block w-full rounded-xl border border-purple-800 bg-[#0f0b17] p-3"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </label>
            <label className="block">
              Confirm password
              <input
                className="mt-1 block w-full rounded-xl border border-purple-800 bg-[#0f0b17] p-3"
                type="password"
                autoComplete="new-password"
                minLength={6}
                required
                value={confirmation}
                onChange={(event) => setConfirmation(event.target.value)}
              />
            </label>
            {errorMessage && <p role="alert" className="text-pink-300">{errorMessage}</p>}
            <button type="submit" disabled={saving} className="rounded-xl bg-pink-700 px-5 py-3 font-bold disabled:opacity-60">
              {saving ? "Saving…" : "Save new password"}
            </button>
          </form>
        )}
      </div>
    </main>
  );
}
