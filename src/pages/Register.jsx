import { useState } from "react";
import {
  Check,
  Plus,
  Trash2,
  Upload,
  Play,
  ShieldCheck,
  CreditCard,
  ArrowRight,
} from "lucide-react";

const steps = [
  "Personal Info",
  "Fight Stats",
  "Fight Records",
  "Review & Submit",
  "Payment",
];

const REGISTRATION_FEE = 499;

const TITLE_OPTIONS = [
  "1st Prize",
  "2nd Prize",
  "3rd Prize",
  "Participant",
];

const initialData = {
  fullName: "",
  alias: "",
  dob: "",
  nationality: "",
  state: "",
  city: "",
  pincode: "",
  residence: "",
  weight: "",
  division: "",
  totalWins: "",
  totalLosses: "",
  nationalWins: "",
  bio: "",
};

const blankRecord = () => ({
  id: crypto.randomUUID(),
  competition: "",
  title: TITLE_OPTIONS[0],
  monthYear: "",
  proofType: "file",
  proofFile: null,
  proofLink: "",
});

export default function Register() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialData);
  const [records, setRecords] = useState([blankRecord()]);
  const [paymentProcessing, setPaymentProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const update = (field) => (e) =>
    setData((prev) => ({
      ...prev,
      [field]: e.target.value,
    }));

  // -----------------------------
  // FIGHT RECORD HELPERS
  // -----------------------------

  const addRecord = () => {
    setRecords((prev) => [...prev, blankRecord()]);
  };

  const removeRecord = (id) => {
    setRecords((prev) =>
      prev.length > 1
        ? prev.filter((record) => record.id !== id)
        : prev
    );
  };

  const updateRecord = (id, field, value) => {
    setRecords((prev) =>
      prev.map((record) =>
        record.id === id
          ? {
              ...record,
              [field]: value,
            }
          : record
      )
    );
  };

  const setProofType = (id, type) => {
    setRecords((prev) =>
      prev.map((record) =>
        record.id === id
          ? {
              ...record,
              proofType: type,
              proofFile: null,
              proofLink: "",
            }
          : record
      )
    );
  };

  const handleRecordFile = (id, e) => {
    const file = e.target.files?.[0] ?? null;

    updateRecord(id, "proofFile", file);
  };

  // -----------------------------
  // NAVIGATION
  // -----------------------------

  const next = () => {
    setStep((current) =>
      Math.min(current + 1, steps.length - 1)
    );
  };

  const back = () => {
    setStep((current) => Math.max(current - 1, 0));
  };

  // -----------------------------
  // REVIEW → PAYMENT
  // -----------------------------

  const proceedToPayment = () => {
    /*
      Later we can create the Razorpay order here
      through your backend.

      Example flow:

      1. Send fighter registration data to backend
      2. Backend creates Razorpay order
      3. Backend returns order_id
      4. Open Razorpay Checkout
      5. Verify payment on backend
      6. Only then mark registration as submitted
    */

    setStep(4);
  };

  // -----------------------------
  // RAZORPAY PAYMENT
  // -----------------------------

  const handleRazorpayPayment = () => {
    if (paymentProcessing) return;

    setPaymentProcessing(true);

    /*
      RAZORPAY INTEGRATION POINT

      We will replace this simulation with:

      const options = {
        key: "YOUR_RAZORPAY_KEY",
        amount: REGISTRATION_FEE * 100,
        currency: "INR",
        name: "BFC Fight",
        description: "Fighter Registration & Verification",
        order_id: "BACKEND_GENERATED_ORDER_ID",

        handler: function (response) {
          // Verify payment on backend
          // Then submit fighter registration
        },

        prefill: {
          name: data.fullName,
        },

        theme: {
          color: "#ef2b2d",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    */

    // Temporary simulation until Razorpay is connected
    setTimeout(() => {
      setPaymentProcessing(false);
      setPaymentSuccess(true);
      setSubmitted(true);
    }, 1500);
  };

  // -----------------------------
  // SUCCESS SCREEN
  // -----------------------------

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-6 py-32 text-center">

        <div className="w-20 h-20 bg-accent rounded-full flex items-center justify-center mx-auto mb-6">
          <Check size={38} />
        </div>

        <p className="text-accent text-xs font-bold uppercase tracking-widest mb-3">
          Registration Complete
        </p>

        <h2 className="font-display text-4xl">
          FIGHTER PROFILE
          <br />
          <span className="text-accent">SUBMITTED</span>
        </h2>

        <p className="text-white/60 mt-5 leading-relaxed">
          Your registration and payment have been received.
          Our admin team will verify your information and
          supporting documents before your public fighter
          profile goes live.
        </p>

        <div className="mt-8 bg-ink-light border border-white/10 p-5">
          <div className="flex items-center justify-between">
            <span className="text-xs uppercase text-white/40">
              Payment
            </span>

            <span className="text-accent font-bold">
              ₹{REGISTRATION_FEE} PAID
            </span>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">

      {/* HEADER */}

      <h1 className="font-display text-4xl text-center mb-2">
        FIGHTER{" "}
        <span className="text-accent">
          REGISTRATION
        </span>
      </h1>

      <p className="text-white/50 text-center mb-10">
        Complete your fighter profile and submit your
        credentials for verification.
      </p>

  {/* STEP INDICATOR */}

<div className="mb-12">

  <div className="flex items-center justify-between max-w-2xl mx-auto">

    {steps.map((label, i) => {

      const shortLabels = [
        "Personal Info",
        "Fight Stats",
        "Fight Records",
        "Review",
        "Payment",
      ];

      const isActive = i === step;
      const isCompleted = i < step;

      return (
        <div
          key={label}
          className="flex items-center flex-1 last:flex-none"
        >

          {/* STEP */}

          <div className="flex flex-col items-center relative">

            <div
              className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition ${
                isActive || isCompleted
                  ? "bg-accent text-white"
                  : "bg-white/10 text-white/40"
              }`}
            >
              {isCompleted ? (
                <Check size={16} />
              ) : (
                i + 1
              )}
            </div>

            <span
              className={`absolute top-12 whitespace-nowrap text-[10px] md:text-xs uppercase font-semibold tracking-wide ${
                isActive
                  ? "text-white"
                  : isCompleted
                  ? "text-white/70"
                  : "text-white/30"
              }`}
            >
              {shortLabels[i]}
            </span>

          </div>

          {/* CONNECTING LINE */}

          {i < steps.length - 1 && (
            <div
              className={`h-[2px] flex-1 mx-2 md:mx-4 transition ${
                i < step
                  ? "bg-accent"
                  : "bg-white/10"
              }`}
            />
          )}

        </div>
      );
    })}

  </div>

</div>

      {/* MAIN CARD */}

      <div className="bg-ink-light border border-white/10 p-8">

        {/* ==========================================
            STEP 1 — PERSONAL INFO
        ========================================== */}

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
              label="State"
              value={data.state}
              onChange={update("state")}
              placeholder="e.g. Punjab"
            />

            <Field
              label="City"
              value={data.city}
              onChange={update("city")}
              placeholder="e.g. Amritsar"
            />

            <Field
              label="Pincode"
              value={data.pincode}
              onChange={update("pincode")}
              placeholder="e.g. 143001"
            />

            <Field
              label="Residential Address"
              value={data.residence}
              onChange={update("residence")}
              placeholder="House no., street, area"
            />

          </div>
        )}

        {/* ==========================================
            STEP 2 — FIGHT STATS
        ========================================== */}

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
              placeholder="e.g. Lightweight"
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

              <label className="text-xs uppercase font-semibold text-white/60">
                Short Bio
              </label>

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

        {/* ==========================================
            STEP 3 — FIGHT RECORDS
        ========================================== */}

        {step === 2 && (
          <div>

            <p className="text-white/50 text-sm mb-6">
              Add every competition you'd like verified.
              Each record needs supporting proof.
            </p>

            <div className="space-y-6">

              {records.map((record, idx) => (

                <div
                  key={record.id}
                  className="bg-ink border border-white/10 p-5 relative"
                >

                  <div className="flex items-center justify-between mb-4">

                    <span className="text-xs font-bold uppercase text-accent">
                      Record {idx + 1}
                    </span>

                    {records.length > 1 && (
                      <button
                        onClick={() =>
                          removeRecord(record.id)
                        }
                        aria-label="Remove record"
                        className="text-white/40 hover:text-accent transition"
                      >
                        <Trash2 size={16} />
                      </button>
                    )}

                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                    <Field
                      label="Name of Competition"
                      value={record.competition}
                      onChange={(e) =>
                        updateRecord(
                          record.id,
                          "competition",
                          e.target.value
                        )
                      }
                      placeholder="e.g. State Wrestling Championship"
                    />

                    <div>

                      <label className="text-xs uppercase font-semibold text-white/60">
                        Title / Position
                      </label>

                      <select
                        value={record.title}
                        onChange={(e) =>
                          updateRecord(
                            record.id,
                            "title",
                            e.target.value
                          )
                        }
                        className="w-full mt-2 bg-ink border border-white/10 px-4 py-3 text-white focus:border-accent outline-none"
                      >

                        {TITLE_OPTIONS.map((option) => (
                          <option
                            key={option}
                            value={option}
                          >
                            {option}
                          </option>
                        ))}

                      </select>

                    </div>

                    <Field
                      label="Month & Year"
                      type="month"
                      value={record.monthYear}
                      onChange={(e) =>
                        updateRecord(
                          record.id,
                          "monthYear",
                          e.target.value
                        )
                      }
                      className="md:col-span-2"
                    />

                  </div>

                  {/* PROOF */}

                  <div className="mt-5">

                    <label className="text-xs uppercase font-semibold text-white/60 block mb-2">
                      Proof
                    </label>

                    <div className="flex gap-2 mb-3">

                      <button
                        type="button"
                        onClick={() =>
                          setProofType(
                            record.id,
                            "file"
                          )
                        }
                        className={`flex items-center gap-1.5 text-xs font-bold uppercase px-3 py-2 transition ${
                          record.proofType === "file"
                            ? "bg-accent text-white"
                            : "bg-white/5 text-white/50 hover:text-white"
                        }`}
                      >
                        <Upload size={13} />
                        Upload Certificate
                      </button>

                      <button
                        type="button"
                        onClick={() =>
                          setProofType(
                            record.id,
                            "youtube"
                          )
                        }
                        className={`flex items-center gap-1.5 text-xs font-bold uppercase px-3 py-2 transition ${
                          record.proofType === "youtube"
                            ? "bg-accent text-white"
                            : "bg-white/5 text-white/50 hover:text-white"
                        }`}
                      >
                        <Play size={13} />
                        YouTube Link
                      </button>

                    </div>

                    {record.proofType === "file" ? (

                      <label className="flex items-center gap-3 border border-dashed border-white/20 hover:border-accent px-4 py-4 cursor-pointer transition">

                        <Upload
                          size={16}
                          className="text-white/40"
                        />

                        <span className="text-sm text-white/60">
                          {record.proofFile
                            ? record.proofFile.name
                            : "Click to upload certificate or photo (JPG, PNG, PDF)"}
                        </span>

                        <input
                          type="file"
                          accept="image/*,application/pdf"
                          onChange={(e) =>
                            handleRecordFile(
                              record.id,
                              e
                            )
                          }
                          className="hidden"
                        />

                      </label>

                    ) : (

                      <Field
                        label=""
                        value={record.proofLink}
                        onChange={(e) =>
                          updateRecord(
                            record.id,
                            "proofLink",
                            e.target.value
                          )
                        }
                        placeholder="https://youtube.com/watch?v=..."
                      />

                    )}

                  </div>

                </div>

              ))}

            </div>

            <button
              type="button"
              onClick={addRecord}
              className="flex items-center gap-2 text-xs font-bold uppercase text-accent hover:text-white transition mt-5"
            >
              <Plus size={14} />
              Add Another Record
            </button>

          </div>
        )}

        {/* ==========================================
            STEP 4 — REVIEW & SUBMIT
        ========================================== */}

        {step === 3 && (
          <div className="space-y-8">

            <div>
              <p className="text-xs uppercase text-accent font-bold mb-2">
                Final Review
              </p>

              <h2 className="font-display text-3xl">
                REVIEW YOUR PROFILE
              </h2>

              <p className="text-white/50 text-sm mt-2">
                Check your information carefully before
                proceeding to payment.
              </p>
            </div>

            {/* PERSONAL DETAILS */}

            <ReviewSection title="Personal Information">

              <ReviewRow
                label="Full Name"
                value={data.fullName}
              />

              <ReviewRow
                label="Alias / Ring Name"
                value={data.alias}
              />

              <ReviewRow
                label="Date of Birth"
                value={data.dob}
              />

              <ReviewRow
                label="Nationality"
                value={data.nationality}
              />

              <ReviewRow
                label="Location"
                value={
                  [data.city, data.state]
                    .filter(Boolean)
                    .join(", ")
                }
              />

            </ReviewSection>

            {/* FIGHT STATS */}

            <ReviewSection title="Fight Statistics">

              <ReviewRow
                label="Weight"
                value={
                  data.weight
                    ? `${data.weight} kg`
                    : ""
                }
              />

              <ReviewRow
                label="Division"
                value={data.division}
              />

              <ReviewRow
                label="Total Wins"
                value={data.totalWins}
              />

              <ReviewRow
                label="Total Losses"
                value={data.totalLosses}
              />

              <ReviewRow
                label="National Wins"
                value={data.nationalWins}
              />

            </ReviewSection>

            {/* RECORDS */}

            <ReviewSection
              title={`Fight Records (${records.length})`}
            >

              <div className="space-y-3">

                {records.map((record, index) => (

                  <div
                    key={record.id}
                    className="bg-ink border border-white/10 p-4"
                  >

                    <div className="flex justify-between gap-4">

                      <div>

                        <p className="font-semibold text-white">
                          {record.competition ||
                            `Record ${index + 1}`}
                        </p>

                        <p className="text-white/40 text-xs mt-1">
                          {record.title}
                          {" · "}
                          {record.monthYear ||
                            "No date"}
                        </p>

                      </div>

                      <span className="text-xs text-accent font-semibold">
                        {record.proofType === "file"
                          ? record.proofFile
                            ? "Proof Attached"
                            : "No File"
                          : record.proofLink
                          ? "Video Link"
                          : "No Link"}
                      </span>

                    </div>

                  </div>

                ))}

              </div>

            </ReviewSection>

            {/* PAYMENT SUMMARY */}

            <div className="border border-accent/30 bg-accent/5 p-6">

              <div className="flex items-center justify-between">

                <div>

                  <p className="text-xs uppercase text-white/50">
                    Registration & Verification Fee
                  </p>

                  <p className="font-display text-3xl mt-1">
                    ₹{REGISTRATION_FEE}
                  </p>

                </div>

                <ShieldCheck
                  size={30}
                  className="text-accent"
                />

              </div>

              <p className="text-xs text-white/40 mt-4">
                Payment is securely processed through
                Razorpay. Your card or payment details
                are never stored on the BFC Fight website.
              </p>

            </div>

          </div>
        )}

        {/* ==========================================
            STEP 5 — PAYMENT
        ========================================== */}

        {step === 4 && (
          <div>

            {/* PAYMENT HEADER */}

            <div className="text-center mb-10">

              <div className="w-16 h-16 rounded-full bg-accent/10 border border-accent/30 flex items-center justify-center mx-auto mb-5">

                <CreditCard
                  size={28}
                  className="text-accent"
                />

              </div>

              <p className="text-xs uppercase tracking-widest text-accent font-bold mb-2">
                Secure Checkout
              </p>

              <h2 className="font-display text-4xl">
                COMPLETE YOUR
                <span className="text-accent">
                  {" "}REGISTRATION
                </span>
              </h2>

              <p className="text-white/50 text-sm mt-3 max-w-md mx-auto">
                Complete the registration fee payment
                securely through Razorpay.
              </p>

            </div>

            {/* PAYMENT SUMMARY */}

            <div className="bg-ink border border-white/10 p-6">

              <div className="flex items-center justify-between mb-6">

                <div>

                  <p className="text-xs uppercase text-white/40">
                    Fighter
                  </p>

                  <p className="text-white font-semibold mt-1">
                    {data.fullName ||
                      "Fighter Registration"}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-xs uppercase text-white/40">
                    Amount
                  </p>

                  <p className="font-display text-3xl text-white">
                    ₹{REGISTRATION_FEE}
                  </p>

                </div>

              </div>

              <div className="border-t border-white/10 pt-5 space-y-3">

                <div className="flex justify-between text-sm">

                  <span className="text-white/50">
                    Fighter Registration
                  </span>

                  <span>
                    ₹{REGISTRATION_FEE}
                  </span>

                </div>

                <div className="flex justify-between text-sm">

                  <span className="text-white/50">
                    Admin Verification
                  </span>

                  <span className="text-accent">
                    Included
                  </span>

                </div>

                <div className="flex justify-between text-sm">

                  <span className="text-white/50">
                    Public Profile Listing
                  </span>

                  <span className="text-accent">
                    Included
                  </span>

                </div>

              </div>

              <div className="border-t border-white/10 mt-5 pt-5 flex items-center justify-between">

                <span className="font-semibold">
                  Total
                </span>

                <span className="font-display text-2xl">
                  ₹{REGISTRATION_FEE}
                </span>

              </div>

            </div>

            {/* RAZORPAY PAYMENT BOX */}

            <div className="mt-5 border border-white/10 p-6">

              <div className="flex items-start gap-4">

                <div className="w-10 h-10 bg-white/5 flex items-center justify-center shrink-0">

                  <ShieldCheck
                    size={20}
                    className="text-accent"
                  />

                </div>

                <div>

                  <p className="font-semibold text-white">
                    Secure Payment
                  </p>

                  <p className="text-white/40 text-xs mt-1 leading-relaxed">
                    You'll be redirected to Razorpay's
                    secure checkout to complete your
                    payment using your preferred payment
                    method.
                  </p>

                </div>

              </div>

              <div className="mt-5 grid grid-cols-2 md:grid-cols-4 gap-2">

                <PaymentMethod label="UPI" />

                <PaymentMethod label="Cards" />

                <PaymentMethod label="Net Banking" />

                <PaymentMethod label="Wallets" />

              </div>

            </div>

            {/* PAY BUTTON */}

            <button
              onClick={handleRazorpayPayment}
              disabled={paymentProcessing}
              className="w-full mt-6 bg-accent hover:bg-accent-dark transition text-white font-bold uppercase py-4 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
            >

              {paymentProcessing ? (
                "Opening Secure Checkout..."
              ) : (
                <>
                  Pay ₹{REGISTRATION_FEE} Securely
                  <ArrowRight size={18} />
                </>
              )}

            </button>

            <div className="flex items-center justify-center gap-2 mt-4 text-[11px] text-white/30">

              <ShieldCheck size={13} />

              Secure payment powered by Razorpay

            </div>

            {paymentSuccess && (
              <div className="mt-5 p-4 border border-green-500/30 bg-green-500/5 text-center">

                <p className="text-green-400 text-sm font-semibold">
                  Payment successful
                </p>

              </div>
            )}

          </div>
        )}

        {/* ==========================================
            NAVIGATION
        ========================================== */}

        <div className="flex justify-between mt-10">

          <button
            onClick={back}
            disabled={step === 0 || step === 4}
            className="px-6 py-3 text-sm font-bold uppercase border border-white/20 disabled:opacity-30"
          >
            Back
          </button>

          {/* NORMAL STEPS */}

          {step < 2 && (
            <button
              onClick={next}
              className="px-6 py-3 text-sm font-bold uppercase bg-accent hover:bg-accent-dark"
            >
              Next
            </button>
          )}

          {/* FIGHT RECORDS → REVIEW */}

          {step === 2 && (
            <button
              onClick={next}
              className="px-6 py-3 text-sm font-bold uppercase bg-accent hover:bg-accent-dark"
            >
              Review Profile
            </button>
          )}

          {/* REVIEW → PAYMENT */}

          {step === 3 && (
            <button
              onClick={proceedToPayment}
              className="px-6 py-3 text-sm font-bold uppercase bg-accent hover:bg-accent-dark flex items-center gap-2"
            >
              Submit & Proceed to Payment
              <ArrowRight size={17} />
            </button>
          )}

        </div>

      </div>
    </div>
  );
}

// =====================================================
// FIELD COMPONENT
// =====================================================

function Field({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  className = "",
}) {
  return (
    <div className={className}>

      {label && (
        <label className="text-xs uppercase font-semibold text-white/60">
          {label}
        </label>
      )}

      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`w-full ${
          label ? "mt-2" : ""
        } bg-ink border border-white/10 px-4 py-3 text-white placeholder:text-white/30 focus:border-accent outline-none`}
      />

    </div>
  );
}

// =====================================================
// REVIEW SECTION
// =====================================================

function ReviewSection({ title, children }) {
  return (
    <div>

      <h3 className="text-xs uppercase font-bold text-accent mb-3">
        {title}
      </h3>

      <div className="bg-ink border border-white/10 p-5 space-y-3">
        {children}
      </div>

    </div>
  );
}

// =====================================================
// REVIEW ROW
// =====================================================

function ReviewRow({ label, value }) {
  return (
    <div className="flex justify-between gap-6 border-b border-white/10 pb-2 last:border-0 last:pb-0">

      <span className="text-xs uppercase text-white/40">
        {label}
      </span>

      <span className="text-sm text-white text-right">
        {value || "—"}
      </span>

    </div>
  );
}

// =====================================================
// PAYMENT METHOD
// =====================================================

function PaymentMethod({ label }) {
  return (
    <div className="border border-white/10 bg-white/[0.02] px-3 py-3 text-center">
      <span className="text-[11px] uppercase text-white/50">
        {label}
      </span>
    </div>
  );
}