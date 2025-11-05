import React from "react";

/** Helper: repeat or trim an image list to exactly `n` items */
const expandTo = (arr, n = 5) => {
  if (!arr || arr.length === 0) return [];
  const out = [];
  for (let i = 0; i < n; i++) out.push(arr[i % arr.length]);
  return out;
};

/** Fixed Indian-art–related image URLs per artist (Unsplash sources) */
const PHOTOS = {
  // ANDHRA PRADESH
  "ap-aadya": [
    
    "https://c8.alamy.com/comp/C11ENR/mural-art-in-the-srivilliputhur-andal-temple-srivilliputtur-tamil-C11ENR.jpg",
    "https://i.etsystatic.com/20632810/r/il/6389fd/4481456422/il_fullxfull.4481456422_82k7.jpg",
    "https://cdn.exoticindia.com/images/products/original/paintings-2019/ldc773_a03.jpg",
    "https://s.ecrater.com/stores/228673/5fa0d95d87f7c_228673b.jpg",
    "https://static.vecteezy.com/system/resources/previews/014/258/714/large_2x/beautiful-pallava-architecture-and-exclusive-sculptures-at-the-kanchipuram-kailasanathar-temple-oldest-hindu-temple-in-kanchipuram-tamil-nadu-best-archeological-sites-in-south-india-free-photo.jpg",
  ],
  "ap-vikram": [
    "https://images1.novica.net/pictures/15/p215014_2a.jpg",
    "https://cdn.shopify.com/s/files/1/0365/5892/9965/files/madhubani_painting_480x480.jpg?v=1676061865",
    "https://stagebuzz.in/wp-content/uploads/2021/12/52ed83e61f2c6d66fa0d545bbe85f5e4.jpg",
    "https://images.hindustantimes.com/img/2022/11/06/550x309/raimond-klavins-7rciqlh5_iQ-unsplash_1667734810459_1667734828558_1667734828558.jpg",
    "https://assets.architecturaldigest.in/photos/63ac211b6fa1694a4069c557/master/w_1600%2Cc_limit/PTG.00849.jpg",
  ],
  "ap-sahana": [
    "https://images.unsplash.com/photo-1586942593566-7fcbdeb18f35",
    "https://images.unsplash.com/photo-1563891210694-71b3fbaab1ff",
    "https://images.unsplash.com/photo-1589820296156-2454b95f7f01",
    "https://images.unsplash.com/photo-1586942702777-3d4a9ef6f9cb",
    "https://images.unsplash.com/photo-1558981403-c5f9899a28bc",
  ],
  "ap-arjun": [
    "https://images.unsplash.com/photo-1495567720989-cebdbdd97913",
    "https://images.unsplash.com/photo-1526498460520-4c246339dccb",
    "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb",
    "https://images.unsplash.com/photo-1499083097717-a156f48e84d3",
    "https://images.unsplash.com/photo-1487956382158-bb926046304a",
  ],
  "ap-keerthi": [
    "https://images.unsplash.com/photo-1544989164-31dc3c645987",
    "https://images.unsplash.com/photo-1621784562769-48d4f77facc0",
    "https://images.unsplash.com/photo-1553514029-1318c9127859",
    "https://images.unsplash.com/photo-1585393414994-10c8e43e94a7",
    "https://images.unsplash.com/photo-1545235617-9465d2a55698",
  ],

  // TAMIL NADU
  "tn-meena": [
    "https://images.unsplash.com/photo-1602526211370-b5b50a62ddb0",
    "https://images.unsplash.com/photo-1583407731428-3c09f7f8a6d8",
    "https://images.unsplash.com/photo-1584982751634-768d1f1b0a9b",
    "https://images.unsplash.com/photo-1599841352010-1a5f33838714",
    "https://images.unsplash.com/photo-1532704078318-37d7b47d42a4",
  ],
  "tn-aravind": [
    "https://images.unsplash.com/photo-1549880338-65ddcdfd017b",
    "https://images.unsplash.com/photo-1564518098559-39f2267b7a2b",
    "https://images.unsplash.com/photo-1564518099007-58f840d8c4ef",
    "https://images.unsplash.com/photo-1564518099072-e388b2b0f4fd",
    "https://images.unsplash.com/photo-1564518099193-34d56b6fd8d9",
  ],
  "tn-sudha": [
    "https://images.unsplash.com/photo-1527980965255-d3b416303d12",
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    "https://images.unsplash.com/photo-1502823403499-6ccfcf4fb453",
  ],
  "tn-ravi": [
    "https://images.unsplash.com/photo-1495563381401-ecfbcaaa67a5",
    "https://images.unsplash.com/photo-1499083097717-a156f48e84d3",
    "https://images.unsplash.com/photo-1473181488821-2d23949a045a",
    "https://images.unsplash.com/photo-1526498460520-4c246339dccb",
    "https://images.unsplash.com/photo-1511765224389-37f0e77cf0eb",
  ],

  // KERALA
  "kl-asha": [
    "https://images.unsplash.com/photo-1602526211753-3c1e7762dd44",
    "https://images.unsplash.com/photo-1544989164-31dc3c645987",
    "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea",
    "https://images.unsplash.com/photo-1545235617-9465d2a55698",
    "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea",
  ],
  "kl-lakshmi": [
    "https://images.unsplash.com/photo-1580406882861-1e33ad0396b9",
    "https://images.unsplash.com/photo-1580406882843-1c7b3f90a88f",
    "https://images.unsplash.com/photo-1580406882830-4b83ab4b6e2a",
    "https://images.unsplash.com/photo-1580406882972-2a6a7b43d8e4",
    "https://images.unsplash.com/photo-1580406882963-1d4e5efb1e5f",
  ],

  // RAJASTHAN
  "rj-rajveer": [
    "http://webneel.com/daily/sites/default/files/images/daily/03-2014/14-rajasthani-paintings.jpg",
    "https://www.travel-rajasthan.com/images/experiance-in-rajsthan/art-culture/frescoes-of-rajasthan.jpg",
    "http://2.bp.blogspot.com/-5dR9wwX6rI4/Vp85juWGT4I/AAAAAAAAGes/lEF7h5naJZg/s1600/3.jpg",
    "https://wallpapercave.com/wp/wp8896891.jpg",
    "https://images.fineartamerica.com/images-medium-large-5/rajasthani-women-going-towards-a-pond-to-fetch-water-vidyut-singhal.jpg",
  ],

  // GUJARAT
  "gj-rogan": [
    "https://images.unsplash.com/photo-1544989164-31dc3c645987",
    "https://images.unsplash.com/photo-1621784562769-48d4f77facc0",
    "https://images.unsplash.com/photo-1553514029-1318c9127859",
    "https://images.unsplash.com/photo-1585393414994-10c8e43e94a7",
    "https://images.unsplash.com/photo-1545235617-9465d2a55698",
  ],

  // WEST BENGAL
  "wb-kalighat": [
    "https://images.unsplash.com/photo-1602526211753-3c1e7762dd44",
    "https://images.unsplash.com/photo-1602526211370-b5b50a62ddb0",
    "https://images.unsplash.com/photo-1583407731428-3c09f7f8a6d8",
    "https://images.unsplash.com/photo-1583407731163-28f0bb84686c",
    "https://images.unsplash.com/photo-1532704078318-37d7b47d42a4",
  ],

  // PUNJAB
  "pb-phulkari": [
    "https://images.unsplash.com/photo-1553514029-1318c9127859",
    "https://images.unsplash.com/photo-1545235617-9465d2a55698",
    "https://images.unsplash.com/photo-1621784562769-48d4f77facc0",
    "https://images.unsplash.com/photo-1585393414994-10c8e43e94a7",
    "https://images.unsplash.com/photo-1544989164-31dc3c645987",
  ],

  // UTTAR PRADESH
  "up-miniature": [
    "https://images.unsplash.com/photo-1524499982521-1ffd58dd89ea",
    "https://images.unsplash.com/photo-1544989164-31dc3c645987",
    "https://images.unsplash.com/photo-1564518098559-39f2267b7a2b",
    "https://images.unsplash.com/photo-1545235617-9465d2a55698",
    "https://images.unsplash.com/photo-1564518099193-34d56b6fd8d9",
  ],
};

/** Review block */
const REVIEWS = [
  { by: "Ananya P.", text: "Vivid colors and cultural richness—beautiful detailing!" },
  { by: "Rahul S.", text: "Packed securely; the artwork looks stunning in person." },
  { by: "Sneha K.", text: "Responsive artist and smooth buying experience." },
];

export default function ArtGallery({ artist }) {
  const urls = expandTo(PHOTOS[artist.id] || [], 5);
  const priceBand = ["₹3,000", "₹3,400", "₹3,800", "₹4,200", "₹4,600"];

  return (
    <div className="page" style={{ maxWidth: 1100, margin: "30px auto" }}>
      <h2 style={{ marginTop: 10 }}>
        Artworks by {artist.name}{" "}
        <span style={{ fontSize: 14, color: "#666" }}>({artist.city})</span>
      </h2>
      <p style={{ marginTop: 4, color: "#555" }}>
        Specialty: {artist.specialty} · ⭐ {artist.rating} ({artist.reviews} reviews)
      </p>

      {urls.length === 0 ? (
        <div className="card">No photos configured yet for this artist.</div>
      ) : (
        <div className="grid">
          {urls.map((src, i) => (
            <div key={i} className="card" style={{ padding: 12 }}>
              <img
                src={`${src}?auto=format&fit=crop&w=900&q=70`}
                alt={`Artwork ${i + 1}`}
                loading="lazy"
                style={{
                  width: "100%",
                  aspectRatio: "4 / 3",
                  objectFit: "cover",
                  borderRadius: 10,
                }}
              />
              <h3 style={{ margin: "10px 0 4px" }}>Artwork #{i + 1}</h3>
              <p style={{ margin: 0 }}>Medium: {artist.specialty}</p>
              <p style={{ margin: "6px 0", fontWeight: 600 }}>
                Price: {priceBand[i % priceBand.length]}
              </p>
              <p style={{ margin: 0 }}>Rating: {(4.6 + (i % 5) * 0.1).toFixed(1)}</p>
              <a
                className="link-btn"
                style={{ display: "inline-block", marginTop: 6 }}
                href={`mailto:${artist.email}?subject=Interested in Artwork #${
                  i + 1
                }&body=Hi ${artist.name}, I’d like to buy “Artwork #${
                  i + 1
                }”. Please share availability and payment details.`}
              >
                Contact artist
              </a>
            </div>
          ))}
        </div>
      )}

      <div className="card" style={{ marginTop: 24 }}>
        <h3 style={{ marginTop: 0 }}>Top Reviews</h3>
        <ul>
          {REVIEWS.map((r, idx) => (
            <li key={idx}>
              <strong>{r.by}:</strong> {r.text}
            </li>
          ))}
        </ul>
        <p style={{ marginTop: 8 }}>
          📧 Contact: <a href={`mailto:${artist.email}`}>{artist.email}</a>
        </p>
      </div>
    </div>
  );
}
