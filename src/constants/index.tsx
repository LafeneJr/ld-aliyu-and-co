import Tax1 from "../../src/assets/Tax1.jfif"
import Tax2 from "../../src/assets/Tax2.jfif"
import Tax6 from "../../src/assets/Tax6.jfif"
import Tax4 from "../../src/assets/Tax4.jfif"
import Tax7 from "../../src/assets/Tax7.jfif"
import Tax8 from "../../src/assets/Tax8.jfif"
import Tax9 from "../../src/assets/Tax9.jfif"
import Tax12 from "../../src/assets/Tax12.jfif"

import personal1 from "../assets/personal1.jfif"
import personal2 from "../assets/personal2.jfif"
import personal3 from "../assets/personal3.jfif"


{/*HERO CONTENTS */}
export const Hero_Content = {    
    badgeText: "🚀 New Tax-Laws: Tax Rates to be increase to 20% by 2026!",
    mainHeading: "Smart Accounting for \n Growing Businesses",
    subHeading:
    `We help you handle your taxes, manage your records, and make informed
    financial decisions so you can focus on what really matters.`,
    callToAction: {
        primary: "Get a Free Consultation",
        secondary: "View Our Services",
    },
    trustedByText: "Certified Accountants by the Top Assosiations in Nigeria",
};

{/* BRANDS LOGOS */}

export const Brand_Logos = {
    brand: {
        brand1: "Streamerzz💻",
        brand2: "CreatorsVibez🎧",
        brand3: "Lifestyle...🎤",
        brand4: "Ingram.com📺",
    },
    //add other logos later.....
};


{/* CAROUSEL IMAGES */}
export const images: string[] = [
  Tax1,
  Tax2,
  Tax6,
  Tax4,
  Tax7,
];

{/*SERVICES CONTENTS */}
export const Our_Services = {
    sectionTitle: "Our Services",
    services: [
        {
            title: "Tax Filing & Compliance",
            desc: "Accurate, on-time tax preparation for your business.",
            imageSrc: Tax8,
        },
        {
            title: "Bookkeeping & Record Keeping",
            desc: "Organized financial data for better decision making.",
            imageSrc: Tax12,
        },
        {
            title: "Audit & Financial Review",
            desc: "Ensure accuracy and compliance in your financial reports.",
            imageSrc: Tax9,
        },
    ]
}


{/*TESTIMONIAL CONTENTS */}
export const Testimonials_Comments = {
    sectionTitle: "What Our Clients Say",
    reviews: [
        {
        name: "Abdul Rahman",
        company: "SwiftTrade Ltd.",
        quote: "PrimeLedger helped us streamline our tax filings and keep our books clean. Highly professional and responsive team!",
        image: personal1,
        },
        {
        name: "Zainab Yusuf",
        company: "Golden Foods Enterprise",
        quote: "They simplified our accounting process. Now we know exactly where our money goes every month!",
        image: personal2,
        },
        {
        name: "Emeka Okoro",
        company: "BrightTech Solutions",
        quote: "Their audit service was thorough and insightful. I recommend them to any serious business owner.",
        image: personal3,
        },
    ]
}

