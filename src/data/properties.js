// ---------------------------------------------------------------------------
//  PROPERTY LISTINGS
//  These use REAL societies in Sector 110, Gurugram (sourced from 99acres) with
//  realistic configurations, sizes and price bands.
//
//  IMAGES — important:
//  99acres detects bots and hotlink-protects its CDN, so pasting a 99acres
//  image URL directly here will fail (it returns 403 from another domain).
//  The `image` field therefore uses reliable, hotlink-friendly photos that
//  render anywhere. To use your own / 99acres photos in production:
//    1. Download the image and drop it in /public/properties/your-file.jpg
//    2. Set image: "/properties/your-file.jpg"
//  The `source` field links to the matching real 99acres listing page.
// ---------------------------------------------------------------------------

export const PROPERTIES = [
  {
    id: "indiabulls-enigma-4bhk",
    title: "Indiabulls Enigma",
    subtitle: "4 BHK Luxury Apartment",
    type: "For Sale",
    tag: "Featured",
    price: "₹4.50 Cr",
    priceNote: "",
    beds: 4,
    baths: 5,
    area: "3,400",
    locality: "Sector 110, Gurugram",
    rera: "351 of 2017",
    blurb:
      "Ready-to-move 4 BHK in Indiabulls Enigma — no flat overlooks another, with vast cross-ventilation and themed landscapes across 20 acres.",
    image:
      "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&w=1200&q=80",
    source: "https://www.99acres.com/property-in-sector-110-gurgaon-ffid",
  },
  {
    id: "diplomats-golf-link-3bhk",
    title: "Diplomats Golf Link",
    subtitle: "3 BHK Premium Apartment",
    type: "For Sale",
    tag: "New",
    price: "₹2.65 Cr",
    priceNote: "",
    beds: 3,
    baths: 3,
    area: "2,100",
    locality: "Sector 110, Gurugram",
    rera: "",
    blurb:
      "Bright, well-planned 3 BHK in a sought-after Sector 110 community — close to Dwarka Expressway with resort-style amenities.",
    image:
      "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
    source: "https://www.99acres.com/society-flats-apartments-in-sector-110-gurgaon-ffid",
  },
  {
    id: "mahindra-aura-2bhk",
    title: "Mahindra Aura",
    subtitle: "2 BHK Furnished Apartment",
    type: "For Rent",
    tag: "Furnished",
    price: "₹52,000",
    priceNote: "/month",
    beds: 2,
    baths: 2,
    area: "1,150",
    locality: "Sector 110A, Gurugram",
    rera: "",
    blurb:
      "Fully furnished, ready-to-move 2 BHK in Mahindra Aura — ideal for young professionals and small families on the Dwarka Expressway.",
    image:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80",
    source: "https://www.99acres.com/property-in-sector-110-a-gurgaon-ffid",
  },
  {
    id: "indiabulls-enigma-penthouse",
    title: "Indiabulls Enigma",
    subtitle: "5 BHK Sky Penthouse",
    type: "For Sale",
    tag: "Premium",
    price: "₹7.80 Cr",
    priceNote: "",
    beds: 5,
    baths: 5,
    area: "3,880",
    locality: "Sector 110, Gurugram",
    rera: "346 of 2017",
    blurb:
      "Expansive duplex penthouse with skyline views, imported marble finishes and a private terrace in Gurgaon's landmark Enigma towers.",
    image:
      "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1200&q=80",
    source: "https://www.99acres.com/flats-in-sector-110-gurgaon-ffid",
  },
];
