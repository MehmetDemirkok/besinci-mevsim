"use client";

import { useMemo, useState, type FormEvent } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { BrandImage } from "@/components/ui/BrandImage";
import { Reveal } from "@/components/motion/Reveal";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { fleet } from "@/data/fleet";
import { siteConfig, telHref, whatsappHref } from "@/lib/site";
import { composeTransferMessage } from "@/lib/transfer-request";
import { useLanguage } from "@/i18n/LanguageProvider";

const inputClassName =
  "mt-2 w-full border border-line-strong bg-void/40 px-4 py-3 text-base text-mist placeholder:text-mist-muted/70";
const selectClassName = `${inputClassName} appearance-none pr-10`;

export function TransferRequestPage() {
  const { t } = useLanguage();
  const page = t.transferRequest;
  const { whatsapp, email, phone } = siteConfig.contact;

  const [direction, setDirection] = useState(page.directions[0]?.id ?? "");
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [passengers, setPassengers] = useState("1");
  const [vehicle, setVehicle] = useState("");
  const [flight, setFlight] = useState("");
  const [name, setName] = useState("");
  const [phoneValue, setPhoneValue] = useState("");
  const [emailValue, setEmailValue] = useState("");
  const [notes, setNotes] = useState("");

  const directionLabel =
    page.directions.find((item) => item.id === direction)?.label ?? direction;
  const vehicleLabel = vehicle || page.vehicleAny;

  const message = useMemo(
    () =>
      composeTransferMessage(page, {
        directionLabel,
        from,
        to,
        date,
        time,
        passengers,
        vehicle: vehicleLabel,
        flight,
        name,
        phone: phoneValue,
        email: emailValue,
        notes,
      }),
    [
      page,
      directionLabel,
      from,
      to,
      date,
      time,
      passengers,
      vehicleLabel,
      flight,
      name,
      phoneValue,
      emailValue,
      notes,
    ],
  );

  const mailtoHref = email
    ? `mailto:${email}?subject=${encodeURIComponent(page.emailSubject)}&body=${encodeURIComponent(message)}`
    : undefined;

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (whatsapp) {
      window.open(whatsappHref(whatsapp, message), "_blank", "noopener,noreferrer");
    } else if (mailtoHref) {
      window.location.href = mailtoHref;
    }
  };

  return (
    <main id="main">
      <section className="relative min-h-[64svh] overflow-hidden on-media">
        <BrandImage
          src="/images/services/airport.png"
          alt={page.imageAlt}
          atmosphere="city"
          priority
          className="absolute inset-0 h-full w-full"
          sizes="100vw"
          imageClassName="object-cover object-center"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,16,20,0.58)_0%,rgba(7,16,20,0.32)_38%,rgba(7,16,20,0.88)_78%,rgba(7,16,20,0.98)_100%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_80%_20%,rgba(24,187,208,0.14),transparent_42%)]" />

        <div className="relative z-10 mx-auto flex min-h-[64svh] max-w-[1440px] flex-col justify-end safe-px pb-[max(3.5rem,calc(1.25rem+env(safe-area-inset-bottom)))] pt-[calc(8.5rem+env(safe-area-inset-top))] md:px-8 md:pb-16 lg:px-10">
          <nav aria-label={page.breadcrumb} className="text-sm tracking-[0.06em] text-mist-muted">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link href="/" className="transition-colors hover:text-mist">
                  {t.servicePage.back}
                </Link>
              </li>
              <li aria-hidden className="text-mist-muted/50">
                /
              </li>
              <li className="text-mist">{t.nav.transferRequest}</li>
            </ol>
          </nav>

          <p className="mt-8 text-eyebrow text-gold">{page.eyebrow}</p>
          <h1 className="mt-4 max-w-3xl text-display-sm text-mist">
            {page.titleLine1}
            <br />
            {page.titleLine2}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-mist-muted md:text-lg">
            {page.lead}
          </p>
        </div>
      </section>

      <section className="relative bg-void py-16 md:py-24">
        <div className="mx-auto grid max-w-[1440px] gap-12 safe-px md:gap-16 md:px-8 lg:grid-cols-12 lg:px-10">
          <Reveal className="lg:col-span-5">
            <p className="text-eyebrow text-cyan">{page.stepsLabel}</p>
            <ol className="mt-6 space-y-0 border-t border-line">
              {page.steps.map((step, index) => (
                <li key={step.title} className="flex gap-4 border-b border-line py-5">
                  <span className="text-eyebrow text-mist-soft">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span>
                    <span className="block text-base font-medium tracking-tight text-mist">
                      {step.title}
                    </span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-mist-muted">
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>

            <p className="mt-8 max-w-sm text-sm leading-relaxed text-mist-muted">
              {page.responseNote}
            </p>

            {phone || whatsapp ? (
              <div className="mt-8 border-t border-line pt-8">
                <p className="text-eyebrow text-mist-muted">{page.directLabel}</p>
                <div className="mt-4 flex flex-col items-start gap-3">
                  {whatsapp ? (
                    <a
                      href={whatsappHref(whatsapp)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-2 border border-cyan/40 bg-cyan/10 px-5 py-3 text-sm tracking-[0.1em] text-mist transition-colors hover:border-cyan hover:bg-cyan hover:text-void"
                    >
                      <WhatsAppIcon className="h-4 w-4" />
                      {t.contact.whatsappCta}
                    </a>
                  ) : null}
                  {phone ? (
                    <a
                      href={telHref(phone)}
                      className="inline-flex min-h-11 items-center text-base font-medium tracking-tight text-mist transition-colors hover:text-cyan"
                    >
                      {phone}
                    </a>
                  ) : null}
                </div>
              </div>
            ) : null}
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7" y={24}>
            <div className="border-t border-line pt-8 lg:border-t-0 lg:border-l lg:pl-10 lg:pt-0 xl:pl-14">
              <p className="text-eyebrow text-gold">{page.formEyebrow}</p>

              {whatsapp || email ? (
                <form className="mt-6" onSubmit={handleSubmit}>
                  <label className="block text-sm text-mist-muted">
                    {page.directionLabel}
                    <div className="relative">
                      <select
                        required
                        value={direction}
                        onChange={(event) => setDirection(event.target.value)}
                        className={selectClassName}
                      >
                        {page.directions.map((item) => (
                          <option key={item.id} value={item.id} className="bg-ink text-mist">
                            {item.label}
                          </option>
                        ))}
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-muted"
                        aria-hidden
                      />
                    </div>
                  </label>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm text-mist-muted">
                      {page.fromLabel}
                      <input
                        required
                        name="from"
                        value={from}
                        onChange={(event) => setFrom(event.target.value)}
                        placeholder={page.fromPlaceholder}
                        className={inputClassName}
                      />
                    </label>
                    <label className="block text-sm text-mist-muted">
                      {page.toLabel}
                      <input
                        required
                        name="to"
                        value={to}
                        onChange={(event) => setTo(event.target.value)}
                        placeholder={page.toPlaceholder}
                        className={inputClassName}
                      />
                    </label>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm text-mist-muted">
                      {page.dateLabel}
                      <input
                        required
                        type="date"
                        name="date"
                        value={date}
                        onChange={(event) => setDate(event.target.value)}
                        className={inputClassName}
                      />
                    </label>
                    <label className="block text-sm text-mist-muted">
                      {page.timeLabel}
                      <input
                        required
                        type="time"
                        name="time"
                        value={time}
                        onChange={(event) => setTime(event.target.value)}
                        className={inputClassName}
                      />
                    </label>
                  </div>

                  <div className="mt-4 grid gap-4 sm:grid-cols-2">
                    <label className="block text-sm text-mist-muted">
                      {page.passengersLabel}
                      <input
                        required
                        type="number"
                        inputMode="numeric"
                        min={1}
                        max={50}
                        name="passengers"
                        value={passengers}
                        onChange={(event) => setPassengers(event.target.value)}
                        className={inputClassName}
                      />
                    </label>
                    <label className="block text-sm text-mist-muted">
                      {page.vehicleLabel}
                      <div className="relative">
                        <select
                          value={vehicle}
                          onChange={(event) => setVehicle(event.target.value)}
                          className={selectClassName}
                        >
                          <option value="" className="bg-ink text-mist">
                            {page.vehicleAny}
                          </option>
                          {fleet.map((item) => (
                            <option key={item.id} value={item.name} className="bg-ink text-mist">
                              {item.name}
                            </option>
                          ))}
                        </select>
                        <ChevronDown
                          className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-mist-muted"
                          aria-hidden
                        />
                      </div>
                    </label>
                  </div>

                  <label className="mt-4 block text-sm text-mist-muted">
                    {page.flightLabel}
                    <input
                      name="flight"
                      value={flight}
                      onChange={(event) => setFlight(event.target.value)}
                      placeholder={page.flightPlaceholder}
                      className={inputClassName}
                    />
                  </label>
                  <p className="mt-2 text-xs leading-relaxed text-mist-muted/80">
                    {page.flightHint}
                  </p>

                  <div className="mt-6 grid gap-4 border-t border-line pt-6 sm:grid-cols-2">
                    <label className="block text-sm text-mist-muted">
                      {page.nameLabel}
                      <input
                        required
                        name="name"
                        autoComplete="name"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        placeholder={page.namePlaceholder}
                        className={inputClassName}
                      />
                    </label>
                    <label className="block text-sm text-mist-muted">
                      {page.phoneLabel}
                      <input
                        required
                        type="tel"
                        name="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        value={phoneValue}
                        onChange={(event) => setPhoneValue(event.target.value)}
                        placeholder={page.phonePlaceholder}
                        className={inputClassName}
                      />
                    </label>
                  </div>

                  <label className="mt-4 block text-sm text-mist-muted">
                    {page.emailLabel}
                    <input
                      type="email"
                      name="email"
                      autoComplete="email"
                      value={emailValue}
                      onChange={(event) => setEmailValue(event.target.value)}
                      placeholder={page.emailPlaceholder}
                      className={inputClassName}
                    />
                  </label>

                  <label className="mt-4 block text-sm text-mist-muted">
                    {page.notesLabel}
                    <textarea
                      name="notes"
                      rows={3}
                      value={notes}
                      onChange={(event) => setNotes(event.target.value)}
                      placeholder={page.notesPlaceholder}
                      className={`${inputClassName} resize-y`}
                    />
                  </label>

                  <button
                    type="submit"
                    className="group mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-mist px-7 py-4 text-sm tracking-[0.1em] text-void transition-colors hover:bg-cyan sm:w-auto"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    {page.submitWhatsapp}
                  </button>

                  <p className="mt-3 text-sm text-mist-muted">{page.formHint}</p>

                  {mailtoHref ? (
                    <p className="mt-5 text-sm text-mist-muted">
                      {page.altEmailHint}{" "}
                      <a
                        href={mailtoHref}
                        className="text-mist underline decoration-mist-muted/40 underline-offset-4 transition-colors hover:text-cyan hover:decoration-cyan"
                      >
                        {page.altEmailCta}
                      </a>
                    </p>
                  ) : null}
                </form>
              ) : (
                <p className="mt-6 text-mist-muted">{page.unavailable}</p>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
