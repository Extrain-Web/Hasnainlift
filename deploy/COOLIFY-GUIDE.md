# Coolify-তে লাইভ করার গাইড

1. **Projects → + Add** দিয়ে `Hasnainlift` নামে প্রজেক্ট খুলুন, ভিতরে `live` নামে Environment বানান।
2. **+ New Resource**: রিপো প্রাইভেট হলে *Private Repository (with GitHub App)*, পাবলিক হলে *Public Repository*। রিপো: `Extrain-Web/Hasnainlift`, ব্রাঞ্চ: `main`।
3. **Build Pack: Docker Compose**, Compose ফাইল: `/docker-compose.yaml`।
4. **Domains**-এ `app` সার্ভিসের ডোমেইন দিন (ডেমোর জন্য *Generate Domain*)।
5. **Environment Variables**:
   - `ADMIN_PASSWORD`: অ্যাডমিনের পাসওয়ার্ড, কমপক্ষে ১০ অক্ষর (বাধ্যতামূলক)
   - `ADMIN_EMAIL`: না দিলে hasnainlift.bd@gmail.com
   - `APP_URL`: আপনার ডোমেইন, যেমন `https://example.com`
   - ইমেইল পেতে চাইলে: `MAIL_MAILER=smtp`, `MAIL_USERNAME`, `MAIL_PASSWORD` (Gmail হলে App Password)
6. **Deploy** চাপুন।

ডাটাবেস আর আপলোড করা ছবি `hasnainlift-data` ভলিউমে থাকে, নতুন করে ডিপ্লয় করলেও মুছে যায় না। ওই ভলিউম মুছবেন না।
`ADMIN_PASSWORD` শুধু প্রথমবার কাজে লাগে; পরে পাসওয়ার্ড বদলাবেন Admin → Account থেকে।
