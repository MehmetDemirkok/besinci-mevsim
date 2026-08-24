import type { Dictionary } from "@/i18n/types";

export type TransferRequestValues = {
  directionLabel: string;
  from: string;
  to: string;
  date: string;
  time: string;
  passengers: string;
  vehicle: string;
  flight: string;
  name: string;
  phone: string;
  email: string;
  notes: string;
};

export function composeTransferMessage(
  t: Dictionary["transferRequest"],
  values: TransferRequestValues,
): string {
  const lines = [
    t.messageTitle,
    "",
    `${t.directionLabel}: ${values.directionLabel}`,
    `${t.fromLabel}: ${values.from}`,
    `${t.toLabel}: ${values.to}`,
    `${t.dateLabel}: ${values.date}`,
    `${t.timeLabel}: ${values.time}`,
    `${t.passengersLabel}: ${values.passengers}`,
    `${t.vehicleLabel}: ${values.vehicle}`,
    values.flight ? `${t.flightLabel}: ${values.flight}` : "",
    "",
    `${t.nameLabel}: ${values.name}`,
    `${t.phoneLabel}: ${values.phone}`,
    values.email ? `${t.emailLabel}: ${values.email}` : "",
    values.notes ? `${t.notesLabel}: ${values.notes}` : "",
  ].filter((line) => line !== "");

  return lines.join("\n");
}
