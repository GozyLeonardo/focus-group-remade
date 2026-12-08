export type OfficeLocation = {
  city: string;
  role: string;
  address: string[];
  coords?: [number, number]; // [lat, lng] — approximate city/area location
  remote?: boolean;
};

export const locations: OfficeLocation[] = [
  {
    city: "Lagos",
    role: "Head office",
    address: ["Block 75 Plot 15, Ichie Mike Ejezie", "Off Fola Osibo, Lekki Phase 1, Lagos"],
    coords: [6.445, 3.538],
  },
  {
    city: "Abuja",
    role: "Northern office",
    address: ["Suite 306a, DBM Plaza", "Opposite First Forty, Wuse 2, FCT"],
    coords: [9.082, 7.477],
  },
  {
    city: "Port Harcourt",
    role: "Southern office",
    address: ["No. 2 Boniface Close, Jabez Close", "Off St. Johns, Obia/Akpor LGA, Rivers"],
    coords: [4.8156, 7.0498],
  },
  {
    city: "Accra",
    role: "Remote presence",
    address: ["Ghana"],
    coords: [5.6037, -0.187],
    remote: true,
  },
];
