import Hero from "../assets/newimg/newbanner.png";
export const heroData = {
  title: "Meals With Dignity. Hope On Every Plate.",
  subtitle:
    "Nana Ki Rasoi (“My Grandfather’s Kitchen”) is a woman-led and run non-profit, creating inclusive community kitchens, where anyone can enjoy a nourishing meal and pay what they can.",
  image: Hero,
  cta: {
    primary: "Donate Now",
    secondary: "Learn More",
  },
};

import image1 from "../assets/newimg/b2.png";
import compassionImg from "../assets/newimg/compasion.jpeg";
import dignityImg from "../assets/newimg/Dignity.jpeg";
import communityImg from "../assets/newimg/community.jpeg";
import belongingImg from "../assets/newimg/belonging.jpeg";
import integrityImg from "../assets/newimg/Integrity.jpeg";

export const aboutData = {
  mission:
    "At Nana Ki Rasoi, we are working to build community kitchens where anyone can access a warm, nutritious meal in a space that feels welcoming and respectful. We believe hunger is not just about food; it is also about dignity, comfort, and the need to feel cared for. Our mission is to make hunger relief more humane, one meal at a time.",

  vision: "A world where no one has to choose between hunger and dignity.",

  values: [
    {
      title: "Compassion",
      image: compassionImg,
    },
    {
      title: "Dignity",
      image: dignityImg,
    },
    {
      title: "Community",
      image: communityImg,
    },
    {
      title: "Belonging",
      image: belongingImg,
    },
    {
      title: "Integrity",
      image: integrityImg,
    },
  ],

  stats: [
    { number: "2000+", label: "Meals Served" },
    { number: "200+", label: "Families Helped" },
  ],

  image: image1,
};

const images = import.meta.glob(
  "../assets/image/*.{jpg,jpeg,png,webp,gif,svg,JPG,JPEG,PNG,WEBP,GIF,SVG}",
  {
    eager: true,
    import: "default",
  },
);

export const galleryImages = Object.values(images)
  .sort() // serial order maintain karega
  .map((img, index) => ({
    id: index + 1,
    url: img,
    title: `Image ${index + 1}`,
    description: `Gallery image ${index + 1}`,
  }));

export const blogPosts = [
  {
    id: 1,
    title: "The Impact of Community Kitchens in Fighting Hunger",
    excerpt:
      "Discover how our community kitchens are making a difference in the lives of thousands of families struggling with food insecurity.",
    date: "2024-03-15",
    author: "Priya Sharma",
    category: "Impact Stories",
    image: "https://images.unsplash.com/photo-1593113628609-8e2e4e6d6f8e",
    readTime: "5 min read",
  },
  {
    id: 2,
    title: "Volunteer Spotlight: Meet Our Everyday Heroes",
    excerpt:
      "Our volunteers are the backbone of Nanakirasoi. Read inspiring stories of people who dedicate their time to serve the community.",
    date: "2024-03-10",
    author: "Rajesh Kumar",
    category: "Volunteers",
    image: "https://images.unsplash.com/photo-1593113616828-6f22bca04804",
    readTime: "4 min read",
  },
  {
    id: 3,
    title: "Nutrition Matters: Beyond Just Filling Stomachs",
    excerpt:
      "Learn about our approach to providing not just food, but nutritious meals that support health and well-being.",
    date: "2024-03-05",
    author: "Dr. Anjali Desai",
    category: "Health & Nutrition",
    image: "https://images.unsplash.com/photo-1593113617596-f6b3e2b3f8b1",
    readTime: "6 min read",
  },
  {
    id: 4,
    title: "How Your Donation Makes a Real Difference",
    excerpt:
      "Transparency matters. See exactly how your contributions are used to feed families and create lasting impact.",
    date: "2024-02-28",
    author: "Vikram Patel",
    category: "Transparency",
    image: "https://images.unsplash.com/photo-1593113598332-cd288d64955e",
    readTime: "4 min read",
  },
];

// export const testimonials = [
//   {
//     id: 1,
//     name: "Arjun Mehta",
//     role: "Volunteer",
//     content:
//       "Volunteering with Nana Ki Rasoi has been the most rewarding experience. Seeing the smiles on people's faces when they receive a warm meal is priceless.",
//     rating: 5,
//     location: "Delhi",
//   },
//   {
//     id: 2,
//     name: "Lakshmi Iyer",
//     role: "Monthly Donor",
//     content:
//       "I've been donating to Nana Ki Rasoi regularly. Their transparency and genuine impact on communities make me proud to support their mission.",
//     rating: 5,
//     location: "Delhi",
//   },
//   {
//     id: 3,
//     name: "Mohammed Ansari",
//     role: "Beneficiary",
//     content:
//       "The respect and dignity with which Nana Ki Rasoi serves food is remarkable. They don't just feed stomachs, they feed souls with compassion.",
//     rating: 5,
//     location: "Delhi",
//   },
//   {
//     id: 4,
//     name: "Ramesh Gupta",
//     role: "Volunteer",
//     content:
//       "I've worked with many NGOs, but Nana Ki Rasoi's dedication to their cause and efficient operations stand out. A truly impactful organization.",
//     rating: 5,
//     location: "Delhi",
//   },
// ];

export const faqs = [
  {
    id: 1,
    question: "⁠What is Nana Ki Rasoi?",
    answer:
      "Nana Ki Rasoi is building dignity-first community kitchens where anyone can access a warm, nutritious meal in a welcoming and respectful space and pay what they can.",
  },
  {
    id: 2,
    question: "What makes Nana Ki Rasoi different?",
    answer:
      "Our focus is on dignity, not charity. We want to create spaces where people can sit, eat, and feel cared for, not stand in line for handouts.",
  },
  {
    id: 3,
    question: "Who can access meals at Nana Ki Rasoi?",
    answer:
      "Our vision is to create spaces that are open and welcoming to anyone who needs a meal, without judgment or exclusion.",
  },
  {
    id: 4,
    question: "⁠What does “pay what you can” mean?",
    answer:
      "Those who are able to contribute may do so, while those who cannot are still welcomed and served with the same dignity and care.",
  },
  {
    id: 5,
    question: " ⁠How does Nana Ki Rasoi help reduce hunger?",
    answer:
      "We aim to reduce hunger through community kitchens that provide fresh meals in dignified spaces, while also strengthening community care and support.",
  },
  {
    id: 6,
    question: "How can I donate or support your work?",
    answer:
      "You can support us through financial contributions, in-kind donations, volunteering, partnerships, or by helping spread the word.",
  },
  {
    id: 7,
    question: "What kinds of donations do you accept?",
    answer:
      "We accept monetary support as well as essentials such as groceries, kitchen supplies, clothing, books, educational materials, and hygiene products, depending on current needs.",
  },
  {
    id: 8,
    question: "⁠How will my donation be used?",
    answer:
      "Donations support meal preparation, kitchen setup, daily operations, staff support, and other community-responsive initiatives.",
  },
  {
    id: 9,
    question: "Do you accept food donations?",
    answer:
      "Yes, depending on our current requirements and quality standards. We request that food donations be coordinated with us in advance.",
  },
  {
    id: 10,
    question: " ⁠How do you ensure food quality and safety?",
    answer:
      "We are committed to clean preparation practices, careful handling, and responsible sourcing to ensure meals are safe and nutritious.",
  },
  {
    id: 11,
    question: " ⁠Can I volunteer with Nana Ki Rasoi?",
    answer:
      "Yes. We welcome people who want to contribute their time and skills to support our work as we grow.",
  },
  {
    id: 12,
    question: "Can organizations or businesses collaborate with you?",
    answer:
      "Yes. We welcome partnerships through sponsorship, in-kind support, employee volunteering, and other collaborative initiatives.",
  },
  {
    id: 13,
    question: "Where do you currently operate?",
    answer:
      "We are currently focused on building our work in Delhi, with the vision of expanding over time.",
  },
  {
    id: 14,
    question: "How can I stay updated on your activities?",
    answer:
      "You can stay updated through our website and social media channels, where we share stories, milestones, and opportunities to get involved.",
  },
];

export const donationOptions = [
  {
    id: 1,
    amount: "1000",
    popular: false,
  },
  {
    id: 2,
    amount: "2500",
    popular: false,
  },
  {
    id: 3,
    amount: "5000",
    popular: false,
  },
  {
    id: 4,
    amount: "10,000",
    popular: true,
  },
];

export const programs = [
  {
    id: 1,
    title: "Community Kitchens",
    description:
      "We are building welcoming community kitchens where anyone can access a warm, nutritious meal in a space rooted in dignity, respect, and belonging.",
    icon: "home",
  },
  {
    id: 2,
    title: "Mobile Food Vans",
    description:
      "Our mobile food vans are designed to reach communities where access to reliable meals is limited, helping us take food and care directly to people who need it most.",
    icon: "truck",
  },
  {
    id: 3,
    title: "Women-Led Livelihoods",
    description:
      "We want Nana Ki Rasoi to create meaningful livelihood opportunities for women, enabling them to play a central role in running and sustaining community-based food initiatives.",
    icon: "book",
  },
  {
    id: 4,
    title: "Community Support Projects",
    description:
      "Beyond meals, we hope to support people through small, need-based initiatives such as clothing drives, hygiene support, educational materials, and other essentials.",
    icon: "utensils",
  },
  {
    id: 5,
    title: "Festival & Seasonal Food Drives",
    description:
      "During festivals and other key moments in the year, we organize special food drives to ensure that more people can experience comfort, celebration, and care through a shared meal.",
    icon: "heart",
  },
  {
    id: 6,
    title: "Emergency Relief Support",
    description:
      "In times of crisis or urgent need, we aim to respond with immediate food support and essential supplies for affected individuals and families.",
    icon: "shield",
  },
];

export const contactInfo = {
  email: "samira.verma@nkrfoundation.com",
  phone: "+91 96509 14276",
  address:
    "Registered Office: SDS NRI Residency, Tower 4-603, Sector 45, Noida, Uttar Pradesh - 201303",
  socialMedia: {
    facebook: "https://facebook.com/nanakirasoiasdf",
    whatsapp: "https://wa.me/+919625460069",
    instagram: "https://instagram.com/nanakirasoiasdf",
    linkedin: "https://linkedin.com/company/nanakirasoiasdf",
  },
};

// ===============================
// FOOD DRIVE 06 (NEW) - food1
// ===============================

import food6_1 from "../assets/food6/1.jpeg";
import food6_2 from "../assets/food6/2.jpeg";
import food6_3 from "../assets/food6/3.jpeg";
import food6_4 from "../assets/food6/4.jpeg";
import food6_5 from "../assets/food6/5.jpeg";
import food6_6 from "../assets/food6/6.jpeg";
import food6_7 from "../assets/food6/7.jpeg";
import food6_8 from "../assets/food6/8.jpeg";
import food6_9 from "../assets/food6/9.jpeg";
import food6_10 from "../assets/food6/10.jpeg";
import food6_11 from "../assets/food6/11.jpeg";
import food6_12 from "../assets/food6/12.jpeg";
import food6_13 from "../assets/food6/13.jpeg";
import food6_14 from "../assets/food6/14.jpeg";
import food6_15 from "../assets/food6/15.jpeg";
import food6_16 from "../assets/food6/16.jpeg";
import food6_17 from "../assets/food6/17.jpeg";
import food6_18 from "../assets/food6/18.jpeg";
import food6_19 from "../assets/food6/19.jpeg";
import food6_20 from "../assets/food6/20.jpeg";
import food6_21 from "../assets/food6/21.jpeg";
import food6_22 from "../assets/food6/22.jpeg";

// ===============================
// FOOD DRIVE 05 - food1
// ===============================

import food1_1 from "../assets/food1/1.jpeg";
import food1_2 from "../assets/food1/2.jpeg";
import food1_3 from "../assets/food1/3.jpeg";
import food1_4 from "../assets/food1/4.jpeg";
import food1_5 from "../assets/food1/5.jpeg";
import food1_6 from "../assets/food1/6.jpeg";
import food1_7 from "../assets/food1/7.jpeg";
import food1_8 from "../assets/food1/8.jpeg";
import food1_9 from "../assets/food1/9.jpeg";
import food1_10 from "../assets/food1/10.jpeg";
import food1_11 from "../assets/food1/11.jpeg";
import food1_12 from "../assets/food1/12.jpeg";
import food1_13 from "../assets/food1/13.jpeg";
import food1_14 from "../assets/food1/14.jpeg";
import food1_15 from "../assets/food1/15.jpeg";
import food1_16 from "../assets/food1/16.jpeg";
import food1_17 from "../assets/food1/17.jpeg";
import food1_18 from "../assets/food1/18.jpeg";
import food1_19 from "../assets/food1/19.jpeg";
// import food1_20 from "../assets/food1/20.jpeg";
import food1_21 from "../assets/food1/21.jpeg";
// import food1_22 from "../assets/food1/22.jpeg";

// ===============================
// FOOD DRIVE 04 - food2
// ===============================

import food2_1 from "../assets/food2/1.jpeg";
import food2_2 from "../assets/food2/2.jpeg";
import food2_3 from "../assets/food2/3.jpeg";
import food2_4 from "../assets/food2/4.jpeg";
import food2_5 from "../assets/food2/5.jpeg";
import food2_6 from "../assets/food2/6.jpeg";
import food2_7 from "../assets/food2/7.jpeg";
import food2_8 from "../assets/food2/8.jpeg";
import food2_9 from "../assets/food2/9.jpeg";
import food2_10 from "../assets/food2/10.jpeg";
import food2_11 from "../assets/food2/11.jpeg";
import food2_12 from "../assets/food2/12.jpeg";
import food2_13 from "../assets/food2/13.jpeg";
import food2_14 from "../assets/food2/14.jpeg";
import food2_15 from "../assets/food2/15.jpeg";
import food2_16 from "../assets/food2/16.jpeg";
import food2_17 from "../assets/food2/17.jpeg";
import food2_18 from "../assets/food2/18.jpeg";

// ===============================
// FOOD DRIVE 03 - food3
// ===============================

// HEIC ko JPG me convert karne ke baad
// extension .jpg use karein

import food3_1 from "../assets/food3/1.jpeg";
import food3_2 from "../assets/food3/2.jpeg";
import food3_3 from "../assets/food3/3.jpeg";
import food3_4 from "../assets/food3/4.jpeg";
import food3_5 from "../assets/food3/5.jpeg";
import food3_6 from "../assets/food3/6.jpeg";
import food3_7 from "../assets/food3/7.jpeg";
import food3_8 from "../assets/food3/8.jpeg";
import food3_9 from "../assets/food3/9.jpeg";
import food3_10 from "../assets/food3/10.jpeg";
import food3_11 from "../assets/food3/11.jpeg";
import food3_12 from "../assets/food3/12.jpeg";
import food3_13 from "../assets/food3/13.jpeg";
import food3_14 from "../assets/food3/14.jpeg";
import food3_15 from "../assets/food3/15.jpeg";
import food3_16 from "../assets/food3/16.jpeg";
import food3_17 from "../assets/food3/17.jpeg";
import food3_18 from "../assets/food3/18.jpeg";

// ===============================
// FOOD DRIVE 02 - food4
// ===============================

import food4_1 from "../assets/food4/1.jpeg";
import food4_2 from "../assets/food4/2.jpeg";
import food4_3 from "../assets/food4/3.jpeg";
import food4_4 from "../assets/food4/4.jpeg";
import food4_5 from "../assets/food4/5.jpeg";
import food4_6 from "../assets/food4/6.jpeg";
import food4_7 from "../assets/food4/7.jpeg";
import food4_8 from "../assets/food4/8.jpeg";
import food4_9 from "../assets/food4/9.jpeg";
import food4_10 from "../assets/food4/10.jpeg";
import food4_11 from "../assets/food4/11.jpeg";
import food4_12 from "../assets/food4/12.jpeg";
import food4_13 from "../assets/food4/13.jpeg";
import food4_14 from "../assets/food4/14.jpeg";
import food4_15 from "../assets/food4/15.jpeg";
import food4_16 from "../assets/food4/16.jpeg";
import food4_17 from "../assets/food4/17.jpeg";

// ===============================
// FOOD DRIVE 01 - food5
// ===============================

// HEIC ko JPG me convert karne ke baad
import food5_1 from "../assets/food5/1.jpeg";
import food5_2 from "../assets/food5/2.jpeg";
import food5_3 from "../assets/food5/3.jpeg";
import food5_4 from "../assets/food5/4.jpeg";
import food5_5 from "../assets/food5/5.jpeg";
import food5_6 from "../assets/food5/6.jpeg";
import food5_7 from "../assets/food5/7.jpeg";
import food5_8 from "../assets/food5/8.jpeg";
import food5_9 from "../assets/food5/9.jpeg";

// ======================================================
// GALLERY ALBUMS
// ======================================================

export const galleryAlbums = [
  // FOOD DRIVE 06 (NEWEST)
  {
    id: 6,
    title: "Food Drive 06",
    date: "NOVEMBER 2026", // Update with the actual date
    location: "JLN Cluster RHA",

    cover: food6_22,

    description:
      "Nana Ki Rasoi served meals to 100 people at the JLN cluster in collaboration with the Robin Hood Army, a volunteer-led organisation working to tackle hunger. The drive was funded by an individual donor in memory of a relative on their death anniversary, supporting our shared commitment to making food accessible with dignity.",

    photos: [
      { id: 601, url: food6_1 },
      { id: 602, url: food6_2 },
      { id: 603, url: food6_3 },
      { id: 604, url: food6_4 },
      { id: 605, url: food6_5 },
      { id: 606, url: food6_6 },
      { id: 607, url: food6_7 },
      { id: 608, url: food6_8 },
      { id: 609, url: food6_9 },
      { id: 610, url: food6_10 },
      { id: 611, url: food6_11 },
      { id: 612, url: food6_12 },
      { id: 613, url: food6_13 },
      { id: 614, url: food6_14 },
      { id: 615, url: food6_15 },
      { id: 616, url: food6_16 },
      { id: 617, url: food6_17 },
      { id: 618, url: food6_18 },
      { id: 619, url: food6_19 },
      { id: 620, url: food6_20 },
      { id: 621, url: food6_21 },
      { id: 622, url: food6_22 },
    ],
  },

  // FOOD DRIVE 05
  {
    id: 5,
    title: "Food Drive 05",
    date: "August 2026",
    location: "Sant Nagar & Okhla",

    cover: food1_7,

    description:
      "Around 20 young performers from WeBhor Foundation, an NGO working with children in Uttarakhand, visited Delhi to showcase their talents in music, singing and dance. Nana Ki Rasoi provided meals on all three days of their visit, delivering to their accommodation in Sant Nagar and to their rehearsal and performance venue in Okhla; supporting the group as they shared what they had learned.",

    photos: [
      { id: 501, url: food1_1 },
      { id: 502, url: food1_2 },
      { id: 503, url: food1_3 },
      { id: 504, url: food1_4 },
      { id: 505, url: food1_5 },
      { id: 506, url: food1_6 },
      { id: 507, url: food1_7 },
      { id: 508, url: food1_8 },
      { id: 509, url: food1_9 },
      { id: 510, url: food1_10 },
      { id: 511, url: food1_11 },
      { id: 512, url: food1_12 },
      { id: 513, url: food1_13 },
      { id: 514, url: food1_14 },
      { id: 515, url: food1_15 },
      { id: 516, url: food1_16 },
      { id: 517, url: food1_17 },
      { id: 518, url: food1_18 },
      { id: 519, url: food1_19 },
      // { id: 520, url: food1_20, title: "Volunteers" },
      { id: 521, url: food1_21 },
      // { id: 522, url: food1_22, title: "Food Distribution" },
    ],
  },

  // FOOD DRIVE 04
  {
    id: 4,
    title: "Food Drive 04",
    date: "15 August 2026",
    location: "Harkesh Nagar",

    cover: food2_1,

    description:
      "On 15 August, the NGO Anurvana, which supports children and young people from low-income communities through education, skills training and theatre, marked Independence Day with a showcase where children shared what they had learned in music and dance with their parents and other guests. Nana Ki Rasoi provided meals for 125 people, including children, parents, staff and volunteers, supporting a day of creativity and celebration.",

    photos: [
      { id: 401, url: food2_1 },
      { id: 402, url: food2_2 },
      { id: 403, url: food2_3 },
      { id: 404, url: food2_4 },
      { id: 405, url: food2_5 },
      { id: 406, url: food2_6 },
      { id: 407, url: food2_7 },
      { id: 408, url: food2_8 },
      { id: 409, url: food2_9 },
      { id: 410, url: food2_10 },
      { id: 411, url: food2_11 },
      { id: 412, url: food2_12 },
      { id: 413, url: food2_13 },
      { id: 414, url: food2_14 },
      { id: 415, url: food2_15 },
      { id: 416, url: food2_16 },
      { id: 417, url: food2_17 },
      { id: 418, url: food2_18 },
    ],
  },

  // FOOD DRIVE 03
  {
    id: 3,
    title: "Food Drive 03",
    date: "June 2026",
    location: "Garhi (East of Kailash)",

    cover: food3_18,

    description:
      "The NGO, Laughing Home for Disabled supports children with special needs through education, nutrition and activities that encourage learning and personal development. At the school’s request, Nana Ki Rasoi provided juice, fruit and other snacks for 55 children.",

    photos: [
      { id: 301, url: food3_1 },
      { id: 302, url: food3_2 },
      { id: 303, url: food3_3 },
      { id: 304, url: food3_4 },
      { id: 305, url: food3_5 },
      { id: 306, url: food3_6 },
      { id: 307, url: food3_7 },
      { id: 308, url: food3_8 },
      { id: 309, url: food3_9 },
      { id: 310, url: food3_10 },
      { id: 311, url: food3_11 },
      { id: 312, url: food3_12 },
      { id: 313, url: food3_13 },
      { id: 314, url: food3_14 },
      { id: 315, url: food3_15 },
      { id: 316, url: food3_16 },
      { id: 317, url: food3_17 },
    ],
  },

  // FOOD DRIVE 02
  {
    id: 2,
    title: "Food Drive 02",
    date: "November 2025",
    location: "Chittaranjan Park",

    cover: food4_16,

    description:
      "Nana Ki Rasoi served meals to 100 people at a marketplace in Chittaranjan Park, Delhi. People could walk up and collect a meal, reflecting our commitment to making food accessible within the community and serving everyone with dignity.",

    photos: [
      { id: 201, url: food4_1 },
      { id: 202, url: food4_2 },
      { id: 203, url: food4_3 },
      { id: 204, url: food4_4 },
      { id: 205, url: food4_5 },
      { id: 206, url: food4_6 },
      { id: 207, url: food4_7 },
      { id: 208, url: food4_8 },
      { id: 209, url: food4_9 },
      { id: 210, url: food4_10 },
      { id: 211, url: food4_11 },
      { id: 212, url: food4_12 },
      { id: 213, url: food4_13 },
      { id: 214, url: food4_14 },
      { id: 215, url: food4_15 },
      { id: 216, url: food4_16 },
      { id: 217, url: food4_17 },
    ],
  },

  // FOOD DRIVE 01
  {
    id: 1,
    title: "Food Drive 01",
    date: "July 2025",
    location: "Moolchand",

    cover: food5_4,

    description:
      "Nana Ki Rasoi’s first food drive took place at a petrol pump, where we served meals to 100 people. The drive put our mission into practice, i.e. to make food accessible within the community and serve people with dignity.",

    photos: [
      { id: 101, url: food5_1 },
      { id: 102, url: food5_2 },
      { id: 103, url: food5_3 },
      { id: 104, url: food5_4 },
      { id: 105, url: food5_5 },
      { id: 106, url: food5_6 },
      { id: 107, url: food5_7 },
      { id: 108, url: food5_8 },
      { id: 109, url: food5_9 },
    ],
  },
];
