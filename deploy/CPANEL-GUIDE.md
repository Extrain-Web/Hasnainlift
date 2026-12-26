# cPanel-এ আপলোডের গাইড (Hasnain Lift — Laravel + React)

## ১. প্যাকেজ বানান (নিজের পিসিতে)
প্রজেক্ট ফোল্ডারে PowerShell খুলে:

```powershell
powershell -ExecutionPolicy Bypass -File deploy\make-cpanel-package.ps1
```

`deploy\cpanel\` ফোল্ডারে তিনটি ফাইল তৈরি হবে:
- `hasnainlift-app.zip` — Laravel অ্যাপ (ভিতরে `.env` আছে)
- `public_html.zip` — ওয়েবসাইটের পাবলিক ফাইল (React-এর বিল্ড সহ)
- `database.sql` — ডাটাবেস টেবিল

> কোড বদলালে স্ক্রিপ্টটা আবার চালিয়ে নতুন zip আপলোড করুন।

## ২. ডাটাবেস (cPanel → MySQL Databases)
1. নতুন ডাটাবেস + ইউজার বানান, ইউজারকে ডাটাবেসে **All Privileges** দিন।
2. **phpMyAdmin** → ডাটাবেস সিলেক্ট → **Import** → `database.sql` দিন।

## ৩. ফাইল আপলোড (cPanel → File Manager)
1. হোম ফোল্ডারে (`/home/CPANELUSER/`, public_html-এর বাইরে) `hasnainlift-app.zip` আপলোড করে
   নতুন ফোল্ডার `hasnainlift-app` বানিয়ে তার ভিতরে **Extract** করুন।
2. `public_html`-এর ভিতরে `public_html.zip` আপলোড করে **Extract** করুন
   (File Manager → Settings → **Show Hidden Files** অন করুন, নইলে `.htaccess` দেখা যাবে না)।

ফল:
```
/home/CPANELUSER/hasnainlift-app/   <- Laravel (vendor, .env, storage ...)
/home/CPANELUSER/public_html/       <- index.php, .htaccess, build/, favicon.svg
```

## ৪. `.env` ঠিক করুন (`hasnainlift-app/.env`, File Manager → Edit)
`CPANELUSER`, `YOUR-DOMAIN.com`, `CHANGE_ME` সব বদলান:
- `APP_URL` = `https://আপনার-ডোমেইন`
- `PUBLIC_PATH` = public_html-এর পুরো পাথ (যেমন `/home/CPANELUSER/public_html`)
- `DB_DATABASE`, `DB_USERNAME`, `DB_PASSWORD` = ধাপ ২-এর তথ্য
- `MAIL_*` = cPanel → Email Accounts-এ বানানো ইমেইলের SMTP তথ্য
- `INQUIRY_MAIL_TO=hasnainlift.bd@gmail.com` — ইনকোয়ারি এই ঠিকানায় আসবে

## ৫. PHP ভার্সন
cPanel → **Select PHP Version** → **PHP 8.3 বা তার উপরে** সিলেক্ট করুন
(এক্সটেনশন: mbstring, pdo_mysql, openssl, tokenizer, xml, ctype, fileinfo, curl চালু থাকতে হবে)।

## ৬. টেস্ট
সাইট খুলুন। `/about`, `/products` সরাসরি খুলে রিফ্রেশ করুন, তারপর Contact ফর্ম জমা দিয়ে দেখুন
ইনকোয়ারি `inquiries` টেবিলে সেভ হচ্ছে ও ইমেইল আসছে কিনা।
সমস্যা হলে `hasnainlift-app/storage/logs/laravel.log` দেখুন।

## ৭. অ্যাডমিন প্যানেল
- ঠিকানা: `https://আপনার-ডোমেইন/admin`
- ইমেইল: `hasnainlift.bd@gmail.com`
- পাসওয়ার্ড: ধাপ ১-এর স্ক্রিপ্ট চালানোর শেষে টার্মিনালে হলুদ লাইনে দেখানো হয় (প্রতিবার নতুন)। প্রথম লগইনের পর **Account** থেকে বদলে নিন।
- সব পেজের লেখা, ছবি, ভিডিও ও লিস্ট (FAQ, প্রোডাক্ট ইত্যাদি) **Pages** থেকে এডিট হয়; ছবি/ভিডিও আপলোড হয় **Media Library**-তে।
- `public_html/uploads` ফোল্ডারে লেখার অনুমতি (755/775) থাকতে হবে।

## নোট
- `storage` ও `bootstrap/cache` ফোল্ডারে লেখার অনুমতি (permission 755/775) লাগে। ত্রুটি দেখালে সেখানে 775 দিন।
