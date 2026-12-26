// Demo data shown in the admin dashboard design.

const img = (id, w = 800) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const daysAgo = (days) => {
    const date = new Date();
    date.setDate(date.getDate() - days);
    return date.toISOString();
};

export const INQUIRY_STATUSES = ["New", "Contacted", "Quoted", "Won", "Lost"];
export const STATUS_TONE = { New: "teal", Contacted: "sky", Quoted: "amber", Won: "green", Lost: "red" };
export const INQUIRY_TYPES = ["New Installation", "Maintenance", "Modernization", "Spare Parts", "Other"];

export const initialInquiries = [
    { id: 1, name: "Rahim Uddin", phone: "01711000001", email: "rahim@example.com", company: "Green Homes Ltd.", type: "New Installation", building: "Residential", location: "Bashundhara, Dhaka", floors: 14, lifts: 2, message: "Need two passenger lifts for a 14-storey residential tower.", status: "New", date: daysAgo(0) },
    { id: 2, name: "Nusrat Jahan", phone: "01811000002", email: "nusrat@example.com", company: "City Care Hospital", type: "New Installation", building: "Hospital", location: "Mirpur, Dhaka", floors: 10, lifts: 3, message: "Looking for bed lifts and one passenger lift for our new hospital wing.", status: "New", date: daysAgo(1) },
    { id: 3, name: "Kamal Hossain", phone: "01911000003", email: "kamal@example.com", company: "KH Textiles", type: "Maintenance", building: "Industrial / Factory", location: "Gazipur", floors: 6, lifts: 2, message: "Annual maintenance contract for two cargo lifts.", status: "Contacted", date: daysAgo(2) },
    { id: 4, name: "Farhana Akter", phone: "01611000004", email: "farhana@example.com", company: "", type: "New Installation", building: "Residential", location: "Uttara, Dhaka", floors: 4, lifts: 1, message: "Home lift for a duplex villa.", status: "Quoted", date: daysAgo(3) },
    { id: 5, name: "Tanvir Ahmed", phone: "01511000005", email: "tanvir@example.com", company: "Skyline Developers", type: "New Installation", building: "Commercial / Office", location: "Agrabad, Chittagong", floors: 18, lifts: 4, message: "Four high-speed lifts for a commercial tower.", status: "Won", date: daysAgo(5) },
    { id: 6, name: "Sadia Islam", phone: "01311000006", email: "sadia@example.com", company: "Sunrise Mall", type: "Modernization", building: "Shopping Mall", location: "Sylhet", floors: 8, lifts: 3, message: "Upgrade old lifts and two escalators.", status: "Quoted", date: daysAgo(7) },
    { id: 7, name: "Mahmud Hasan", phone: "01711000007", email: "mahmud@example.com", company: "", type: "Spare Parts", building: "Residential", location: "Khulna", floors: 7, lifts: 1, message: "Need replacement door sensor for a KONE lift.", status: "Won", date: daysAgo(9) },
    { id: 8, name: "Ayesha Siddika", phone: "01811000008", email: "ayesha@example.com", company: "Rajshahi Medical Center", type: "Maintenance", building: "Hospital", location: "Rajshahi", floors: 9, lifts: 4, message: "Emergency service contract for hospital lifts.", status: "Contacted", date: daysAgo(12) },
    { id: 9, name: "Shakil Khan", phone: "01911000009", email: "shakil@example.com", company: "Port Logistics", type: "New Installation", building: "Industrial / Factory", location: "Chittagong", floors: 5, lifts: 2, message: "Heavy cargo lifts (3 ton) for warehouse.", status: "Lost", date: daysAgo(15) },
    { id: 10, name: "Mitu Rani", phone: "01611000010", email: "mitu@example.com", company: "", type: "Other", building: "Residential", location: "Barisal", floors: 6, lifts: 1, message: "Want to know the price range for a 6-floor building.", status: "New", date: daysAgo(18) },
    { id: 11, name: "Arif Chowdhury", phone: "01511000011", email: "arif@example.com", company: "Govt. Housing Project", type: "New Installation", building: "Government", location: "Rangpur", floors: 12, lifts: 6, message: "Tender inquiry for six passenger lifts.", status: "Quoted", date: daysAgo(24) },
    { id: 12, name: "Jannatul Ferdous", phone: "01311000012", email: "jannat@example.com", company: "Edu Tower", type: "Modernization", building: "Commercial / Office", location: "Mymensingh", floors: 10, lifts: 2, message: "Modernize control panels of two lifts.", status: "Won", date: daysAgo(30) },
];

// Inquiries per month for the chart (demo numbers)
export const monthlyInquiries = [
    { month: "Jul", value: 18 },
    { month: "Aug", value: 24 },
    { month: "Sep", value: 21 },
    { month: "Oct", value: 32 },
    { month: "Nov", value: 29 },
    { month: "Dec", value: 41 },
];

export const PRODUCT_CATEGORIES = ["Lift", "Escalator", "Industrial", "Energy"];

export const initialProducts = [
    { id: 1, name: "Passenger Lift", category: "Lift", description: "Smooth, silent lifts for residential and commercial towers.", image: img("photo-1487958449943-2429e8be8625"), published: true },
    { id: 2, name: "Capsule Lift", category: "Lift", description: "Panoramic glass cabins that turn every ride into a view.", image: img("photo-1486406146926-c627a92ad1ab"), published: true },
    { id: 3, name: "Hospital Lift", category: "Lift", description: "Spacious bed lifts with precise, gentle levelling.", image: img("photo-1519494026892-80bbd2d6fd0d"), published: true },
    { id: 4, name: "Cargo Lift", category: "Industrial", description: "Heavy-duty freight lifts built for daily industrial loads.", image: img("photo-1586528116311-ad8dd3c8310d"), published: true },
    { id: 5, name: "Escalator", category: "Escalator", description: "Durable escalators for malls, airports and metro stations.", image: img("photo-1503387762-592deb58ef4e"), published: true },
    { id: 6, name: "Home Lift", category: "Lift", description: "Compact, elegant lifts designed for private villas.", image: img("photo-1600585154340-be6161a56a0c"), published: true },
    { id: 7, name: "Car Parking Lift", category: "Lift", description: "Space-saving vehicle lifts for modern parking solutions.", image: img("photo-1506521781263-d8422e82f27a"), published: false },
    { id: 8, name: "Forklift", category: "Industrial", description: "Reliable forklifts for warehouses and logistics hubs.", image: img("photo-1553413077-190dd305871c"), published: false },
    { id: 9, name: "Generator", category: "Energy", description: "Standby and prime diesel power generators.", image: img("photo-1473341304170-971dccb5ac1e"), published: false },
    { id: 10, name: "HVAC", category: "Energy", description: "Central HVAC and cleanroom air systems.", image: img("photo-1581092160562-40aa08e78837"), published: false },
    { id: 11, name: "Solar", category: "Energy", description: "Commercial and industrial rooftop solar PV.", image: img("photo-1509391366360-2e959784a276"), published: false },
];

export const initialProjects = [
    { id: 1, name: "Azimpur Govt. Colony", location: "Dhaka", year: "2022", lifts: 12, description: "KONE elevators installed across a large government residential community.", image: img("photo-1545324418-cc1a3fa10c00"), featured: true },
    { id: 2, name: "Bangladesh Secretariat", location: "Dhaka", year: "2021", lifts: 8, description: "High-security executive elevators with biometric floor access.", image: img("photo-1460317442991-0ec209397118"), featured: true },
    { id: 3, name: "BSMMU", location: "Dhaka", year: "2020", lifts: 16, description: "Antibacterial stainless steel cabins and wide bed lifts for the university hospital.", image: img("photo-1519494026892-80bbd2d6fd0d"), featured: true },
    { id: 4, name: "Dhaka Cantonment", location: "Dhaka", year: "2023", lifts: 10, description: "High-durability, zero-vibration systems across military facilities.", image: img("photo-1487958449943-2429e8be8625"), featured: true },
];

export const MEDIA_TYPES = ["Photo", "Video", "Brochure", "News"];

export const initialMedia = [
    { id: 1, title: "Modern Glass Building", type: "Photo", url: img("photo-1486406146926-c627a92ad1ab"), date: daysAgo(4) },
    { id: 2, title: "Quality Fabrication", type: "Photo", url: img("photo-1565008447742-97f6f38c985c"), date: daysAgo(8) },
    { id: 3, title: "Contemporary Office Interior", type: "Photo", url: img("photo-1497366216548-37526070297c"), date: daysAgo(10) },
    { id: 4, title: "City Skyline Project", type: "Photo", url: img("photo-1477959858617-67f85cf4f1df"), date: daysAgo(14) },
    { id: 5, title: "Why Regular Lift Maintenance Matters", type: "News", url: img("photo-1509391366360-2e959784a276"), date: daysAgo(20) },
    { id: 6, title: "Hasnain Lift Product Catalogue", type: "Brochure", url: img("photo-1581092160562-40aa08e78837"), date: daysAgo(26) },
];

export const initialFaqs = [
    { id: 1, question: "Why should I choose Hasnain Lift?", answer: "Hasnain Lift delivers safe, reliable, and customized elevator solutions backed by decades of industry experience.", published: true },
    { id: 2, question: "What types of lifts does Hasnain Lift offer?", answer: "Passenger, capsule, hospital, cargo, home and car parking lifts, as well as escalators.", published: true },
    { id: 3, question: "Are Hasnain Lift products manufactured in Bangladesh?", answer: "Yes. Since 2018 we manufacture lifts at our own facility in Bangladesh.", published: true },
    { id: 4, question: "Are Hasnain Lift products safe?", answer: "Every lift is tested in our 50-meter Testing Tower and includes multiple safety systems.", published: true },
    { id: 5, question: "Can I customize my elevator?", answer: "Yes — cabin size, finishes, lighting, doors and control panels can all be customized.", published: true },
    { id: 6, question: "How can I get a quotation?", answer: "Fill in the inquiry form or call our direct line for a custom proposal.", published: true },
];

export const initialOffices = [
    { id: 1, division: "Dhaka", type: "Head Office", address: "PRAN Center, 105 Middle Badda, Dhaka-1212", phone: "+0800-7777777", active: true },
    { id: 2, division: "Chittagong", type: "Sales Office", address: "Chittagong, Bangladesh", phone: "+0800-7777777", active: true },
    { id: 3, division: "Sylhet", type: "Sales Office", address: "Sylhet, Bangladesh", phone: "+0800-7777777", active: true },
    { id: 4, division: "Rajshahi", type: "Sales Office", address: "Rajshahi, Bangladesh", phone: "+0800-7777777", active: true },
    { id: 5, division: "Khulna", type: "Sales Office", address: "KDA Commercial Avenue, Royal Moar, Khulna-9100", phone: "01769696599", active: true },
    { id: 6, division: "Barisal", type: "Sales Office", address: "Barisal, Bangladesh", phone: "+0800-7777777", active: true },
    { id: 7, division: "Rangpur", type: "Sales Office", address: "Rangpur, Bangladesh", phone: "+0800-7777777", active: true },
    { id: 8, division: "Mymensingh", type: "Sales Office", address: "Mymensingh, Bangladesh", phone: "+0800-7777777", active: true },
];

export const initialSettings = {
    companyName: "Hasnain Lift",
    tagline: "Elevating Luxury. Redefining Motion.",
    phone: "+0800-7777777",
    email: "hasnainlift.bd@gmail.com",
    address: "PRAN Center, 105 Middle Badda, Dhaka-1212",
    facebook: "",
    youtube: "",
    linkedin: "",
    seoTitle: "Hasnain Lift — Premium Elevator Solutions in Bangladesh",
    seoDescription: "Safe, smart and energy-efficient lifts for residential, commercial and industrial buildings.",
    maintenanceMode: false,
    emailNotifications: true,
};

// Small helper
export const formatDate = (iso) =>
    new Date(iso).toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

