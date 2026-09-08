export const CLINIC = {
  name: "PetCare",
  whatsapp: "918890567769",
  phoneDisplay: "+91 88905 67769",
  fee: 299,
  urgentFee: 399,
} as const;

export const DOCTOR = {
  name: "Dr. Ravi Gurjar",
  qualification: "BVSc & AH, MVSc (Veterinary Medicine)",
  experience: "8+ years",
  city: "Bhopal, Madhya Pradesh",
  languages: "Hindi, English",
  mode: "Online video consultation",
  specialities: [
    "Dogs & Cats",
    "Preventive Pet Care",
    "Vaccination & Deworming",
    "Skin & Allergy Conditions",
    "Digestive & Nutritional Issues",
    "General Veterinary Consultation",
  ],
} as const;

export type Slot = {
  id: string;
  label: string;
  note: string;
  price: number;
  urgent: boolean;
};

/** Current time in India (IST), regardless of the visitor's device timezone. */
export function nowInIndia(): Date {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60_000;
  return new Date(utc + 5.5 * 60 * 60_000);
}

function formatIST(d: Date) {
  let h = d.getHours();
  const m = d.getMinutes().toString().padStart(2, "0");
  const suffix = h >= 12 ? "PM" : "AM";
  h = h % 12 === 0 ? 12 : h % 12;
  return `${h}:${m} ${suffix}`;
}

/**
 * Builds the live slot list: one priority slot (within 5 minutes, +Rs 100)
 * followed by seven upcoming 15-minute slots based on the current IST clock.
 */
export function buildSlots(reference: Date = nowInIndia()): Slot[] {
  const urgent: Slot = {
    id: "urgent",
    label: "Within 5 minutes",
    note: "Priority connect",
    price: CLINIC.urgentFee,
    urgent: true,
  };

  const slots: Slot[] = [urgent];
  const cursor = new Date(reference);
  cursor.setSeconds(0, 0);
  // First normal slot starts at least 10 minutes from now, rounded to :00/:15/:30/:45
  cursor.setMinutes(cursor.getMinutes() + 10);
  cursor.setMinutes(Math.ceil(cursor.getMinutes() / 15) * 15);

  for (let i = 0; i < 7; i++) {
    const next = new Date(cursor.getTime() + i * 15 * 60_000);
    const sameDay = next.getDate() === reference.getDate();
    slots.push({
      id: `slot-${i}`,
      label: formatIST(next),
      note: sameDay ? "Today" : "Tomorrow",
      price: CLINIC.fee,
      urgent: false,
    });
  }

  return slots;
}

export type BookingDetails = {
  petName: string;
  petType: string;
  petBreed: string;
  petAge: string;
  petGender: string;
  concern: string;
  parentName: string;
  parentPhone: string;
  parentCity: string;
  slot: Slot;
  price?: number;
  bookingType?: string;
  trial?: boolean;
};

export function buildWhatsAppUrl(b: BookingDetails) {
  const lines = [
    `*New Appointment Request — ${CLINIC.name}*`,
    "",
    `Doctor: ${DOCTOR.name}`,
    `Slot: ${b.slot.urgent ? "Within 5 minutes (priority)" : b.slot.label + " IST"}`,
    `Booking type: ${b.bookingType || (b.slot.urgent ? "Instant 5-minute" : "Regular")}`,
    `Listed price: Rs ${b.price ?? (b.slot.urgent ? 150 : 100)}`,
    "",
    "*IMPORTANT — MANUAL MOBILE VERIFICATION*",
    `Customer mobile: ${b.parentPhone}`,
    "Please check the database/Excel manually for this mobile number.",
    "• If this number has NOT been used before: first appointment is FREE; do NOT send a payment QR; connect/confirm the customer directly.",
    "• If this number was used before: appointment = Rs 99 + Rs 1 platform fee.",
    `• If instant 5-minute priority is selected for a returning customer: add Rs 49.`,
    "• For a returning customer, send the payment QR and make the booking/payment entry in the records.",
    "",
    "*Pet details*",
    `Name: ${b.petName}`,
    `Type: ${b.petType}`,
    `Breed: ${b.petBreed || "-"}`,
    `Age: ${b.petAge || "-"}`,
    `Gender: ${b.petGender || "-"}`,
    `Concern: ${b.concern}`,
    "",
    "*Pet parent details*",
    `Name: ${b.parentName}`,
    `Phone: ${b.parentPhone}`,
    `City: ${b.parentCity || "-"}`,
  ];
  return `https://wa.me/${CLINIC.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
}
