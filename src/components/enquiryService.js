// Sends the "Get involved" form to your backend.
// TODO(backend): set ENQUIRY_ENDPOINT to your real route.
// Expected: POST JSON { name, email, phone, interest, message }, respond with any 2xx status when saved.
export const ENQUIRY_ENDPOINT = "/api/enquiries";

export async function submitEnquiry(values) {
  const response = await fetch(ENQUIRY_ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(values),
  });

  if (!response.ok) {
    throw new Error(`Enquiry failed with status ${response.status}`);
  }

  // The body is optional; ignore it if the server sends none.
  return response.json().catch(() => ({}));
}
