"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  FileUp,
  Info,
  Lock,
  RefreshCw,
  Ruler,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Trash2,
  Vote,
  X,
} from "lucide-react";
import {
  AVAILABLE_SIZES,
  DEFAULT_STORE_CONFIG,
  DEMO_SHORTLISTED_DESIGNS,
  PROCESS_STATUS_LABELS,
} from "@/data/merchStudio";
import { StageProgressBar } from "@/components/merch/StageProgressBar";
import { CinemaTiltCard } from "@/components/CinemaTiltCard";
import type { ApparelType, MerchStageNumber } from "@/types/merch";

interface SubmissionResponse {
  ok: boolean;
  status?: string;
  submissionId?: string;
  driveConfigured?: boolean;
  message?: string;
  error?: string;
}

export default function MerchandiseStudioPage() {
  const [activeStage, setActiveStage] = useState<MerchStageNumber>(1);
  const [merchType, setMerchType] = useState<ApparelType>("t-shirt");

  // Stage 1 — Design Submission Form State
  const [studentName, setStudentName] = useState("");
  const [collegeEmail, setCollegeEmail] = useState("");
  const [studentId, setStudentId] = useState("");
  const [department, setDepartment] = useState("");
  const [designTitle, setDesignTitle] = useState("");
  const [description, setDescription] = useState("");
  const [acceptedOriginality, setAcceptedOriginality] = useState(false);
  const [acceptedRules, setAcceptedRules] = useState(false);
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitResult, setSubmitResult] = useState<SubmissionResponse | null>(null);
  const [formError, setFormError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  // Stage 3 — Voting Demo State
  const [flippedCards, setFlippedCards] = useState<Record<string, boolean>>({});
  const [voteNotice, setVoteNotice] = useState<string | null>(null);

  // Stage 5 — Ordering State (honest TBA pricing)
  const [orderApparel, setOrderApparel] = useState<"t-shirt" | "hoodie">("t-shirt");
  const [selectedSize, setSelectedSize] = useState<string>("M");
  const [qty, setQty] = useState(1);
  const [sizeChartOpen, setSizeChartOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [orderReviewShown, setOrderReviewShown] = useState(false);

  const handleFilePick = (picked: File | null) => {
    setFormError(null);
    if (!picked) return;
    const valid = ["image/png", "image/jpeg", "application/pdf"];
    if (!valid.includes(picked.type)) {
      setFormError("Allowed formats: PNG, JPG/JPEG, or PDF.");
      return;
    }
    if (picked.size > 15 * 1024 * 1024) {
      setFormError("Maximum file size is 15 MB.");
      return;
    }
    setFile(picked);
    if (picked.type.startsWith("image/")) {
      setPreviewUrl(URL.createObjectURL(picked));
    } else {
      setPreviewUrl(null);
    }
  };

  const clearFile = () => {
    setFile(null);
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setPreviewUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSubmitResult(null);

    if (!file) {
      setFormError("Please upload your original design file (PNG, JPG, or PDF).");
      return;
    }
    if (!acceptedOriginality || !acceptedRules) {
      setFormError("Please confirm both declarations before submitting.");
      return;
    }

    setSubmitting(true);
    try {
      const fd = new FormData();
      fd.append("studentName", studentName);
      fd.append("collegeEmail", collegeEmail);
      fd.append("studentId", studentId);
      fd.append("department", department);
      fd.append("designTitle", designTitle);
      fd.append("description", description);
      fd.append("merchType", merchType);
      fd.append("acceptedOriginality", String(acceptedOriginality));
      fd.append("acceptedRules", String(acceptedRules));
      fd.append("designFile", file);

      const res = await fetch("/api/merch/submissions", { method: "POST", body: fd });
      const data = (await res.json()) as SubmissionResponse;
      if (!res.ok) {
        setFormError(data.error ?? "Submission failed. Please check your details.");
      } else {
        setSubmitResult(data);
      }
    } catch {
      setFormError("Network error while validating submission.");
    } finally {
      setSubmitting(false);
    }
  };

  const jumpToStage = (stage: MerchStageNumber, preset?: ApparelType) => {
    if (preset) setMerchType(preset);
    setActiveStage(stage);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-cinema-dark pt-28 pb-24 text-cream">
      {/* Studio Backdrop */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] overflow-hidden" aria-hidden="true">
        <Image
          src="/images/cinematic/about/studio-desk.jpg"
          alt=""
          fill
          className="object-cover object-center opacity-24"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#140f0d]/55 via-[#140f0d]/72 to-[#140f0d]" />
      </div>

      <div className="relative z-10">
        {/* === MERCH STUDIO HERO === */}
        <section className="mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/45 bg-burgundy/65 px-4 py-1.5 text-[10px] font-bold tracking-[0.26em] text-gold-bright uppercase backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5" />
            <span>Status: {PROCESS_STATUS_LABELS[DEFAULT_STORE_CONFIG.currentStatus]}</span>
          </div>

          <h1 className="mt-5 font-display text-4xl leading-tight tracking-wide gold-text-gradient sm:text-6xl">
            THE ABHISARGA MERCH STUDIO
          </h1>
          <p className="mt-3 font-hand text-2xl text-champagne sm:text-3xl">
            Designed by us. Chosen by all. Worn by everyone.
          </p>
          <p className="mx-auto mt-3 max-w-2xl font-serif text-base text-cream/80">
            Every great design starts with an idea. Submit your original T-shirt or
            hoodie concept, get shortlisted, let the campus vote, and wear the official
            Abhisarga 2027 drop.
          </p>

          {/* Primary Studio Options */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => jumpToStage(1, "t-shirt")}
              className="ticket-btn bg-gradient-to-r from-gold via-gold-bright to-gold px-7 py-3.5 text-xs text-charcoal shadow-xl"
            >
              Design a T-Shirt
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => jumpToStage(1, "hoodie")}
              className="ticket-btn bg-burgundy px-7 py-3.5 text-xs text-gold-bright shadow-xl hover:bg-maroon"
            >
              Design a Hoodie
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => jumpToStage(2)}
              className="inline-flex items-center gap-2 rounded-sm border border-gold/45 bg-charcoal/60 px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-champagne uppercase transition hover:border-gold-bright hover:text-cream"
            >
              Explore Designs →
            </button>
          </div>

          <div className="mt-5">
            <Link
              href="/merchandise/admin"
              className="inline-flex items-center gap-1.5 text-[10px] font-bold tracking-[0.2em] text-gold/75 uppercase underline-offset-4 hover:text-gold-bright hover:underline"
            >
              <Lock className="h-3 w-3" /> Organiser Admin Studio
            </Link>
          </div>
        </section>

        {/* === 5-STAGE PRODUCTION PROGRESS BAR === */}
        <div className="mt-12">
          <StageProgressBar activeStage={activeStage} onSelect={setActiveStage} />
        </div>

        {/* === STAGE CONTENT CHAPTERS === */}
        <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            {/* STAGE 1 — SUBMIT YOUR DESIGN */}
            {activeStage === 1 && (
              <motion.section
                key="stage-1"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="rounded-sm border-2 border-gold/45 bg-parchment-textured p-6 text-charcoal shadow-2xl sm:p-10"
              >
                <div className="border-b border-burgundy/25 pb-5">
                  <p className="text-[11px] font-bold tracking-[0.26em] text-maroon uppercase">
                    Act 01 · Student Design Submission
                  </p>
                  <h2 className="mt-1 font-display text-3xl text-burgundy sm:text-4xl">
                    YOUR DESIGN. YOUR ABHISARGA.
                  </h2>
                  <p className="mt-2 font-serif text-sm text-charcoal/80">
                    Have a design in mind? Put your creativity on the official Abhisarga
                    merchandise. Uploaded designs remain private during organiser review.
                  </p>
                </div>

                {/* Honest Google Drive Integration Banner */}
                <div className="mt-5 flex items-start gap-2.5 rounded-sm border border-dashed border-burgundy/50 bg-cream/85 p-3.5 text-xs text-burgundy">
                  <Info className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>
                    <strong>Integration Status:</strong> The server-side Google Drive
                    adapter (<code>/api/merch/submissions</code>) is ready. Until the
                    organising team configures{" "}
                    <code>GOOGLE_DRIVE_FOLDER_ID</code> and service-account credentials,
                    form submissions validate and generate a tracking ID without falsely
                    claiming files were uploaded to Drive.
                  </span>
                </div>

                {submitResult ? (
                  <div className="mt-8 rounded-sm border-2 border-burgundy bg-cream p-8 text-center shadow-lg">
                    <CheckCircle2 className="mx-auto h-10 w-10 text-burgundy" />
                    <h3 className="mt-3 font-display text-2xl text-burgundy">
                      Submission Validated
                    </h3>
                    <p className="mt-1 font-mono text-xs font-bold tracking-widest text-maroon">
                      ID: {submitResult.submissionId}
                    </p>
                    <p className="mx-auto mt-3 max-w-lg text-sm text-charcoal/85">
                      {submitResult.message}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitResult(null);
                        clearFile();
                      }}
                      className="ticket-btn mt-6 bg-burgundy px-7 py-3 text-xs text-cream"
                    >
                      Submit Another Concept
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="mt-7 space-y-5">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                          Student Name *
                        </label>
                        <input
                          required
                          value={studentName}
                          onChange={(e) => setStudentName(e.target.value)}
                          placeholder="Your full name"
                          className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-burgundy"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                          College Email *
                        </label>
                        <input
                          required
                          type="email"
                          value={collegeEmail}
                          onChange={(e) => setCollegeEmail(e.target.value)}
                          placeholder="name@iiits.in"
                          className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-burgundy"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                          Student ID / Roll No.
                        </label>
                        <input
                          value={studentId}
                          onChange={(e) => setStudentId(e.target.value)}
                          placeholder="Optional / per official rule"
                          className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-burgundy"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                          Department / Branch
                        </label>
                        <input
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
                          placeholder="CSE / ECE / AI&DS"
                          className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-burgundy"
                        />
                      </div>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <div>
                        <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                          Design Title *
                        </label>
                        <input
                          required
                          value={designTitle}
                          onChange={(e) => setDesignTitle(e.target.value)}
                          placeholder="Give your artwork a title"
                          className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-burgundy"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                          Merchandise Type *
                        </label>
                        <div className="mt-1 grid grid-cols-3 gap-2">
                          {(["t-shirt", "hoodie", "both"] as ApparelType[]).map((type) => (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setMerchType(type)}
                              className={`rounded-sm border py-2.5 text-[11px] font-bold tracking-wider uppercase transition ${
                                merchType === type
                                  ? "border-burgundy bg-burgundy text-cream"
                                  : "border-burgundy/35 bg-cream text-burgundy hover:border-burgundy"
                              }`}
                            >
                              {type}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                        Short Design Description *
                      </label>
                      <textarea
                        required
                        rows={3}
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="Describe your concept, inspiration, placement, and colors..."
                        className="mt-1 w-full rounded-sm border border-burgundy/35 bg-cream px-3.5 py-2.5 text-sm outline-none focus:border-burgundy"
                      />
                    </div>

                    {/* Drag-and-Drop Sketchbook Upload Area */}
                    <div>
                      <label className="text-[11px] font-bold tracking-wider text-burgundy uppercase">
                        Upload Original Design (PNG, JPG, PDF · Max 15 MB) *
                      </label>
                      <div
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={(e) => {
                          e.preventDefault();
                          handleFilePick(e.dataTransfer.files?.[0] ?? null);
                        }}
                        className="mt-1.5 flex flex-col items-center justify-center rounded-sm border-2 border-dashed border-burgundy/45 bg-cream/70 p-6 text-center transition hover:border-burgundy"
                      >
                        <input
                          ref={fileInputRef}
                          type="file"
                          accept=".png,.jpg,.jpeg,.pdf"
                          onChange={(e) => handleFilePick(e.target.files?.[0] ?? null)}
                          className="hidden"
                        />
                        {file ? (
                          <div className="flex flex-col items-center gap-3">
                            {previewUrl && (
                              /* eslint-disable-next-line @next/next/no-img-element */
                              <img
                                src={previewUrl}
                                alt="Design preview"
                                className="h-36 w-auto rounded border border-burgundy/30 object-contain shadow-md"
                              />
                            )}
                            <p className="font-mono text-xs font-bold text-burgundy">
                              {file.name} ({(file.size / 1024 / 1024).toFixed(2)} MB)
                            </p>
                            <div className="flex gap-2">
                              <button
                                type="button"
                                onClick={() => fileInputRef.current?.click()}
                                className="inline-flex items-center gap-1 rounded-sm border border-burgundy/40 px-3 py-1 text-[11px] font-bold text-burgundy hover:bg-burgundy/10"
                              >
                                <RefreshCw className="h-3 w-3" /> Replace
                              </button>
                              <button
                                type="button"
                                onClick={clearFile}
                                className="inline-flex items-center gap-1 rounded-sm border border-maroon/40 px-3 py-1 text-[11px] font-bold text-maroon hover:bg-maroon/10"
                              >
                                <Trash2 className="h-3 w-3" /> Remove
                              </button>
                            </div>
                          </div>
                        ) : (
                          <>
                            <FileUp className="h-8 w-8 text-burgundy/70" />
                            <p className="mt-2 text-sm font-semibold text-burgundy">
                              Drag &amp; drop your design sheet here
                            </p>
                            <button
                              type="button"
                              onClick={() => fileInputRef.current?.click()}
                              className="mt-3 rounded-sm bg-burgundy px-5 py-2 text-[11px] font-bold tracking-widest text-cream uppercase hover:bg-maroon"
                            >
                              Choose File
                            </button>
                          </>
                        )}
                      </div>
                    </div>

                    {/* Mandatory Declarations */}
                    <div className="space-y-2.5 rounded-sm border border-burgundy/25 bg-cream/65 p-4 text-xs text-charcoal/85">
                      <label className="flex cursor-pointer items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={acceptedOriginality}
                          onChange={(e) => setAcceptedOriginality(e.target.checked)}
                          className="mt-0.5 accent-burgundy"
                        />
                        <span>
                          I confirm that this is my original design and that I have the
                          right to submit it for Abhisarga merchandise consideration.
                        </span>
                      </label>
                      <label className="flex cursor-pointer items-start gap-2.5">
                        <input
                          type="checkbox"
                          checked={acceptedRules}
                          onChange={(e) => setAcceptedRules(e.target.checked)}
                          className="mt-0.5 accent-burgundy"
                        />
                        <span>
                          I accept the official Abhisarga 2027 merchandise submission
                          rules and organiser shortlist review process.
                        </span>
                      </label>
                    </div>

                    {formError && (
                      <p className="rounded-sm bg-maroon/10 px-4 py-2.5 text-xs font-bold text-maroon">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="ticket-btn bg-burgundy px-9 py-4 text-xs text-cream shadow-lg hover:bg-maroon disabled:opacity-60"
                    >
                      {submitting ? "Validating..." : "Submit Design for Review"}
                    </button>
                  </form>
                )}
              </motion.section>
            )}

            {/* STAGE 2 — OFFICIAL SHORTLIST */}
            {activeStage === 2 && (
              <motion.section
                key="stage-2"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="text-center">
                  <p className="text-[11px] font-bold tracking-[0.26em] text-gold uppercase">
                    Act 02 · Organiser-Curated Shortlist
                  </p>
                  <h2 className="mt-2 font-display text-3xl gold-text-gradient sm:text-4xl">
                    THE FINALISTS
                  </h2>
                  <p className="mx-auto mt-2 max-w-2xl text-sm text-cream/75">
                    Only designs approved by the Abhisarga organising team enter the
                    public showcase. Private student contact details are never displayed.
                    Below are clearly marked demo preview concepts.
                  </p>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {DEMO_SHORTLISTED_DESIGNS.map((d) => (
                    <CinemaTiltCard
                      key={d.id}
                      className="flex flex-col rounded-sm border-2 border-gold/40 bg-[#1a1012] p-4 shadow-2xl"
                    >
                      <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
                        <Image src={d.frontImage} alt={d.title} fill className="object-cover" />
                        <span className="absolute left-2.5 top-2.5 rounded-sm bg-gold px-2.5 py-0.5 font-mono text-[10px] font-black text-charcoal">
                          {d.designNumber}
                        </span>
                        <span className="absolute right-2.5 top-2.5 rounded-sm bg-black/75 px-2 py-0.5 text-[9px] font-bold tracking-wider text-champagne uppercase">
                          Demo Sample
                        </span>
                      </div>
                      <h3 className="mt-4 font-serif text-xl font-bold text-cream">{d.title}</h3>
                      <p className="mt-0.5 text-[11px] font-semibold text-gold">{d.designerDisplayName}</p>
                      <p className="mt-2 flex-1 text-xs leading-relaxed text-cream/70">
                        {d.shortDescription}
                      </p>
                      <p className="mt-3 text-[10px] font-bold tracking-widest text-champagne/80 uppercase">
                        Available on: {d.merchType}
                      </p>
                    </CinemaTiltCard>
                  ))}
                </div>
              </motion.section>
            )}

            {/* STAGE 3 — COLLEGE-WIDE VOTING */}
            {activeStage === 3 && (
              <motion.section
                key="stage-3"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
              >
                <div className="text-center">
                  <p className="text-[11px] font-bold tracking-[0.26em] text-gold uppercase">
                    Act 03 · One Campus. Many Ideas. One Winner.
                  </p>
                  <h2 className="mt-2 font-display text-3xl gold-text-gradient sm:text-4xl">
                    COLLEGE-WIDE VOTING
                  </h2>
                  <p className="mx-auto mt-2 max-w-2xl text-sm text-cream/75">
                    Rule: One verified college email = one vote per voting round.
                    Server-side database constraints prevent duplicates and tampering.
                  </p>
                </div>

                {voteNotice && (
                  <div className="mx-auto mt-6 max-w-2xl rounded-sm border border-gold/55 bg-burgundy/65 px-5 py-3 text-center text-xs text-cream">
                    <ShieldCheck className="mr-1.5 inline h-4 w-4 text-gold-bright" />
                    {voteNotice}
                  </div>
                )}

                <div className="mt-10 grid gap-6 md:grid-cols-3">
                  {DEMO_SHORTLISTED_DESIGNS.map((d) => {
                    const showBack = Boolean(flippedCards[d.id]);
                    return (
                      <article
                        key={d.id}
                        className="flex flex-col overflow-hidden rounded-sm border-2 border-gold/40 bg-[#1a1012] p-4 shadow-2xl"
                      >
                        <div className="relative aspect-[4/5] w-full overflow-hidden rounded-sm">
                          <Image
                            src={showBack ? d.backImage : d.frontImage}
                            alt={d.title}
                            fill
                            className="object-cover transition duration-500"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setFlippedCards((prev) => ({ ...prev, [d.id]: !prev[d.id] }))
                            }
                            className="absolute bottom-3 right-3 rounded-full border border-gold/60 bg-black/80 px-3 py-1 text-[10px] font-bold tracking-wider text-gold-bright uppercase backdrop-blur-sm hover:bg-gold hover:text-charcoal"
                          >
                            {showBack ? "View Front" : "View Back"}
                          </button>
                        </div>
                        <h3 className="mt-4 font-serif text-xl font-bold text-cream">{d.title}</h3>
                        <p className="mt-1 flex-1 text-xs text-cream/70">{d.shortDescription}</p>
                        <button
                          type="button"
                          onClick={() =>
                            setVoteNotice(
                              "Live voting requires verified IIIT Sri City email authentication and an active voting window configured by the organising team."
                            )
                          }
                          className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-gradient-to-r from-gold via-gold-bright to-gold py-3 text-xs font-bold tracking-[0.18em] text-charcoal uppercase shadow-md transition hover:brightness-110"
                        >
                          <Vote className="h-4 w-4" />
                          Vote for {d.designNumber}
                        </button>
                      </article>
                    );
                  })}
                </div>
              </motion.section>
            )}

            {/* STAGE 4 — WINNING DESIGN REVEAL */}
            {activeStage === 4 && (
              <motion.section
                key="stage-4"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-sm border-2 border-gold/55 bg-burgundy-textured px-6 py-20 text-center shadow-2xl sm:px-12"
              >
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 0%, rgba(242,201,114,0.24) 0%, transparent 62%)",
                  }}
                />
                <div className="relative z-10 mx-auto max-w-2xl">
                  <p className="text-[11px] font-bold tracking-[0.32em] text-gold-bright uppercase">
                    Act 04 · Official Reveal Stage
                  </p>
                  <h2 className="mt-3 font-display text-4xl gold-text-gradient sm:text-5xl">
                    AND THE CAMPUS CHOOSES...
                  </h2>
                  <div className="mx-auto mt-8 flex h-44 w-72 flex-col items-center justify-center rounded-sm border-2 border-dashed border-gold/65 bg-[#1b080c]/85 p-5 shadow-inner">
                    <Lock className="h-8 w-8 text-gold-bright" />
                    <p className="mt-3 font-serif text-lg font-bold text-cream">
                      Sealed Until Voting Closes
                    </p>
                    <p className="mt-1 text-[11px] text-champagne/75">
                      Published manually by the Abhisarga team after verified tallying.
                    </p>
                  </div>
                </div>
              </motion.section>
            )}

            {/* STAGE 5 — OFFICIAL MERCHANDISE ORDERING */}
            {activeStage === 5 && (
              <motion.section
                key="stage-5"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="rounded-sm border-2 border-gold/45 bg-[#170c0e] p-6 shadow-2xl sm:p-10"
              >
                <div className="grid items-center gap-10 lg:grid-cols-12">
                  {/* Mockup */}
                  <div className="lg:col-span-6">
                    <div className="relative aspect-[4/4.3] w-full overflow-hidden rounded-sm border-2 border-gold/40 bg-charcoal">
                      <Image
                        src={
                          orderApparel === "t-shirt"
                            ? "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
                            : "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80"
                        }
                        alt={`Official Abhisarga 2027 ${orderApparel} preview`}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute left-3 top-3 rounded-sm bg-burgundy/90 px-3 py-1 text-[10px] font-bold tracking-widest text-gold-bright uppercase">
                        Official Design Preview Pending
                      </span>
                    </div>
                  </div>

                  {/* Product Selection */}
                  <div className="lg:col-span-6">
                    <p className="text-[11px] font-bold tracking-[0.26em] text-gold uppercase">
                      Act 05 · Official Merchandise Store
                    </p>
                    <h2 className="mt-2 font-display text-3xl text-cream sm:text-4xl">
                      Abhisarga 2027 {orderApparel === "t-shirt" ? "T-Shirt" : "Hoodie"}
                    </h2>
                    <p className="mt-2 font-display text-2xl text-gold-bright">
                      Price: TBA
                    </p>
                    <p className="mt-3 text-sm text-cream/75">
                      Final price, approved color variants, and stock availability will
                      publish once the winning student design is locked in.
                    </p>

                    {/* Product Switcher */}
                    <div className="mt-6 flex gap-2">
                      {(["t-shirt", "hoodie"] as const).map((type) => (
                        <button
                          key={type}
                          type="button"
                          onClick={() => setOrderApparel(type)}
                          className={`rounded-sm border px-5 py-2.5 text-xs font-bold tracking-widest uppercase transition ${
                            orderApparel === type
                              ? "border-gold-bright bg-gold text-charcoal"
                              : "border-gold/35 text-champagne hover:border-gold"
                          }`}
                        >
                          {type}
                        </button>
                      ))}
                    </div>

                    {/* Size Selector + Chart */}
                    <div className="mt-6">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-bold tracking-widest text-champagne uppercase">
                          Select Size
                        </span>
                        <button
                          type="button"
                          onClick={() => setSizeChartOpen(true)}
                          className="inline-flex items-center gap-1 text-[11px] font-bold text-gold hover:text-gold-bright"
                        >
                          <Ruler className="h-3.5 w-3.5" /> Size Chart
                        </button>
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {AVAILABLE_SIZES.map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setSelectedSize(s)}
                            className={`rounded-sm border px-3.5 py-2 text-xs font-bold transition ${
                              selectedSize === s
                                ? "border-gold-bright bg-burgundy text-gold-bright"
                                : "border-gold/30 text-cream/75 hover:border-gold"
                            }`}
                          >
                            {s}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Quantity */}
                    <div className="mt-5 flex items-center gap-3">
                      <span className="text-[11px] font-bold tracking-widest text-champagne uppercase">
                        Qty
                      </span>
                      <div className="inline-flex items-center rounded-sm border border-gold/35">
                        <button
                          type="button"
                          onClick={() => setQty((q) => Math.max(1, q - 1))}
                          className="px-3 py-1.5 text-sm hover:bg-gold/15"
                        >
                          -
                        </button>
                        <span className="px-4 text-sm font-bold">{qty}</span>
                        <button
                          type="button"
                          onClick={() => setQty((q) => q + 1)}
                          className="px-3 py-1.5 text-sm hover:bg-gold/15"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setCartOpen(true)}
                      className="ticket-btn mt-7 w-full bg-gradient-to-r from-gold via-gold-bright to-gold py-4 text-xs text-charcoal shadow-xl"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Review Order Bag ({qty})
                    </button>
                  </div>
                </div>
              </motion.section>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Size Chart Modal */}
      <AnimatePresence>
        {sizeChartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSizeChartOpen(false)}
            className="fixed inset-0 z-[170] flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.92 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.94 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-sm border-2 border-gold/60 bg-[#1a0d0f] p-6 text-cream shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setSizeChartOpen(false)}
                className="absolute right-3 top-3 rounded-full border border-gold/40 p-1 text-gold-bright"
              >
                <X className="h-4 w-4" />
              </button>
              <h3 className="font-serif text-2xl font-bold text-gold-bright">
                Official Size Chart
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-cream/80">
                Manufacturer chest and length measurements will be published here once
                the official apparel vendor is finalized by the organising team. No
                estimated measurements are invented.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Vintage-Ticket Order Review Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCartOpen(false)}
            className="fixed inset-0 z-[170] flex justify-end bg-black/75 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col border-l-2 border-gold/50 bg-[#160d0e] p-6 text-cream shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-gold/25 pb-4">
                <h3 className="font-serif text-2xl font-bold text-gold-bright">
                  Order Review
                </h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="rounded-full border border-gold/40 p-1.5 text-champagne"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-5 flex-1 space-y-4">
                <div className="rounded-sm border border-dashed border-gold/45 bg-black/35 p-4 text-sm">
                  <p className="font-serif text-lg font-bold capitalize">
                    Official Abhisarga 2027 {orderApparel}
                  </p>
                  <p className="mt-1 text-xs text-champagne">
                    Size: {selectedSize} · Quantity: {qty}
                  </p>
                  <p className="mt-2 font-mono text-xs text-gold-bright">
                    Total: Pending official pricing confirmation
                  </p>
                </div>
                {orderReviewShown && (
                  <p className="rounded-sm border border-gold/40 bg-burgundy/55 p-3.5 text-xs leading-relaxed text-champagne">
                    Checkout &amp; payment integration placeholder: connect the official
                    payment provider and server-side order verification to activate live
                    orders. No payment was processed.
                  </p>
                )}
              </div>
              <button
                type="button"
                onClick={() => setOrderReviewShown(true)}
                className="ticket-btn w-full bg-gradient-to-r from-gold via-gold-bright to-gold py-3.5 text-xs text-charcoal"
              >
                Continue to Checkout (Pending Integration)
              </button>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
