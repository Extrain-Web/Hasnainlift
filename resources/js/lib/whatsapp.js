// "01712-345678", "+880 1712 345678" or a wa.me link -> "8801712345678" ("" when it is not a full number)
export const whatsappNumber = (value) => {
    let digits = String(value ?? "").replace(/\?.*$/, "").replace(/\D/g, "").replace(/^00/, "");
    if (/^01\d{9}$/.test(digits)) digits = `88${digits}`;
    return digits.length >= 10 && !digits.startsWith("0") ? digits : "";
};

export const whatsappLink = (value, message = "") => {
    const number = whatsappNumber(value);
    return number && `https://wa.me/${number}${message ? `?text=${encodeURIComponent(message)}` : ""}`;
};
