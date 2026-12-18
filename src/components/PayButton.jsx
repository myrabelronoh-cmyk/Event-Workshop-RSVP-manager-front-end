import { useEffect, useRef, useState } from "react";
import { useAuth } from "../context/useAuth.js";

const API = import.meta.env.VITE_API_URL;

export default function PayButton({ eventId }) {
  const { user } = useAuth();
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);

  // Stop polling if the component is removed from the page
  useEffect(() => () => clearInterval(timer.current), []);

  async function handlePay() {
    if (!phone.trim()) return setMessage("Enter your M-Pesa number.");
    setBusy(true);
    setMessage("Check your phone and enter your M-Pesa PIN...");

    try {
      const token = await user.getIdToken();
      const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

      const res = await fetch(`${API}/payments/rsvp`, {
        method: "POST",
        headers,
        body: JSON.stringify({ event_id: eventId, phone }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.detail || "Could not start the payment.");
      }
      const { checkout_id } = await res.json();

      // Check every 5 seconds, give up after about 2 minutes
      let tries = 0;
      timer.current = setInterval(async () => {
        tries += 1;
        try {
          const r = await fetch(`${API}/payments/${checkout_id}`, { headers });
          const { status } = await r.json();
          if (status === "paid") {
            clearInterval(timer.current);
            setMessage("Paid! You're registered.");
            setBusy(false);
          } else if (status === "failed") {
            clearInterval(timer.current);
            setMessage("Payment failed or was cancelled.");
            setBusy(false);
          }
        } catch {
          /* ignore a failed check and try again */
        }
        if (tries >= 24) {
          clearInterval(timer.current);
          setMessage("No confirmation yet. If money left your account, contact the organizer.");
          setBusy(false);
        }
      }, 5000);
    } catch (error) {
      setMessage(error.message);
      setBusy(false);
    }
  }

  return (
    <div className="flex flex-col gap-2">
      <input
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="07XXXXXXXX"
        inputMode="tel"
        className="rounded-full border border-slate-300 px-4 py-2 text-sm"
      />
      <button
        type="button"
        onClick={handlePay}
        disabled={busy}
        className="rounded-full bg-violet-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-violet-800 disabled:opacity-60"
      >
        {busy ? "Waiting..." : "Pay and RSVP"}
      </button>
      {message && <p className="text-xs text-slate-600">{message}</p>}
    </div>
  );
}
