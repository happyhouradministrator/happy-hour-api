export default async function handler(req, res) {
  const { name, address } = req.body;

  const response = await fetch(
    "https://places.googleapis.com/v1/places:searchText",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": process.env.GOOGLE_PLACES_API_KEY,
        "X-Goog-FieldMask":
          "places.id,places.displayName,places.formattedAddress,places.location,places.rating,places.userRatingCount,places.photos"
      },
      body: JSON.stringify({
        textQuery: `${name} ${address || ""}`
      })
    }
  );

  const data = await response.json();

  if (!data.places?.length) return res.json(null);

  const p = data.places[0];

  res.json({
    place_id: p.id,
    name: p.displayName?.text,
    address: p.formattedAddress,
    rating: p.rating || 0,
    review_count: p.userRatingCount || 0,
    coordinates: {
      lat: p.location.latitude,
      lng: p.location.longitude
    },
    photos: (p.photos || []).map(p => p.name)
  });
}
