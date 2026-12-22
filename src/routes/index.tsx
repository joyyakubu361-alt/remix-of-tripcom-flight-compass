import { useState, useEffect, useRef, Fragment, type FormEvent } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Clock3,
  CircleDollarSign,
  Luggage,
  Leaf,
  LoaderCircle,
  Plane,
  Search,
  ShieldCheck,
} from "lucide-react";

import tripComLogo from "@/assets/trip-com-logo.png.asset.json";
import flightHero from "@/assets/flight-lookup-hero.jpg";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { lookupDemoFlight, type FlightTicket, type FlightLegInfo } from "@/lib/flight-tracking";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Flight tracker | Trip.com" },
      {
        name: "description",
        content: "Look up your Trip.com flight itinerary with a booking tracking number.",
      },
      { property: "og:title", content: "Flight tracker | Trip.com" },
      {
        property: "og:description",
        content: "Find your flight itinerary and review the details for your trip.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: FlightTrackerPage,
});

function FlightTrackerPage() {
  const [trackingNumber, setTrackingNumber] = useState("");
  const [ticket, setTicket] = useState<FlightTicket | null>(null);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const lookupTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (lookupTimer.current !== null) clearTimeout(lookupTimer.current);
  }, []);

  function submitTrackingNumber(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isLoading) return;
    setError("");
    setIsLoading(true);

    const result = lookupDemoFlight(trackingNumber);
    lookupTimer.current = setTimeout(() => {
      lookupTimer.current = null;
      setIsLoading(false);
      if (!result) {
        setTicket(null);
        setError("We couldn't find that tracking number. Please check it and try again.");
        return;
      }
      setTicket(result);
    }, 800);
  }

  function returnToSearch() {
    setTicket(null);
    setError("");
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <header className="site-header">
        <a className="brand-link" href="https://www.trip.com/" aria-label="Trip.com home">
          <img className="brand-logo" src={tripComLogo.url} alt="Trip.com" width={150} height={37} />
        </a>
        <span className="header-promise">
          <ShieldCheck aria-hidden="true" size={16} />
          Your trip, all in one place
        </span>
      </header>

      {!ticket ? (
        <>
          <section className="flight-hero" aria-labelledby="hero-title">
            <img
              className="flight-hero__photo"
              src={flightHero}
              alt="Airplane waiting at a sunny airport gate"
              width={1536}
              height={1024}
              fetchPriority="high"
            />
            <div className="flight-hero__content">
              <span className="eyebrow"><Plane aria-hidden="true" size={15} /> TRAVEL, MADE EASY</span>
              <h1 id="hero-title">A little closer to takeoff.</h1>
              <p>Your flight details, right when you need them.</p>
            </div>
          </section>

          <section className="lookup-section" aria-labelledby="lookup-title">
            <div className="lookup-intro">
              <div>
                <p className="section-kicker">FLIGHT DETAILS</p>
                <h2 id="lookup-title">Find your trip</h2>
                <p className="lookup-description">Enter your tracking number to view your itinerary.</p>
              </div>
              <span className="secure-note"><ShieldCheck aria-hidden="true" size={16} /> Secure lookup</span>
            </div>

            <form className="lookup-form" onSubmit={submitTrackingNumber} aria-busy={isLoading} noValidate>
              <label className="tracking-field" htmlFor="tracking-number">
                <span>Tracking number</span>
                <span className="tracking-input-wrap">
                  <Search aria-hidden="true" className="tracking-search-icon" size={19} />
                  <Input
                    id="tracking-number"
                    name="tracking-number"
                    autoComplete="off"
                    spellCheck={false}
                    value={trackingNumber}
                    disabled={isLoading}
                    onChange={(event) => {
                      setTrackingNumber(event.target.value);
                      if (error) setError("");
                    }}
                    placeholder="Enter your tracking number"
                    aria-invalid={Boolean(error)}
                    aria-describedby={error ? "tracking-error" : undefined}
                    className="tracking-input"
                  />
                </span>
              </label>
              <Button className="lookup-button" type="submit" size="lg" disabled={isLoading}>
                {isLoading ? <>Loading… <LoaderCircle className="animate-spin motion-reduce:animate-none" aria-hidden="true" size={17} /></> : <>Find my flight <ArrowRight aria-hidden="true" size={17} /></>}
              </Button>
            </form>
            {isLoading ? <p className="lookup-description" role="status">Opening your itinerary…</p> : null}
            {error ? (
              <p className="tracking-error" id="tracking-error" role="alert">
                {error}
              </p>
            ) : null}
          </section>
          <footer className="page-footer">
            <p>Questions about your booking? Get in touch with your travel provider.</p>
            <span>Plan less. Travel more.</span>
          </footer>
        </>
      ) : (
        <FlightDetails ticket={ticket} onBack={returnToSearch} />
      )}
    </main>
  );
}

function FlightDetails({ ticket, onBack }: { ticket: FlightTicket; onBack: () => void }) {
  return (
    <section className="details-page" aria-labelledby="details-title">
      <button className="back-link" type="button" onClick={onBack}>
        <ArrowLeft aria-hidden="true" size={16} /> Back to flight lookup
      </button>

      <div className="details-heading">
        <div>
          <p className="section-kicker">YOUR TRIP</p>
          <h1 id="details-title">{ticket.origin} to {ticket.destination}</h1>
          <p className="traveler-line">Itinerary for <strong>{ticket.traveler}</strong></p>
          {ticket.ticketTime ? <p className="traveler-line">Ticket time: {ticket.ticketTime}</p> : null}
        </div>
        <span className="booking-date"><span>{ticket.weekday}</span> {ticket.date}</span>
      </div>

      <section className="trip-summary" aria-label="Trip overview">
        <div className="trip-summary__route">
          <span>FROM</span><strong>{ticket.origin}</strong><small>{ticket.originAirport}</small>
        </div>
        <ArrowRight aria-hidden="true" size={20} />
        <div className="trip-summary__route">
          <span>TO</span><strong>{ticket.destination}</strong><small>{ticket.destinationAirport}</small>
        </div>
        {ticket.emissions ? <div className="emissions-summary">
          <Leaf aria-hidden="true" size={18} />
          <span><strong>{ticket.emissions}</strong><small>{ticket.emissionsNote}</small></span>
        </div> : null}
        <div className="fare-summary">
          <CircleDollarSign aria-hidden="true" size={18} />
          <span><strong>{ticket.fare}</strong><small>{ticket.cabin} · Fare</small></span>
        </div>
      </section>

      {ticket.legs.map((leg, index) => (
        <Fragment key={`${leg.departureCode}-${leg.arrivalCode}-${index}`}>
          <FlightLeg info={leg} leg={ticket.legs.length > 1 ? `FLIGHT ${index + 1} OF ${ticket.legs.length}` : "DEPARTING FLIGHT"} date={ticket.date} />
          {leg.layoverAfter ? (
            <div className="layover-note">
              <Clock3 aria-hidden="true" size={18} />
              <span><strong>{leg.layoverAfter}</strong>{leg.layoverNote ? <small>{leg.layoverNote}</small> : null}</span>
            </div>
          ) : null}
        </Fragment>
      ))}

      <div className="below-flight-note">
        <span className="notice-icon"><Clock3 aria-hidden="true" size={19} /></span>
        <p><strong>Flight times shown in local time</strong><span>{ticket.legs.length > 1 ? "+1 means the next day, Dec. 23. " : ""}Educational itinerary, not live flight status. Confirm current departure and gate information with the airlines before travel.</span></p>
      </div>

      <div className="details-footer"><span>Departing flight · {ticket.date}</span><img src={tripComLogo.url} alt="Trip.com" width={110} height={27} /></div>
    </section>
  );
}

function FlightLeg({ info, leg, date }: { info: FlightLegInfo; leg: string; date: string }) {
  const { airline, flight, aircraft, departureTime, departureAirport, departureCode,
    arrivalTime, arrivalAirport, arrivalCode, duration, emissions, cabin, amenities,
    delayNote, contrail } = info;
  return (
    <article className="flight-card itinerary-leg" aria-label={`Flight ${leg}: ${departureCode} to ${arrivalCode}`}>
        <div className="flight-card__top">
          <div className="route-heading">
            <p className="section-kicker">{leg}{airline ? ` · ${airline.toUpperCase()}` : ""}</p>
            <h2>{departureCode} <ArrowRight aria-hidden="true" size={17} /> {arrivalCode}</h2>
          </div>
          {flight ? <span className="flight-number">{flight}</span> : null}
        </div>

        <div className="flight-route">
          <div className="route-endpoint">
            <span className="airport-time">{departureTime}</span>
            <span className="airport-code">{departureCode}</span>
            <strong>{departureAirport}</strong>
          </div>
          <div className="route-duration" aria-label={duration ? `Flight duration: ${duration}` : "Flight date"}>
            <span>{duration ?? date}</span>
            <div className="route-line"><span><Plane aria-hidden="true" size={16} /></span></div>
            <span>{duration ? "Travel time" : "Local time"}</span>
          </div>
          <div className="route-endpoint route-endpoint--arrival">
            <span className="airport-time">{arrivalTime}</span>
            <span className="airport-code">{arrivalCode}</span>
            <strong>{arrivalAirport}</strong>
          </div>
        </div>

        <div className="flight-card__footer">
          {airline ? <div className="airline-block">
            <span className="airline-mark" aria-hidden="true"><Plane size={18} /></span>
            <div><strong>{airline}</strong><span>{flight}</span></div>
          </div> : null}
          {aircraft ? <span className="flight-detail"><Plane aria-hidden="true" size={17} /><span><strong>{aircraft}</strong><small>Aircraft</small></span></span> : null}
          <span className="flight-detail"><Luggage aria-hidden="true" size={17} /><span><strong>{cabin}</strong><small>Cabin</small></span></span>
          {emissions ? <span className="flight-detail"><Leaf aria-hidden="true" size={17} /><span><strong>{emissions}</strong><small>Emissions estimate</small></span></span> : null}
        </div>

        {amenities.length || delayNote || contrail ? <div className="flight-amenities">
          {amenities.map((amenity) => <span key={amenity}><Check aria-hidden="true" size={14} />{amenity}</span>)}
          {delayNote ? <span><Clock3 aria-hidden="true" size={14} />{delayNote}</span> : null}
          {contrail ? <span><Clock3 aria-hidden="true" size={14} />Contrail warming potential: {contrail}</span> : null}
        </div> : null}
    </article>
  );
}
