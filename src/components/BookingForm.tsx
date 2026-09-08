import { buildSlots, buildWhatsAppUrl, CLINIC, DOCTOR, nowInIndia, type Slot } from "@/lib/booking";
import { useEffect, useMemo, useState } from "react";
import { z } from "zod";

const schema = z.object({
  petName: z.string().trim().min(1, "Pet name is required").max(60),
  petType: z.string().trim().min(1, "Choose a pet type").max(60),
  petBreed: z.string().trim().max(60),
  petAge: z.string().trim().max(30),
  petGender: z.string().trim().max(20),
  concern: z.string().trim().min(3, "Tell us the concern").max(600),
  parentName: z.string().trim().min(1, "Your name is required").max(80),
  parentPhone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  parentCity: z.string().trim().max(60),
  petTypeOther: z.string().trim().max(60).optional().default(""),
});

const petTypes = [
  { value: "Dog", label: "Dog" },
  { value: "Cat", label: "Cat" },
  { value: "Bird", label: "Bird" },
  { value: "Rabbit", label: "Rabbit" },
  { value: "Hamster", label: "Hamster" },
  { value: "Guinea Pig", label: "Guinea pig" },
  { value: "Fish", label: "Fish" },
  { value: "Reptile", label: "Reptile" },
  { value: "Other", label: "Other" },
];

export function BookingForm() {
  const [slots, setSlots] = useState<Slot[]>(() => buildSlots());
  const [selected, setSelected] = useState<string>("urgent");
  const [selectedPet, setSelectedPet] = useState("Dog");
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [clock, setClock] = useState<string>("");
  const [parentPhone, setParentPhone] = useState("");

  useEffect(() => {
    const tick = () => {
      setSlots(buildSlots());
      const d = nowInIndia();
      setClock(
        `${d.getHours().toString().padStart(2, "0")}:${d.getMinutes().toString().padStart(2, "0")} IST`,
      );
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  const slot = useMemo(() => slots.find((s) => s.id === selected) ?? slots[0]!, [slots, selected]);
  const instantExtra = slot?.urgent ? 49 : 0;
  const appointmentFee = 99;
  const platformFee = 1;
  const displayedTotal = appointmentFee + platformFee + instantExtra;

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = schema.safeParse(data);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) next[String(issue.path[0])] = issue.message;
      setErrors(next);
      return;
    }

    if (parsed.data.petType === "Other" && !parsed.data.petTypeOther) {
      setErrors({ petTypeOther: "Please enter your pet type." });
      return;
    }

    setErrors({});
    const petType =
      parsed.data.petType === "Other" ? parsed.data.petTypeOther : parsed.data.petType;
    setParentPhone(parsed.data.parentPhone);
    const whatsappUrl = buildWhatsAppUrl({
      ...parsed.data,
      petType,
      slot,
      price: displayedTotal,
      bookingType: slot.urgent ? "Instant 5-minute" : "Regular",
    });
    window.location.href = whatsappUrl;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
      <div className="space-y-6">
        <fieldset className="space-y-3.5">
          <legend className="mb-1 flex items-center gap-2 text-sm font-bold tracking-wide text-primary uppercase">
            1. Pet details
          </legend>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Pet name" error={errors.petName}>
              <input name="petName" className="field-input" placeholder="Bruno" maxLength={60} />
            </Field>
            <Field label="Pet type" error={errors.petType}>
              <select
                name="petType"
                className="field-input"
                value={selectedPet}
                onChange={(event) => {
                  setSelectedPet(event.target.value);
                  setErrors((prev) => ({ ...prev, petType: "", petTypeOther: "" }));
                }}
              >
                {petTypes.map((pet) => (
                  <option key={pet.value} value={pet.value}>
                    {pet.label}
                  </option>
                ))}
              </select>
            </Field>
          </div>

          <div>
            {selectedPet === "Other" && (
              <div className="mt-3 rounded-2xl border border-primary/20 bg-primary/5 p-4">
                <label className="block text-sm font-medium">
                  Enter your pet type
                  <input
                    name="petTypeOther"
                    className="field-input mt-2"
                    placeholder="e.g. Turtle, Ferret, Exotic bird"
                    maxLength={60}
                    autoFocus
                  />
                </label>
                {errors.petTypeOther && (
                  <span className="mt-1 block text-xs text-destructive">{errors.petTypeOther}</span>
                )}
              </div>
            )}
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Breed (optional)">
              <input
                name="petBreed"
                className="field-input"
                placeholder="Labrador / Indie / Persian"
                maxLength={60}
              />
            </Field>
            <Field label="Age (optional)">
              <input name="petAge" className="field-input" placeholder="2 years" maxLength={30} />
            </Field>
            <Field label="Gender">
              <select name="petGender" className="field-input" defaultValue="Male">
                <option>Male</option>
                <option>Female</option>
              </select>
            </Field>
          </div>

          <Field label="What is the concern?" error={errors.concern}>
            <textarea
              name="concern"
              rows={4}
              maxLength={600}
              className="field-input"
              placeholder="Itching and hair fall since 4 days, eating less..."
            />
          </Field>
        </fieldset>

        <fieldset className="space-y-3.5">
          <legend className="mb-1 text-sm font-bold tracking-wide text-primary uppercase">
            2. Pet parent details
          </legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Your name" error={errors.parentName}>
              <input
                name="parentName"
                className="field-input"
                placeholder="Your full name"
                maxLength={80}
              />
            </Field>
            <Field label="WhatsApp number" error={errors.parentPhone}>
              <input
                name="parentPhone"
                inputMode="numeric"
                maxLength={10}
                className="field-input"
                placeholder="10-digit mobile"
                value={parentPhone}
                onChange={(event) => setParentPhone(event.target.value.replace(/\D/g, "").slice(0, 10))}
              />
            </Field>
            <Field label="City">
              <input
                name="parentCity"
                className="field-input"
                placeholder="Bhopal"
                maxLength={60}
              />
            </Field>
          </div>
        </fieldset>

        <div className="space-y-2">
          <div className="rounded-2xl border border-accent/40 bg-accent/15 px-4 py-3 text-sm">
            <span className="font-bold text-accent-foreground">🎁 First appointment FREE</span>
            <p className="mt-0.5 text-muted-foreground">We verify your mobile number manually on WhatsApp. If this is your first appointment through this number, you pay ₹0.</p>
          </div>
          <div className="rounded-2xl border border-primary/15 bg-primary/5 px-4 py-3 text-sm">
            <span className="font-semibold">💯 100% refund guarantee for first-time customers</span>
            <p className="mt-0.5 text-muted-foreground">If any payment is taken before verification and this mobile number is confirmed as first-time, 100% of that payment will be refunded.</p>
          </div>
        </div>
      </div>

      <div className="space-y-3.5">
        <div>
          <h3 className="text-sm font-bold tracking-wide text-primary uppercase">
            3. Choose your time
          </h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Live slots for today {clock ? `· ${clock}` : ""}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {slots.map((s) => {
            const active = s.id === slot?.id;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelected(s.id)}
                className={`rounded-2xl border p-4 text-left transition ${active ? "border-primary bg-primary/8 shadow-soft" : "border-border bg-card hover:border-primary/40"}`}
              >
                <span className="block text-sm font-bold">{s.label}</span>
                <span
                  className={`mt-0.5 block text-xs ${s.urgent ? "font-semibold text-urgent" : "text-muted-foreground"}`}
                >
                  {s.urgent ? "First-time free / returning +₹49" : s.note}
                </span>
                <span className="mt-2 block text-sm font-bold text-primary">{s.urgent ? "₹150*" : "₹100*"}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-primary/15 bg-primary/5 p-5 text-sm">
          <div className="flex justify-between">
            <span className="text-muted-foreground">Doctor</span>
            <span className="font-semibold">{DOCTOR.name}</span>
          </div>
          <div className="mt-2 flex justify-between">
            <span className="text-muted-foreground">Slot</span>
            <span className="font-semibold">{slot?.label}</span>
          </div>
          <div className="mt-2.5 space-y-2 border-t border-border pt-3 text-sm">
            <div className="flex justify-between"><span className="text-muted-foreground">Appointment</span><span>₹{appointmentFee}</span></div>
            <div className="flex justify-between"><span className="text-muted-foreground">Platform fee</span><span>₹{platformFee}</span></div>
            {instantExtra > 0 && <div className="flex justify-between"><span className="text-muted-foreground">5-minute priority</span><span>₹49</span></div>}
            <div className="flex justify-between border-t border-border pt-3"><span className="font-semibold">Listed price*</span><span className="font-display text-2xl text-primary">₹{displayedTotal}</span></div>
          </div>
        </div>

        <button type="submit" className="btn-base btn-primary w-full py-4 text-base">
          Proceed to WhatsApp
        </button>
      </div>
    </form>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block space-y-1.5">
      <span className="text-sm font-medium text-foreground">{label}</span>
      {children}
      {error ? <span className="block text-xs text-destructive">{error}</span> : null}
    </label>
  );
}
