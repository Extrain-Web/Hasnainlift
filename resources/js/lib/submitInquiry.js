// Sends an inquiry form to the Laravel backend. Returns { reference }.
export default async function submitInquiry(form) {
    const data = Object.fromEntries(new FormData(form));
    // Empty optional fields should not be sent
    Object.keys(data).forEach((key) => data[key] === "" && delete data[key]);

    const token = document.querySelector('meta[name="csrf-token"]')?.content;
    const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
            ...(token ? { "X-CSRF-TOKEN": token } : {}),
        },
        body: JSON.stringify(data),
    });

    if (!response.ok) {
        throw new Error(
            response.status === 422
                ? "Please check your details and try again."
                : "Something went wrong. Please call us or try again later."
        );
    }
    return response.json();
}
