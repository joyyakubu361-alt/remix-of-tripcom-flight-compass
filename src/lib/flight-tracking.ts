export type FlightLegInfo = {
  airline?: string;
  flight?: string;
  aircraft?: string;
  departureTime: string;
  departureAirport: string;
  departureCode: string;
  arrivalTime: string;
  arrivalAirport: string;
  arrivalCode: string;
  duration?: string;
  emissions?: string;
  cabin: string;
  amenities: string[];
  delayNote?: string;
  contrail?: string;
  layoverAfter?: string;
  layoverNote?: string;
};

export type FlightTicket = {
  traveler: string;
  date: string;
  weekday: string;
  ticketTime?: string;
  origin: string;
  originAirport: string;
  destination: string;
  destinationAirport: string;
  fare: string;
  cabin: string;
  emissions?: string;
  emissionsNote?: string;
  legs: FlightLegInfo[];
};

const phoenixLeg: FlightLegInfo = {
  departureTime: "09:40", departureAirport: "Dubai International Airport", departureCode: "DXB",
  arrivalTime: "22:15", arrivalAirport: "Phoenix Sky Harbor Int. Airport", arrivalCode: "PHX",
  cabin: "Business Class", amenities: [],
};

const qatarAmenities = ["Average legroom (79 cm)", "Free-of-charge ultra-fast Wi-Fi", "In-seat power and USB outlets", "On-demand video"];

const tickets: Record<string, FlightTicket> = {
  h72389859327: {
    traveler: "Nancy Kelly", date: "Nov. 18, 2026", weekday: "WEDNESDAY",
    origin: "New York", originAirport: "LaGuardia Airport (LGA)",
    destination: "West Palm Beach, Florida", destinationAirport: "West Palm Beach (PBI)",
    fare: "$228.11", cabin: "Economy", emissions: "165 kg CO₂e", emissionsNote: "Average emissions",
    legs: [{
      airline: "Delta", flight: "DL 2410", aircraft: "Airbus A321",
      departureTime: "19:20", departureAirport: "LaGuardia Airport", departureCode: "LGA",
      arrivalTime: "22:20", arrivalAirport: "West Palm Beach Airport", arrivalCode: "PBI",
      duration: "3 hrs", emissions: "165 kg CO₂e", cabin: "Economy",
      amenities: ["Average legroom (79 cm)", "Free Wi-Fi", "In-seat power and USB outlets", "Live TV"],
      delayNote: "Often delayed by 30+ min", contrail: "Medium",
    }],
  },
  gh4370868457: {
    traveler: "Donna Langley", date: "Dec. 25, 2026", weekday: "FRIDAY", ticketTime: "11:00 PM",
    origin: "Dubai", originAirport: "Dubai International Airport (DXB)",
    destination: "Phoenix", destinationAirport: "Phoenix Sky Harbor Int. Airport (PHX)",
    fare: "$2,430", cabin: "Business Class", legs: [phoenixLeg],
  },
  fh3948598014: {
    traveler: "Linda Anderson", date: "Dec. 25, 2026", weekday: "FRIDAY", ticketTime: "11:00 PM",
    origin: "Dubai", originAirport: "Dubai International Airport (DXB)",
    destination: "Phoenix", destinationAirport: "Phoenix Sky Harbor Int. Airport (PHX)",
    fare: "$2,430", cabin: "Business Class", legs: [phoenixLeg],
  },
  qj4260158457: {
    traveler: "Sophie Jane", date: "Dec. 22, 2026", weekday: "TUESDAY", ticketTime: "10:45 PM",
    origin: "Dubai", originAirport: "Dubai International Airport (DXB)",
    destination: "Tampa", destinationAirport: "Tampa International Airport (TPA)",
    fare: "$4,295", cabin: "Economy", emissions: "1,293 kg CO₂e", emissionsNote: "+23% emissions",
    legs: [
      {
        airline: "Qatar Airways", flight: "QR 1019", aircraft: "Airbus A350",
        departureTime: "22:50", departureAirport: "Dubai International Airport", departureCode: "DXB",
        arrivalTime: "23:05", arrivalAirport: "Hamad International Airport", arrivalCode: "DOH",
        duration: "1 hr 15 min", emissions: "66 kg CO₂e", cabin: "Economy", amenities: qatarAmenities,
        contrail: "Low", layoverAfter: "8 hrs 40 min layover · Doha (DOH)", layoverNote: "Long stopover",
      },
      {
        airline: "Qatar Airways", flight: "QR 725", aircraft: "Boeing 777",
        departureTime: "07:45 +1", departureAirport: "Hamad International Airport", departureCode: "DOH",
        arrivalTime: "14:35 +1", arrivalAirport: "Chicago O'Hare International Airport", arrivalCode: "ORD",
        duration: "15 hrs 50 min", emissions: "1,031 kg CO₂e", cabin: "Economy", amenities: qatarAmenities,
        delayNote: "Often delayed by 30+ min", contrail: "Low", layoverAfter: "4 hrs 50 min layover · Chicago (ORD)",
      },
      {
        airline: "American", flight: "AA 1302", aircraft: "Airbus A321",
        departureTime: "19:25 +1", departureAirport: "Chicago O'Hare International Airport", departureCode: "ORD",
        arrivalTime: "23:15 +1", arrivalAirport: "Tampa International Airport", arrivalCode: "TPA",
        duration: "2 hrs 50 min", emissions: "196 kg CO₂e", cabin: "Economy",
        amenities: ["Average legroom (76 cm)", "Free Wi-Fi", "In-seat power and USB outlets", "Stream media to your device"],
        contrail: "Medium",
      },
    ],
  },
};

export function lookupDemoFlight(value: string): FlightTicket | undefined {
  const key = value.trim().toLowerCase();
  return Object.hasOwn(tickets, key) ? tickets[key] : undefined;
}

export function isValidDemoTrackingNumber(value: string): boolean {
  return lookupDemoFlight(value) !== undefined;
}