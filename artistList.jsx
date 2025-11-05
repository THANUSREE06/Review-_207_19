import React from "react";

const ARTISTS_BY_STATE = {
  "Andhra Pradesh": [
    {
      id: "ap-aadya",
      name: "Aadya Reddy",
      city: "Vijayawada",
      specialty: "Watercolor landscapes",
      rating: 4.8,
      reviews: 61,
      email: "aadya.reddy@example.com"
    },
    {
      id: "ap-vikram",
      name: "Vikram Teja",
      city: "Visakhapatnam",
      specialty: "Acrylic seascapes",
      rating: 4.7,
      reviews: 54,
      email: "vikram.teja@example.com"
    },
    {
      id: "ap-sahana",
      name: "Sahana Kolli",
      city: "Tirupati",
      specialty: "Temple & heritage sketches",
      rating: 4.9,
      reviews: 72,
      email: "sahana.kolli@example.com"
    },
    {
      id: "ap-arjun",
      name: "Arjun Madduri",
      city: "Guntur",
      specialty: "Contemporary abstracts",
      rating: 4.6,
      reviews: 39,
      email: "arjun.madduri@example.com"
    },
  ],

  "Tamil Nadu": [
    {
      id: "tn-meena",
      name: "Meena Devi",
      city: "Chennai",
      specialty: "Madhubani folk paintings",
      rating: 4.7,
      reviews: 33,
      email: "meena.devi@example.com"
    },
    {
      id: "tn-aravind",
      name: "Aravind Raj",
      city: "Madurai",
      specialty: "Tanjore gold leaf paintings",
      rating: 4.9,
      reviews: 44,
      email: "aravind.raj@example.com"
    },
    {
      id: "tn-sudha",
      name: "Sudha Balaji",
      city: "Coimbatore",
      specialty: "Oil portrait artist",
      rating: 4.6,
      reviews: 29,
      email: "sudha.balaji@example.com"
    },
    {
      id: "tn-ravi",
      name: "Ravi Subramaniam",
      city: "Salem",
      specialty: "Contemporary modern art",
      rating: 4.8,
      reviews: 50,
      email: "ravi.subramaniam@example.com"
    },
  ],

  "Kerala": [
    {
      id: "kl-asha",
      name: "Asha Varma",
      city: "Kochi",
      specialty: "Oil realism painting",
      rating: 4.6,
      reviews: 28,
      email: "asha.varma@example.com"
    },
    {
      id: "kl-deepak",
      name: "Deepak Nair",
      city: "Thiruvananthapuram",
      specialty: "Backwater scenic watercolor art",
      rating: 4.8,
      reviews: 42,
      email: "deepak.nair@example.com"
    },
    {
      id: "kl-lakshmi",
      name: "Lakshmi Pillai",
      city: "Kozhikode",
      specialty: "Kathakali-themed artworks",
      rating: 4.7,
      reviews: 33,
      email: "lakshmi.pillai@example.com"
    },
    {
      id: "kl-anand",
      name: "Anand Krishnan",
      city: "Alappuzha",
      specialty: "Nature & wildlife sketches",
      rating: 4.9,
      reviews: 46,
      email: "anand.krishnan@example.com"
    },
  ],

  "Karnataka": [
    {
      id: "ka-sneha",
      name: "Sneha Gowda",
      city: "Bengaluru",
      specialty: "Digital concept art",
      rating: 4.7,
      reviews: 56,
      email: "sneha.gowda@example.com"
    },
    {
      id: "ka-manoj",
      name: "Manoj Hegde",
      city: "Mysuru",
      specialty: "Mysore traditional painting",
      rating: 4.9,
      reviews: 70,
      email: "manoj.hegde@example.com"
    },
    {
      id: "ka-pooja",
      name: "Pooja Patil",
      city: "Hubballi",
      specialty: "Realistic pencil portraits",
      rating: 4.8,
      reviews: 51,
      email: "pooja.patil@example.com"
    },
    {
      id: "ka-arun",
      name: "Arun Kumar",
      city: "Mangalore",
      specialty: "Mixed media abstracts",
      rating: 4.6,
      reviews: 37,
      email: "arun.kumar@example.com"
    },
  ],

  "Maharashtra": [
    {
      id: "mh-neha",
      name: "Neha Joshi",
      city: "Mumbai",
      specialty: "Pop art & murals",
      rating: 4.8,
      reviews: 62,
      email: "neha.joshi@example.com"
    },
    {
      id: "mh-sameer",
      name: "Sameer Deshmukh",
      city: "Pune",
      specialty: "Street art and graffiti",
      rating: 4.7,
      reviews: 40,
      email: "sameer.deshmukh@example.com"
    },
    {
      id: "mh-priya",
      name: "Priya Kamat",
      city: "Nagpur",
      specialty: "Oil-on-canvas nature scenes",
      rating: 4.9,
      reviews: 71,
      email: "priya.kamat@example.com"
    },
    {
      id: "mh-rohit",
      name: "Rohit Pawar",
      city: "Aurangabad",
      specialty: "Ajanta-inspired fresco art",
      rating: 4.8,
      reviews: 58,
      email: "rohit.pawar@example.com"
    },
  ],
"Gujarat": [
    {
      id: "gj-rogan",
      name: "Rohan Khatri",
      city: "Kutch",
      specialty: "Rogan painting (Kutch folk art)",
      rating: 4.8,
      reviews: 41,
      email: "rohan.khatri@example.com"
    }
  ],

  "West Bengal": [
    {
      id: "wb-kalighat",
      name: "Ananya Dutta",
      city: "Kolkata",
      specialty: "Kalighat painting",
      rating: 4.7,
      reviews: 36,
      email: "ananya.dutta@example.com"
    }
  ],

  "Punjab": [
    {
      id: "pb-phulkari",
      name: "Gurpreet Kaur",
      city: "Amritsar",
      specialty: "Phulkari-inspired folk art",
      rating: 4.6,
      reviews: 28,
      email: "gurpreet.kaur@example.com"
    }
  ],

  "Uttar Pradesh": [
    {
      id: "up-miniature",
      name: "Arif Khan",
      city: "Lucknow",
      specialty: "Mughal miniature style",
      rating: 4.9,
      reviews: 63,
      email: "arif.khan@example.com"
    }
  ],

  "Rajasthan": [
    {
      id: "rj-rajveer",
      name: "Rajveer Singh",
      city: "Jaipur",
      specialty: "Miniature painting",
      rating: 4.9,
      reviews: 80,
      email: "rajveer.singh@example.com"
    },
    {
      id: "rj-kiran",
      name: "Kiran Rathore",
      city: "Jodhpur",
      specialty: "Rajasthani heritage murals",
      rating: 4.8,
      reviews: 60,
      email: "kiran.rathore@example.com"
    },
    {
      id: "rj-anita",
      name: "Anita Choudhary",
      city: "Udaipur",
      specialty: "Folk wall art",
      rating: 4.7,
      reviews: 46,
      email: "anita.choudhary@example.com"
    },
    {
      id: "rj-vikrant",
      name: "Vikrant Purohit",
      city: "Bikaner",
      specialty: "Desert-themed watercolors",
      rating: 4.8,
      reviews: 51,
      email: "vikrant.purohit@example.com"
    },
  ],
};

export default function ArtistList({ state, onSelectArtist }) {
  const artists = ARTISTS_BY_STATE[state] || [];

  return (
    <div className="page" style={{ textAlign: "left", maxWidth: 980, margin: "40px auto" }}>
      <h2>Artists from {state} 🧑‍🎨</h2>
      {artists.length === 0 ? (
        <div className="card" style={{ display: "inline-block" }}>No artists available</div>
      ) : (
        <div className="grid">
          {artists.map((a) => (
            <button
              key={a.id}
              className="card"
              style={{ textAlign: "left", cursor: "pointer" }}
              onClick={() => onSelectArtist(a)}
            >
              <h3 style={{ marginBottom: "6px" }}>{a.name}</h3>
              <p>{a.city}</p>
              <p>{a.specialty}</p>
              <p>⭐ {a.rating} ({a.reviews})</p>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
  