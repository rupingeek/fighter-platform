import { useState } from "react";
import { Check } from "lucide-react";

const steps = ["Personal Info", "Fight Stats", "Payment", "Review & Submit"];
const REGISTRATION_FEE = 499;

const initialData = {
  fullName: "",
  alias: "",
  dob: "",
  nationality: "",
  residence: "",
  weight: "",
  division: "",
  totalWins: "",
  totalLosses: "",
  nationalWins: "",
  bio: "",
  paymentStatus: "",
};

const initialCard = {
  cardName: "",
  cardNumber: "",
  expiry: "",
  cvv: "",
};

export default function Register() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialData);
  const [cardForm, setCardForm] = useState(initialCard);
  const [paying, setPaying] = useState(false);
  const [paid, setPaid] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) =>
    setData((prev) => ({ ...prev, [field]: e.target.value }));

  const updateCard = (field) => (e) =>
    setCardForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleCardNumber = (e) => {
    const digits = e.target.value.replace(/\D/g, "").slice(0, 16);
    const formatted = digits.replace(/(.{4})/g, "$1 ").trim();
    setCardForm((prev) => ({ ...prev, cardNumber: formatted }));
  };

  const handleExpiry = (e) => {
    let val = e.target.value.replace(/\D/g, "").slice(0, 4);
    if (val.length > 2) val = val.slice(0, 2) + "/" + val.slice(2);
    setCardForm((prev) => ({ ...prev, expiry: val }));
  };

  const cardValid =
    cardForm.cardName.trim().length > 0 &&
    cardForm.cardNumber.replace(/\s/g, "").length === 16 &&
    cardForm.expiry.length === 5 &&
    cardForm.cvv.length >= 3;

  const handlePay = () => {
    if (!cardValid || paying) return;
    setPaying(true);

    // ---- INTEGRATION POINT ----
    // Real payment processing must happen server-side. Replace this
    // simulated timeout with, e.g., opening Razorpay Checkout or calling
    // Stripe's confirmCardPayment(), then verifying the result with your
    // backend before marking the registration as paid. Never send raw
    // card details to your own server — use the gateway's hosted fields
    // (Razorpay Checkout / Stripe Elements) so card data never touches
    // your frontend state in production.
    setTimeout(() => {
      setPaying(false);
      setPaid(true);
      setData((prev) => ({
        ...prev,
        paymentStatus: `Paid ✓ ₹${REGISTRATION_FEE}`,
      }));
      setStep((s) => Math.min(s + 1, steps.length - 1));
    }, 1500);
  };

  const next = () => setStep((s) => Math.min(s + 1, steps.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const handleSubmit = () => {
    // Later: send `data` to backend / admin queue here
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">
        <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={32} />
        </div>
        <h2 className="font-display text-3xl">SUBMITTED FOR REVIEW</h2>
        <p className="text-white/60 mt-4">
          Your profile has been sent to our admin team for verification. Once
          approved, your public fighter page will go live automatically.
        </p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <h1 className="font-display text-4xl text-center mb-2">
        FIGHTER <span className="text-accent">REGISTRATION</span>
      </h1>
      <p className="text-white/50 text-center mb-10">
        Fill in your details below. Your submission will be reviewed by our
        admin team before your profile goes live.
      </p>

      {/* Step indicator */}
      <div className="flex items-center justify-center gap-4 mb-12">
        {steps.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                ${i <= step ? "bg-accent text-white" : "bg-white/10 text-white/40"}`}
            >
              {i + 1}
            </div>
            <span
              className={`text-xs uppercase font-semibold hidden md:inline ${
                i <= step ? "text-white" : "text-white/40"
              }`}
            >
              {label}
            </span>
            {i < steps.length - 1 && <div className="w-8 h-[2px] bg-white/10" />}
          </div>
        ))}
      </div>

      <div className="bg-ink-light border border-white/10 p-8">
        {step === 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field
              label="Full Name"
              value={data.fullName}
              onChange={update("fullName")}
              placeholder="e.g. Rohit Sharma"
            />
            <Field
              label="Alias / Ring Name"
              value={data.alias}
              onChange={update("alias")}
              placeholder="e.g. The Punjab Tiger"
            />
            <Field
              label="Date of Birth"
              type="date"
              value={data.dob}
              onChange={update("dob")}
            />
            <Field
              label="Nationality"
              value={data.nationality}
              onChange={update("nationality")}
              placeholder="e.g. India"
            />
            <Field
              label="Residence"
              value={data.residence}
              onChange={update("residence")}
              placeholder="e.g. Amritsar, Punjab"
              className="md:col-span-2"
            />
          </div>
        )}

        {step === 1 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Field
              label="Weight (kg)"
              type="number"
              value={data.weight}
              onChange={update("weight")}
              placeholder="e.g. 74"
            />
            <Field
              label="Division"
              value={data.division}
              onChange={update("division")}
              placeholder="e.g. Lightweight, Welterweight"
            />
            <Field
              label="Total Wins"
              type="number"
              value={data.totalWins}
              onChange={update("totalWins")}
              placeholder="e.g. 12"
            />
            <Field
              label="Total Losses"
              type="number"
              value={data.totalLosses}
              onChange={update("totalLosses")}
              placeholder="e.g. 3"
            />
            <Field
              label="National-Level Wins"
              type="number"
              value={data.nationalWins}
              onChange={update("nationalWins")}
              placeholder="e.g. 5"
            />
            <div className="md:col-span-2">
              <label className="text-xs uppercase font-semibold text-white/60">Short Bio</label>
              <textarea
                rows={4}
                value={data.bio}
                onChange={update("bio")}
                placeholder="Tell us about your fighting journey, achievements, and style..."
                className="w-full mt-2 bg-ink border border-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:border-accent outline-none"
              />
            </div>
          </div>
        )}

        {step === 2 && (
          <div>
            {!paid ? (
              <>
                <div className="bg-ink border border-white/10 p-5 mb-6 flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <p className="text-xs uppercase text-white/50">Registration Fee</p>
                    <p className="font-display text-3xl text-white">₹{REGISTRATION_FEE}</p>
                  </div>
                  <span className="text-xs text-white/40 max-w-[200px] text-right">
                    Includes admin verification &amp; public profile listing
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <Field
                    label="Name on Card"
                    value={cardForm.cardName}
                    onChange={updateCard("cardName")}
                    placeholder="e.g. Rohit Sharma"
                    className="md:col-span-2"
                  />
                  <Field
                    label="Card Number"
                    value={cardForm.cardNumber}
                    onChange={handleCardNumber}
                    placeholder="1234 5678 9012 3456"
                    className="md:col-span-2"
                  />
                  <Field
                    label="Expiry (MM/YY)"
                    value={cardForm.expiry}
                    onChange={handleExpiry}
                    placeholder="08/28"
                  />
                  <Field
                    label="CVV"
                    type="password"
                    value={cardForm.cvv}
                    onChange={updateCard("cvv")}
                    placeholder="123"
                  />
                </div>

                <button
                  onClick={handlePay}
                  disabled={!cardValid || paying}
                  className="w-full mt-8 bg-accent hover:bg-accent-dark transition text-white font-bold uppercase py-4 disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  {paying ? "Processing Payment..." : `Pay ₹${REGISTRATION_FEE} & Continue`}
                </button>
                <p className="text-[11px] text-white/30 text-center mt-3">
                  Payments are simulated in this preview — no real charge is made.
                </p>
              </>
            ) : (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={28} />
                </div>
                <p className="font-display text-xl">PAYMENT SUCCESSFUL</p>
                <p className="text-white/50 text-sm mt-2">
                  ₹{REGISTRATION_FEE} received. Continue to review your submission.
                </p>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3 text-sm">
            {Object.entries(data).map(([key, val]) => (
              <div key={key} className="flex justify-between border-b border-white/10 pb-2">
                <span className="uppercase text-white/50 text-xs">{key}</span>
                <span className={`text-white ${key === "paymentStatus" ? "text-accent font-semibold" : ""}`}>
                  {val || "—"}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Nav buttons */}
        <div className="flex justify-between mt-10">
          <button
            onClick={back}
            disabled={step === 0}
            className="px-6 py-3 text-sm font-bold uppercase border border-white/20 disabled:opacity-30"
          >
            Back
          </button>
          {step === 2 ? (
            paid && (
              <button
                onClick={next}
                className="px-6 py-3 text-sm font-bold uppercase bg-accent hover:bg-accent-dark"
              >
                Continue to Review
              </button>
            )
          ) : step < steps.length - 1 ? (
            <button
              onClick={next}
              className="px-6 py-3 text-sm font-bold uppercase bg-accent hover:bg-accent-dark"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="px-6 py-3 text-sm font-bold uppercase bg-accent hover:bg-accent-dark"
            >
              Submit for Review
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Field({ label, value, onChange, type = "text", placeholder = "", className = "" }) {
  return (
    <div className={className}>
      <label className="text-xs uppercase font-semibold text-white/60">{label}</label>
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full mt-2 bg-ink border border-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:border-accent outline-none"
      />
    </div>
  );
}
