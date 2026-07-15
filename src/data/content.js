// src/data/content.js

export const BUSINESS = {
    name: "Kashish Wall Decor",
    tagline: "A Complete Unit of Interior & Exterior",
    address: "BHAGWAN SHRI VISHWAKARMA CHOWK, kathal Road, Jyoti Nagar, Karnal, Haryana 132001",
    city: "Karnal, Haryana",
    hours: "Mon – Sat · 10:00 AM – 8:00 PM",

    contacts: [
        {
            name: "Bittu",
            phone: "8708139083",
            display: "+91 87081-39083",
        },
        {
            name: "Ajay",
            phone: "9817345277",
            display: "+91 98173-45277",
        },

    ],
};

export const NAV_LINKS = [
    {
        id: "home",
        label: "Home",
    },
    {
        id: "services",
        label: "Services",
    },
    {
        id: "gallery",
        label: "Gallery",
    },
    {
        id: "about",
        label: "About",
    },
    {
        id: "contact",
        label: "Contact",
    },
];

export const WHATSAPP_MESSAGE =
    "Hi Kashish Wall Decor, I'd like to know more about your interior & exterior services.";

export const buildWhatsAppLink = (phone, message = WHATSAPP_MESSAGE) => {
    return `https://wa.me/91${phone}?text=${encodeURIComponent(message)}`;
};
export const HERO_IMAGE =
    "https://sp-ao.shortpixel.ai/client/to_auto,q_lossless,ret_img/https://www.orientbell.com/blog/wp-content/uploads/2023/03/get-geometric.webp";

export const ABOUT_IMAGE =
    "https://images.unsplash.com/photo-1664638413302-d1ca29ac885b?crop=entropy&cs=srgb&fm=jpg&q=85&w=1200";

export const STATS = [
    {
        value: "400+",
        label: "Happy Clients",
    },
    {
        value: "7+",
        label: "Years Experience",
    },
    {
        value: "7",
        label: "Premium Services",
    },
    {
        value: "100%",
        label: "Customer Satisfaction",
    },
];

export const SERVICES = [
    {
        id: "pvc",
        title: "PVC Wall Panels",
        subtitle: "Elegant • Waterproof • Durable",
        image:
            "https://www.shanghaiinteriors.com/images/pvc-wall-panel.jpg",
    },

    {
        id: "wallpaper",
        title: "Luxury Wallpaper",
        subtitle: "Textures • Murals • Premium Finish",
        image:
            "https://www.krutik.in/cdn/shop/files/001_0f34bee0-34d2-4af1-ae64-1e99010db7c8.jpg?v=1747807653&width=1000",
    },

    {
        id: "flooring",
        title: "Wooden Flooring",
        subtitle: "Warm • Premium • Modern",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWMqzeYhHDB1QbBucWMWKxwBBMzB0U26DHWgSV1epN_CwBltQdMXTb9_o&s=10",
    },

    {
        id: "blinds",
        title: "Window Blinds",
        subtitle: "Roller • Zebra • Roman",
        image:
            "https://5.imimg.com/data5/SELLER/Default/2024/8/440593215/HH/WI/PN/41318726/interior-venetian-window-blind-500x500.jpg",
    },

    {
        id: "hpl",
        title: "HPL Cladding",
        subtitle: "Exterior Solutions",
        image:
            "https://5.imimg.com/data5/SELLER/Default/2024/1/378301072/WF/FK/BZ/21614612/hpl-cladding.jpg",
    },

    {
        id: "acp",
        title: "ACP Cladding",
        subtitle: "Commercial & Residential",
        image:
            "https://spcdn.shortpixel.ai/spio/ret_img,q_cdnize,to_webp,s_webp/sp-ao.shortpixel.ai/client/to_webp,q_lossy,ret_img/www.aluwallacp.com/wp-content/uploads/2025/06/Aluwall-ACP-sheet-Sample-.jpg",
    },

    {
        id: "grass",
        title: "Artificial Grass",
        subtitle: "Balcony • Terrace • Garden",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3_z4ghVyxYJh3a0oJXfB7dyG4YGYPcxjkb3_I7kVaDFBY0tesEN47ow9j&s=10",
    },
];

export const GALLERY_CATEGORIES = [
    "All",
    "Living Room",
    "Bedroom",
    "Office",
    "Exterior",
];

export const GALLERY = [
    {
        category: "Living Room",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80",
        title: "Luxury Living"
    },
    {
        category: "Bedroom",
        image: "https://images.unsplash.com/photo-1616594039964-5b0f9e3fdc8b?w=1200&q=80",
        title: "Modern Bedroom"
    },
    {
        category: "Office",
        image: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1200&q=80",
        title: "Corporate Interior"
    },
    {
        category: "Exterior",
        image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1200&q=80",
        title: "Modern Exterior"
    },
    {
        category: "Living Room",
        image: "https://images.unsplash.com/photo-1484154218962-a197022b5858?w=1200&q=80",
        title: "Wood Flooring"
    },
    {
        category: "Bedroom",
        image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=1200&q=80",
        title: "Wallpaper Design"
    },
];

import {
    Sparkles,
    ShieldCheck,
    Clock3,
    Paintbrush,
} from "lucide-react";

export const WHY_CHOOSE_US = [
    {
        icon: Sparkles,
        title: "Premium Materials",
        text: "We use only high-quality PVC panels, wallpapers, flooring and cladding materials sourced from trusted brands.",
    },
    {
        icon: Paintbrush,
        title: "Expert Installation",
        text: "Our experienced craftsmen ensure flawless fitting with attention to every detail.",
    },
    {
        icon: Clock3,
        title: "On-Time Delivery",
        text: "Every project is completed within the committed timeline without compromising quality.",
    },
    {
        icon: ShieldCheck,
        title: "Trusted Service",
        text: "Hundreds of satisfied homeowners and businesses trust Kashish Wall Decor for beautiful interiors.",
    },
];


export const TESTIMONIALS = [
    {
        name: "Rahul Sharma",
        role: "Homeowner · Sector 7, Karnal",
        quote:
            "Bittu bhai and his team transformed our drawing room with PVC panels and wallpaper. Neat work, finished a day early — and the price was exactly what he quoted.",
    },
    {
        name: "Neha Gupta",
        role: "Office Manager · Panipat",
        quote:
            "Our ACP cladding project was completed exactly on schedule. The finish is premium and our office now has a completely new identity.",
    },
    {
        name: "Manpreet Singh",
        role: "Homeowner · Karnal",
        quote:
            "Wooden flooring installation was flawless. The team was punctual, professional and left the site spotless after completion.",
    },
    {
        name: "Anita Verma",
        role: "Homeowner · Model Town",
        quote:
            "The wallpaper and blinds completely changed the look of our living room. Highly recommended for anyone renovating their home.",
    },
];


export const CONTACT = {
    address:
        "BHAGWAN SHRI VISHWAKARMA CHOWK, kathal Road, Jyoti Nagar, Karnal, Haryana 132001",

    hours: "Mon – Sat · 10:00 AM – 8:00 PM",

    phones: [
        {
            name: "Bittu",
            number: "+91 87081-39083",
            whatsapp: "918708139083",
        },
        {
            name: "Ajay",
            number: "+91 98173-45277",
            whatsapp: "919817345277",
        },

    ],

    services: [
        "PVC Panels",
        "Wallpaper",
        "Wooden Flooring",
        "Blinds",
        "HPL Cladding",
        "ACP Cladding",
        "Artificial Grass",
    ],

    map:
        "https://www.google.com/maps?q=Kashish%20Wall%20Decor,%20BHAGWAN%20SHRI%20VISHWAKARMA%20CHOWK,%20Kaithal%20Road,%20Jyoti%20Nagar,%20Karnal,%20Haryana%20132001&output=embed",
};