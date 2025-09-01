
const res = await fetch("/api/schools/upload", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    name: data.name,
    address: data.address,
    city: data.city,
    state: data.state,
    contact: data.contact,
    email_id: data.email_id,
    image: data.image[0].name   // just the filename
  })
});
