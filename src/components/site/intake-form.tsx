"use client";

import { motion } from "framer-motion";
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  HeartHandshake,
  Hospital,
  LockKeyhole,
  MapPin,
  ShieldCheck,
  UsersRound,
} from "lucide-react";
import { FormEvent, useMemo, useState } from "react";

type ProfileType = "donor" | "recipient";

type IntakeFormState = {
  fullName: string;
  age: string;
  bloodGroup: string;
  organType: string;
  city: string;
  hospital: string;
  contact: string;
  hlaMarkers: string;
  urgency: string;
  travelWindow: string;
  notes: string;
  consent: boolean;
};

type CompatibilityFactor = {
  label: string;
  score: number;
  detail: string;
};

const initialState: IntakeFormState = {
  fullName: "",
  age: "",
  bloodGroup: "",
  organType: "",
  city: "",
  hospital: "",
  contact: "",
  hlaMarkers: "",
  urgency: "standard",
  travelWindow: "6",
  notes: "",
  consent: false,
};

const bloodGroups = ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"];
const organTypes = ["Kidney", "Liver", "Heart", "Lung", "Pancreas", "Cornea"];
const urgencyLevels = [
  { label: "Standard", value: "standard" },
  { label: "Elevated", value: "elevated" },
  { label: "Critical", value: "critical" },
];

const bloodCompatibility: Record<string, string[]> = {
  "O-": ["O-", "O+", "A-", "A+", "B-", "B+", "AB-", "AB+"],
  "O+": ["O+", "A+", "B+", "AB+"],
  "A-": ["A-", "A+", "AB-", "AB+"],
  "A+": ["A+", "AB+"],
  "B-": ["B-", "B+", "AB-", "AB+"],
  "B+": ["B+", "AB+"],
  "AB-": ["AB-", "AB+"],
  "AB+": ["AB+"],
};

function calculateReadiness(type: ProfileType, form: IntakeFormState) {
  const age = Number(form.age);
  const travelWindow = Number(form.travelWindow);
  const urgencyBoost = form.urgency === "critical" ? 16 : form.urgency === "elevated" ? 9 : 4;
  const hlaBoost = form.hlaMarkers.trim().length > 4 ? 9 : 2;
  const hospitalBoost = form.hospital.trim().length > 2 ? 7 : 0;
  const travelBoost = travelWindow <= 3 ? 12 : travelWindow <= 6 ? 8 : 4;
  const ageBoost = age >= 18 && age <= 65 ? 8 : age > 65 ? 4 : 2;
  const donorAdjustment = type === "donor" ? 3 : 6;

  return Math.min(98, 48 + urgencyBoost + hlaBoost + hospitalBoost + travelBoost + ageBoost + donorAdjustment);
}

function parseMarkers(markers: string) {
  return markers
    .split(/[,\s]+/)
    .map((marker) => marker.trim().toUpperCase())
    .filter(Boolean);
}

function calculateCompatibility(donor: IntakeFormState, recipient: IntakeFormState) {
  const donorMarkers = parseMarkers(donor.hlaMarkers);
  const recipientMarkers = parseMarkers(recipient.hlaMarkers);
  const overlap = donorMarkers.filter((marker) => recipientMarkers.includes(marker)).length;
  const maxMarkers = Math.max(donorMarkers.length, recipientMarkers.length, 1);
  const hlaScore = Math.round((overlap / maxMarkers) * 18);
  const sameOrgan = donor.organType === recipient.organType;
  const bloodCompatible = bloodCompatibility[donor.bloodGroup]?.includes(recipient.bloodGroup) ?? false;
  const sameCity = donor.city.trim().toLowerCase() === recipient.city.trim().toLowerCase();
  const sameHospital = donor.hospital.trim().toLowerCase() === recipient.hospital.trim().toLowerCase();
  const routeScore = sameHospital ? 16 : sameCity ? 12 : Math.min(Number(donor.travelWindow), Number(recipient.travelWindow)) <= 6 ? 8 : 4;
  const urgencyScore = recipient.urgency === "critical" ? 10 : recipient.urgency === "elevated" ? 7 : 4;

  const factors: CompatibilityFactor[] = [
    {
      label: "Blood group",
      score: bloodCompatible ? 24 : 0,
      detail: bloodCompatible ? `${donor.bloodGroup} donor can support ${recipient.bloodGroup}` : "Blood groups are not compatible",
    },
    {
      label: "Organ type",
      score: sameOrgan ? 22 : 0,
      detail: sameOrgan ? `Both profiles require ${donor.organType}` : `${donor.organType || "Donor organ"} does not match ${recipient.organType || "recipient need"}`,
    },
    {
      label: "HLA marker overlap",
      score: hlaScore,
      detail: overlap > 0 ? `${overlap} shared marker${overlap === 1 ? "" : "s"} detected` : "No shared HLA markers entered",
    },
    {
      label: "Route viability",
      score: routeScore,
      detail: sameHospital ? "Same hospital network" : sameCity ? "Same city or region" : "Transport window is usable but less direct",
    },
    {
      label: "Urgency priority",
      score: urgencyScore,
      detail: `Recipient urgency is ${recipient.urgency}`,
    },
    {
      label: "Hospital verification",
      score: donor.hospital && recipient.hospital ? 10 : 0,
      detail: donor.hospital && recipient.hospital ? "Both profiles include hospital details" : "Hospital details missing",
    },
  ];

  return {
    factors,
    score: Math.min(100, factors.reduce((sum, factor) => sum + factor.score, 0)),
  };
}

function FieldLabel({ children, htmlFor }: { children: React.ReactNode; htmlFor: string }) {
  return (
    <label htmlFor={htmlFor} className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#EAE0CF]/64">
      {children}
    </label>
  );
}

function inputClass() {
  return "mt-2 h-12 w-full rounded-2xl border border-white/10 bg-[#050816]/70 px-4 text-sm font-semibold text-white outline-none transition placeholder:text-[#EAE0CF]/32 focus:border-[#EAE0CF]/55 focus:bg-[#050816]";
}

export function IntakeForm() {
  const [profileType, setProfileType] = useState<ProfileType>("donor");
  const [donorForm, setDonorForm] = useState<IntakeFormState>(initialState);
  const [recipientForm, setRecipientForm] = useState<IntakeFormState>(initialState);
  const [savedProfiles, setSavedProfiles] = useState<Record<ProfileType, boolean>>({ donor: false, recipient: false });
  const [compatibilityChecked, setCompatibilityChecked] = useState(false);

  const form = profileType === "donor" ? donorForm : recipientForm;
  const score = useMemo(() => calculateReadiness(profileType, form), [form, profileType]);
  const compatibility = useMemo(() => calculateCompatibility(donorForm, recipientForm), [donorForm, recipientForm]);
  const readiness = score >= 86 ? "High profile readiness" : score >= 72 ? "Strong review candidate" : "Needs coordinator review";
  const bothSaved = savedProfiles.donor && savedProfiles.recipient;

  function updateField<K extends keyof IntakeFormState>(key: K, value: IntakeFormState[K]) {
    const setter = profileType === "donor" ? setDonorForm : setRecipientForm;
    setter((current) => ({ ...current, [key]: value }));
    setSavedProfiles((current) => ({ ...current, [profileType]: false }));
    setCompatibilityChecked(false);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSavedProfiles((current) => ({ ...current, [profileType]: true }));
    setCompatibilityChecked(false);
  }

  return (
    <section id="registration" className="relative px-5 py-24 sm:px-6 lg:px-8">
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_15%_15%,rgba(234,224,207,0.12),transparent_28%),radial-gradient(circle_at_85%_70%,rgba(114,136,174,0.18),transparent_34%)]" />
      <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr] lg:items-start">
        <div>
          <p className="text-sm font-extrabold uppercase tracking-[0.28em] text-[#EAE0CF]/70">Secure Intake</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Enter separate donor and recipient details
          </h2>
          <p className="mt-5 text-base leading-8 text-[#EAE0CF]/68">
            Save one donor profile and one recipient profile. The compatibility score is calculated only after both sides have their own data.
          </p>
          <div className="mt-8 grid gap-3">
            {[
              { icon: ShieldCheck, text: "Role-based clinical verification" },
              { icon: LockKeyhole, text: "Separate consent for each profile" },
              { icon: MapPin, text: "Route-aware donor-recipient comparison" },
              { icon: Activity, text: "Compatibility changes with both profiles" },
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.text} className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] p-4 text-sm font-bold text-[#EAE0CF]/76">
                  <Icon className="size-5 shrink-0 text-[#EAE0CF]" aria-hidden="true" />
                  {item.text}
                </div>
              );
            })}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.65 }}
          className="overflow-hidden rounded-[2rem] border border-white/10 bg-white/[0.045] shadow-2xl shadow-black/25 backdrop-blur-xl"
        >
          <div className="grid grid-cols-2 border-b border-white/10 bg-[#050816]/50 p-2">
            {[
              { type: "donor" as const, label: "Donor", icon: HeartHandshake },
              { type: "recipient" as const, label: "Recipient", icon: UsersRound },
            ].map((tab) => {
              const Icon = tab.icon;
              const active = profileType === tab.type;

              return (
                <button
                  key={tab.type}
                  type="button"
                  onClick={() => setProfileType(tab.type)}
                  className={`flex items-center justify-center gap-2 rounded-2xl px-4 py-3 text-sm font-extrabold transition ${
                    active ? "bg-[#EAE0CF] text-[#111844]" : "text-[#EAE0CF]/68 hover:bg-white/[0.07] hover:text-white"
                  }`}
                >
                  <Icon className="size-4" aria-hidden="true" />
                  {tab.label}
                  {savedProfiles[tab.type] ? <CheckCircle2 className="size-4" aria-label={`${tab.label} saved`} /> : null}
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} className="grid gap-5 p-5 sm:p-7">
            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <FieldLabel htmlFor="fullName">Full name</FieldLabel>
                <input
                  id="fullName"
                  required
                  value={form.fullName}
                  onChange={(event) => updateField("fullName", event.target.value)}
                  className={inputClass()}
                  placeholder={profileType === "donor" ? "Donor name" : "Recipient name"}
                />
              </div>

              <div>
                <FieldLabel htmlFor="age">Age</FieldLabel>
                <input
                  id="age"
                  required
                  min="1"
                  max="110"
                  type="number"
                  value={form.age}
                  onChange={(event) => updateField("age", event.target.value)}
                  className={inputClass()}
                  placeholder="42"
                />
              </div>

              <div>
                <FieldLabel htmlFor="bloodGroup">Blood group</FieldLabel>
                <select
                  id="bloodGroup"
                  required
                  value={form.bloodGroup}
                  onChange={(event) => updateField("bloodGroup", event.target.value)}
                  className={inputClass()}
                >
                  <option value="">Select blood group</option>
                  {bloodGroups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <FieldLabel htmlFor="organType">{profileType === "donor" ? "Available organ" : "Required organ"}</FieldLabel>
                <select
                  id="organType"
                  required
                  value={form.organType}
                  onChange={(event) => updateField("organType", event.target.value)}
                  className={inputClass()}
                >
                  <option value="">Select organ</option>
                  {organTypes.map((organ) => (
                    <option key={organ} value={organ}>
                      {organ}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <FieldLabel htmlFor="city">City or region</FieldLabel>
                <input
                  id="city"
                  required
                  value={form.city}
                  onChange={(event) => updateField("city", event.target.value)}
                  className={inputClass()}
                  placeholder="Mumbai"
                />
              </div>

              <div>
                <FieldLabel htmlFor="hospital">{profileType === "donor" ? "Retrieval hospital" : "Transplant hospital"}</FieldLabel>
                <input
                  id="hospital"
                  required
                  value={form.hospital}
                  onChange={(event) => updateField("hospital", event.target.value)}
                  className={inputClass()}
                  placeholder="City Transplant Center"
                />
              </div>

              <div>
                <FieldLabel htmlFor="contact">Coordinator contact</FieldLabel>
                <input
                  id="contact"
                  required
                  value={form.contact}
                  onChange={(event) => updateField("contact", event.target.value)}
                  className={inputClass()}
                  placeholder="+91 98765 43210"
                />
              </div>

              <div>
                <FieldLabel htmlFor="hlaMarkers">HLA markers</FieldLabel>
                <input
                  id="hlaMarkers"
                  required
                  value={form.hlaMarkers}
                  onChange={(event) => updateField("hlaMarkers", event.target.value)}
                  className={inputClass()}
                  placeholder="A2, B44, DR4"
                />
              </div>

              <div>
                <FieldLabel htmlFor="urgency">{profileType === "donor" ? "Availability" : "Urgency"}</FieldLabel>
                <select
                  id="urgency"
                  required
                  value={form.urgency}
                  onChange={(event) => updateField("urgency", event.target.value)}
                  className={inputClass()}
                >
                  {urgencyLevels.map((level) => (
                    <option key={level.value} value={level.value}>
                      {level.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <FieldLabel htmlFor="travelWindow">Travel window</FieldLabel>
                <select
                  id="travelWindow"
                  required
                  value={form.travelWindow}
                  onChange={(event) => updateField("travelWindow", event.target.value)}
                  className={inputClass()}
                >
                  <option value="3">Under 3 hours</option>
                  <option value="6">Under 6 hours</option>
                  <option value="12">Under 12 hours</option>
                </select>
              </div>
            </div>

            <div>
              <FieldLabel htmlFor="notes">Clinical notes</FieldLabel>
              <textarea
                id="notes"
                value={form.notes}
                onChange={(event) => updateField("notes", event.target.value)}
                className="mt-2 min-h-28 w-full resize-y rounded-2xl border border-white/10 bg-[#050816]/70 px-4 py-3 text-sm font-semibold leading-7 text-white outline-none transition placeholder:text-[#EAE0CF]/32 focus:border-[#EAE0CF]/55"
                placeholder={profileType === "donor" ? "Organ condition, retrieval constraints, known risks" : "Waitlist status, constraints, known contraindications"}
              />
            </div>

            <label className="flex gap-3 rounded-2xl border border-white/10 bg-[#050816]/52 p-4 text-sm leading-6 text-[#EAE0CF]/70">
              <input
                required
                type="checkbox"
                checked={form.consent}
                onChange={(event) => updateField("consent", event.target.checked)}
                className="mt-1 size-4 rounded border-white/20 accent-[#EAE0CF]"
              />
              I confirm consent to process this {profileType} profile for readiness scoring, compatibility comparison, and hospital verification.
            </label>

            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#EAE0CF] px-6 py-4 text-sm font-extrabold text-[#111844] shadow-xl shadow-[#EAE0CF]/10 transition hover:-translate-y-1 hover:bg-white"
            >
              Save {profileType === "donor" ? "Donor" : "Recipient"} Profile
              <ArrowRight className="size-4" aria-hidden="true" />
            </button>
          </form>

          <div className="border-t border-white/10 bg-[#050816]/55 p-5 sm:p-7">
            <div className="grid gap-4 lg:grid-cols-[0.7fr_1.3fr] lg:items-center">
              <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 text-center">
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#EAE0CF]/58">Profile readiness</p>
                <p className="mt-3 text-5xl font-extrabold text-white">{savedProfiles[profileType] ? `${score}%` : "--"}</p>
                <p className="mt-2 text-sm font-bold text-[#EAE0CF]/64">{savedProfiles[profileType] ? readiness : `Save ${profileType} profile`}</p>
              </div>

              <div className="grid gap-3">
                {[
                  { label: "Donor node", value: savedProfiles.donor ? `DONOR-${donorForm.bloodGroup}-${donorForm.organType}` : "Not saved" },
                  { label: "Recipient node", value: savedProfiles.recipient ? `RECIPIENT-${recipientForm.bloodGroup}-${recipientForm.organType}` : "Not saved" },
                  { label: "Next action", value: bothSaved ? "Ready to check compatibility" : "Save both profiles first" },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <span className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#EAE0CF]/50">{item.label}</span>
                    <span className="text-right text-sm font-bold text-white">{item.value}</span>
                  </div>
                ))}
                <div className="flex items-center gap-3 rounded-2xl border border-[#7288AE]/20 bg-[#7288AE]/10 p-4 text-sm font-bold text-[#EAE0CF]/72">
                  <Hospital className="size-5 shrink-0" aria-hidden="true" />
                  Demo mode: donor and recipient details remain local in this browser session.
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-white/10 bg-[#111844]/35 p-5 sm:p-7">
            <div className="grid gap-5 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#EAE0CF]/58">Donor-recipient compatibility</p>
                <p className="mt-3 text-5xl font-extrabold text-white">{compatibilityChecked ? `${compatibility.score}%` : "--"}</p>
                <p className="mt-2 text-sm leading-6 text-[#EAE0CF]/64">
                  {compatibilityChecked
                    ? "This score is calculated from the donor and recipient data you entered."
                    : "Save both profiles, then run the pair comparison."}
                </p>
                <button
                  type="button"
                  disabled={!bothSaved}
                  onClick={() => setCompatibilityChecked(true)}
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#EAE0CF] px-5 py-3 text-sm font-extrabold text-[#111844] transition hover:-translate-y-1 hover:bg-white disabled:cursor-not-allowed disabled:opacity-45 disabled:hover:translate-y-0"
                >
                  Check Compatibility Score
                  <ArrowRight className="size-4" aria-hidden="true" />
                </button>
              </div>
              <div className="grid gap-3">
                {compatibility.factors.map((factor) => (
                  <div key={factor.label} className="grid gap-2 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="grid grid-cols-[1fr_auto] items-center gap-3">
                      <span className="text-sm font-bold text-white">{factor.label}</span>
                      <span className="rounded-full bg-[#EAE0CF]/10 px-3 py-1 text-xs font-extrabold text-[#EAE0CF]">
                        +{compatibilityChecked ? factor.score : "--"}
                      </span>
                    </div>
                    <p className="text-xs leading-5 text-[#EAE0CF]/56">{compatibilityChecked ? factor.detail : "Waiting for pair comparison"}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
