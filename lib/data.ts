import { type StaticImageData } from "next/image";
import majukImg from "@/public/assets/majuk.jpg";
import campImg from "@/public/assets/camp.jpg";
import nucleusImg from "@/public/assets/nucleus.jpg";
import origginImg from "@/public/assets/origgin.jpg";
import chinaImg from "@/public/assets/china.jpg";
import microImg from "@/public/assets/micro.jpg";
import govImg from "@/public/assets/gov.jpg";
import misImg from "@/public/assets/mis.jpg";
import sutMisImg from "@/public/assets/sut-mis.jpeg";
import executiveImg from "@/public/assets/Executive.png";
import candlestickImg from "@/public/assets/candlestick.png";
import capacitatedImg from "@/public/assets/capacitated.png";
import tedImg from "@/public/assets/ted.png";
import ubiImg from "@/public/assets/ubi.jpg";

export const links = [
  {
    name: "Home",
    label: {
      th: "หน้าแรก",
      en: "Home",
    },
    hash: "#home",
  },
  {
    name: "About",
    label: {
      th: "เกี่ยวกับฉัน",
      en: "About",
    },
    hash: "#about",
  },
  {
    name: "Projects",
    label: {
      th: "ผลงาน",
      en: "Projects",
    },
    hash: "#projects",
  },
  {
    name: "Activity",
    label: {
      th: "กิจกรรม",
      en: "Activity",
    },
    hash: "#activity",
  },
  {
    name: "Skills",
    label: {
      th: "ทักษะ",
      en: "Skills",
    },
    hash: "#skills",
  },
] as const;

export const introData = {
  title: {
    th: "เส้นทางของฉัน",
    en: "My journey",
  },
} as const;

export const aboutData = {
  heading: {
    th: "เกี่ยวกับฉัน",
    en: "About Me",
  },
  details: [
    {
      label: { th: "ชื่อ", en: "Name" },
      value: { th: "Nittcha Mongkolsaen", en: "Nittcha Mongkolsaen" },
    },
    {
      label: { th: "อีเมล", en: "Email" },
      value: { th: "nmongkolsaen@gmail.com", en: "nmongkolsaen@gmail.com" },
    },
    {
      label: { th: "เบอร์โทร", en: "Phone" },
      value: { th: "095 827 7038", en: "095 827 7038" },
    },
    {
      label: { th: "ที่อยู่", en: "Address" },
      value: { th: "ประเทศไทย", en: "Thailand" },
    },
    
  ],
  bio: {
    th: "ในยุคที่เทคโนโลยีก้าวหน้าอย่างไม่หยุดยั้งเพื่อแก้ไขปัญหาและขับเคลื่อนโลกไปข้างหน้า ฉันมีความหลงใหลอย่างลึกซึ้งในด้าน Business Intelligence และ Data Analytics ตลอด 2 ปีที่ผ่านมา การได้ศึกษาและลงมือปฏิบัติจริงในสายงานนี้ทำให้ฉันเห็นว่าข้อมูลช่วยสร้างความชัดเจนให้กับความท้าทายทางธุรกิจที่เกิดขึ้นจริงได้อย่างไร เมื่อมองไปข้างหน้า ฉันเชื่อว่า AI โดยเฉพาะ Agentic AI จะเข้ามาเปลี่ยนแปลงรูปแบบการทำงานของเราอย่างมาก ด้วยการช่วยจัดการกระบวนการวิเคราะห์ข้อมูลแบบอัตโนมัติและสนับสนุนการตัดสินใจที่ชาญฉลาดยิ่งขึ้น ฉันมีความมุ่งมั่นที่จะเรียนรู้ เติบโต และร่วมสร้างคุณค่าให้กับทีมในโลกการทำงานจริง",
    en: "In an era where technology advances relentlessly to solve problems and push the world forward, I am deeply passionate about Business Intelligence and Data Analytics. Over the past two years, studying and gaining hands-on experience in this field has shown me how data brings clarity to real business challenges. Looking ahead, I believe AI—especially Agentic AI—will profoundly transform how we work by automating analytical workflows and supporting smarter decisions. I am eager to keep learning, growing, and contributing within a real-world team.",
  },
} as const;

export const sectionHeadings = {
  activity: {
    th: "กิจกรรมของฉัน",
    en: "My Activity",
  },
  projects: {
    th: "ผลงานและโปรเจกต์",
    en: "Work & Projects",
  },
  workSubheading: {
    th: "ประสบการณ์ทำงาน",
    en: "Work Experience",
  },
  projectsSubheading: {
    th: "โปรเจกต์",
    en: "Projects",
  },
} as const;

export const activityData = [
  {
    title: {
      th: "TED Youth Startup (IDEA Program)",
      en: "TED Youth Startup (IDEA Program)",
    },
    badge: {
      th: "หัวหน้าทีม (Team Leader) · 2026",
      en: "Team Leader · 2026",
    },
    description: {
      th: "ได้รับทุนสนับสนุนขั้นแนวคิด (Ideation Funding) สำหรับสตาร์ทอัพเครื่องกรองน้ำ โดยพัฒนาแผนธุรกิจ (BMC) วิเคราะห์ตลาดและ SWOT พร้อมกำหนด KPI เพื่อขับเคลื่อนเป้าหมายทางธุรกิจ",
      en: "Secured ideation funding for a water filtration startup by developing the BMC, conducting market/SWOT analyses, and defining KPIs to drive business milestones.",
    },
    imageUrl: tedImg,
  },
  {
    title: {
      th: "UBI Business Contest",
      en: "UBI Business Contest",
    },
    badge: {
      th: "นักกลยุทธ์ธุรกิจ (Business Strategist) · 2025",
      en: "Business Strategist · 2025",
    },
    description: {
      th: 'รางวัลรองชนะเลิศอันดับ 2: นำเสนอ "ACC One" โซลูชันโดรน AI สำหรับตรวจสอบอาคารและอากาศยาน พร้อมออกแบบแผนธุรกิจ (BMC) ที่ขยายผลได้ โดยเน้นการลดต้นทุน ความปลอดภัย และความแม่นยำในการปฏิบัติงาน',
      en: '2nd Runner-Up: Pitched "ACC One," an AI drone solution for building and aircraft inspection. Strategy Design: Created a scalable BMC emphasizing cost reduction, safety, and operational accuracy.',
    },
    imageUrl: ubiImg,
  },
  {
    title: {
      th: "Majukcloud",
      en: "Majukcloud",
    },
    badge: { th: "นครราชสีมา", en: "Nakhon Ratchasima" },
    description: {
      th: "ร่วมจัดงาน tech มีแนวคิดของ Cloud Native ที่สามารถไปประยุกต์ใช้กับอะไรก็ได้ เพราะ Cloud Native ไม่ใช่แค่ Cloud แต่เป็นยุคสมัย สถานที่จัด Class Cafe สาขาวัดบูรฬ์ จังหวัดนครราชสีมา",
      en: "Co-organized a tech event centered on Cloud Native concepts that can be applied anywhere—because Cloud Native is not just the cloud, it is an era. Held at Class Cafe, Wat Burapha branch, Nakhon Ratchasima.",
    },
    imageUrl: majukImg,
  },
  {
    title: {
      th: "The Tiger Team Acadamy Camp",
      en: "The Tiger Team Academy Camp",
    },
    badge: { th: "Camp · 7 วัน 6 คืน", en: "Camp · 7 days 6 nights" },
    description: {
      th: "จัด camp เกี่ยวกับ Climate change 7 วัน 6 คืน เพื่อปลุกพลัง 'Innopreneurship' ในตัวคุณ ผ่านการสร้างสรรค์นวัตกรรมที่ไม่เพียงแค่ท้าทายแต่ยังมีประโยชน์แก่สังคม",
      en: "A 7-day, 6-night Climate Change camp designed to spark 'Innopreneurship' by creating innovations that are both challenging and beneficial to society.",
    },
    imageUrl: campImg,
  },
  {
    title: {
      th: "TINT",
      en: "TINT",
    },
    badge: { th: "ASIPP", en: "ASIPP" },
    description: {
      th: "สถาบันเทคโนโลยีนิวเคลียร์แห่งชาติ ดูเครื่อง tokamak ที่ได้รับมอบจากสถาบันพลาสมาฟิสิกส์ ประเทศจีน (ASIPP)",
      en: "Visited the Thailand Institute of Nuclear Technology (TINT) to observe the tokamak device donated by the Institute of Plasma Physics, Chinese Academy of Sciences (ASIPP).",
    },
    imageUrl: nucleusImg,
  },
  {
    title: {
      th: "งานสัมมนา",
      en: "Startup Seminar",
    },
    badge: { th: "Origgin", en: "Origgin" },
    description: {
      th: "งานสัมมนาการทำ startups จากบริษัทลงทุนในสิงคโปร์ (Origgin) ที่เริ่มจากงานวิจัยผลักดันให้ออกมาเป็นธุรกิจ",
      en: "Attended a startup seminar by a Singapore-based venture firm (Origgin) focused on turning academic research into viable businesses.",
    },
    imageUrl: origginImg,
  },
  {
    title: {
      th: "Robotphoenix",
      en: "Robotphoenix",
    },
    badge: { th: "SUT", en: "SUT" },
    description: {
      th: "ร่วมพูดคุยกับบริษัทหุ่นยนต์ในประเทศจีนที่มาเยี่ยมชมหุ่นยนต์ที่มหาวิทยาลัยเทคโนโลยีสุรนารี (SUT)",
      en: "Engaged in discussions with a Chinese robotics company during their visit to Suranaree University of Technology (SUT).",
    },
    imageUrl: chinaImg,
  },
  {
    title: {
      th: "Electron microscope",
      en: "Electron Microscope",
    },
    badge: { th: "University of Maryland", en: "University of Maryland" },
    description: {
      th: "ร่วมพูดคุยกับ Dr. Chiou, Wen-An NanoCenter University of Maryland",
      en: "Had a discussion with Dr. Chiou, Wen-An from the NanoCenter, University of Maryland.",
    },
    imageUrl: microImg,
  },
] as const;

type LocalizedText = { th: string; en: string };
type LocalizedList = { th: readonly string[]; en: readonly string[] };
export const timelineYears = ["2026", "2025", "2024"] as const;
type TimelineYear = (typeof timelineYears)[number] | null;

export type WorkProjectItem = {
  id: string;
  category: "work" | "project";
  timelineYear: TimelineYear;
  title: LocalizedText;
  period: LocalizedText;
  description: LocalizedText;
  role: LocalizedText;
  tags: LocalizedList;
  caseStudy: {
    problem: LocalizedText;
    solution: LocalizedText;
    highlights: LocalizedList;
  };
  links: { github: string | null; demo: string | null };
  imageUrl: StaticImageData | null;
  placeholder?: boolean;
};

export const workExperienceData: WorkProjectItem[] = [
  {
    id: "mis-center-bi-developer",
    category: "work",
    timelineYear: "2026",
    title: { th: "MIS Center, SUT", en: "MIS Center, SUT" },
    period: { th: "ตุลาคม 2025 – พฤศจิกายน 2026", en: "October 2025 – November 2026" },
    description: {
      th: "รวบรวมความต้องการทางธุรกิจ วางมาตรฐาน KPI สร้าง Data Warehouse และ ETL ด้วย SQL พร้อมพัฒนา Power BI dashboard สำหรับติดตามผลการดำเนินงาน",
      en: "Gathered business requirements, standardized KPIs, built SQL data warehouse models and ETL pipelines, and developed Power BI dashboards for operational reporting.",
    },
    role: { th: "BI Developer", en: "BI Developer" },
    tags: {
      th: ["Power BI", "SQL", "Data Warehouse", "ETL", "KPI"],
      en: ["Power BI", "SQL", "Data Warehouse", "ETL", "KPI"],
    },
    caseStudy: {
      problem: {
        th: "ข้อมูลปฏิบัติการต้องถูกจัดระเบียบให้เป็นแหล่งข้อมูลที่เชื่อถือได้ พร้อม KPI และตรรกะรายงานที่เป็นมาตรฐาน",
        en: "Operational data needed a reliable source of truth with standardized KPIs and reporting logic.",
      },
      solution: {
        th: "ทำงานร่วมกับผู้เกี่ยวข้องเพื่อเก็บ requirement และทำ data flow จากนั้นสร้าง Data Warehouse model กับ ETL pipeline ด้วย SQL และ dashboard แบบ self-service ด้วย Power BI",
        en: "Partnered with stakeholders on requirements and data flows, then built SQL warehouse models and ETL pipelines alongside self-service Power BI dashboards.",
      },
      highlights: {
        th: ["กำหนด KPI และ reporting logic มาตรฐาน", "แปลงข้อมูลปฏิบัติการเป็นแหล่งข้อมูลกลาง", "สร้าง dashboard เพื่อสนับสนุนการตัดสินใจ"],
        en: ["Standardized KPIs and reporting logic", "Created a centralized source for operational data", "Delivered dashboards for decision support"],
      },
    },
    links: { github: null, demo: null },
    imageUrl: sutMisImg,
  },
  {
    id: "tiger-team-freelance-analysis",
    category: "work",
    timelineYear: "2024",
    title: { th: "Capacitated Vehicle Routing", en: "Capacitated Vehicle Routing" },
    period: { th: "2024", en: "2024" },
    description: {
      th: "ทำงานวิเคราะห์ข้อมูลแบบ freelance ครอบคลุมการวางแผนเส้นทางขนส่งและการพัฒนาโมเดลคาดการณ์คุณภาพอ้อย",
      en: "Freelance data analysis across transportation route planning and a sugarcane quality prediction model.",
    },
    role: {
      th: "Freelance Data Analysis · The Tiger Team Foundation Technology Co., Ltd.",
      en: "Freelance Data Analysis · The Tiger Team Foundation Technology Co., Ltd.",
    },
    tags: {
      th: ["Euclidean Distance", "Hybrid Genetic Search", "LLM", "Predictive Model"],
      en: ["Euclidean Distance", "Hybrid Genetic Search", "LLM", "Predictive Model"],
    },
    caseStudy: {
      problem: {
        th: "โจทย์ครอบคลุมการเพิ่มประสิทธิภาพเส้นทางขนส่ง และลดการตรวจวัดระดับน้ำตาลในอ้อยด้วยมือ",
        en: "The work addressed transportation route optimization and reducing manual sugar-level inspections in sugarcane.",
      },
      solution: {
        th: "คำนวณระยะทาง Euclidean และเปรียบเทียบ 7 base models กับ Hybrid Genetic Search; อีกส่วนพัฒนา LLM predictive model จากข้อมูล 4 ปีเพื่อคาดการณ์ระดับน้ำตาล",
        en: "Processed Euclidean distance metrics and benchmarked seven base models against Hybrid Genetic Search; separately built an LLM predictive model on four years of data to forecast sugar levels.",
      },
      highlights: {
        th: ["เพิ่มประสิทธิภาพเส้นทางด้วยการเปรียบเทียบอัลกอริทึม", "พัฒนาโมเดลคาดการณ์จากข้อมูล 4 ปี", "ช่วยลดการตรวจวัดด้วยมือ"],
        en: ["Benchmarked algorithms for route optimization", "Built a prediction model using four years of data", "Reduced manual inspections"],
      },
    },
    links: { github: null, demo: null },
    imageUrl: capacitatedImg,
  },
  {
    id: "eff-prediction",
    category: "work",
    timelineYear: "2024",
    title: { th: "EFF Prediction", en: "EFF Prediction" },
    period: { th: "2024", en: "2024" },
    description: {
      th: "งานวิเคราะห์ให้โรงงานน้ำตาลในประเทศไทย ใช้โมเดล Machine Learning ประเมินปริมาณน้ำตาลในอ้อยลดการใช้คนลงพื้นที่ก่อนเก็บเกี่ยวอ้อย",
      en: "Work for Thai sugar enterprise, using a machine learning model to estimate sugarcane sugar content and factory worker efficiency.",
    },
    role: {
      th: "Freelance Data Analysis · The Tiger Team Foundation Technology Co., Ltd.",
      en: "Freelance Data Analysis · The Tiger Team Foundation Technology Co., Ltd.",
    },
    tags: { th: ["Machine Learning", "อ้อย", "ประสิทธิภาพโรงงาน"], en: ["Machine Learning", "Sugarcane", "Factory efficiency"] },
    caseStudy: {
      problem: {
        th: "โครงการต้องการประเมินทั้งปริมาณน้ำตาลในอ้อยและประสิทธิภาพการทำงาน",
        en: "The project aims to assess sugar content in sugarcane and factory worker efficiency.",
      },
      solution: {
        th: "ใช้โมเดล Machine Learning เพื่อช่วยวิเคราะห์ตัวชี้วัดทั้งสองด้าน",
        en: "Applied a machine learning model to analyze both measures.",
      },
      highlights: {
        th: ["วิเคราะห์ปริมาณน้ำตาลในอ้อย", "ประเมินประสิทธิภาพการทำงานในโรงงาน"],
        en: ["Analyzes sugar content in sugarcane", "Assesses factory work efficiency"],
      },
    },
    links: { github: null, demo: null },
    imageUrl: misImg,
  },
];

export const projectsData: WorkProjectItem[] = [
  {
    id: "promptgov",
    category: "project",
    timelineYear: "2024",
    title: { th: "PromptGov", en: "PromptGov" },
    period: { th: "2024", en: "2024" },
    description: {
      th: "เว็บไซต์สร้างเอกสารทางการที่ช่วยลดเวลาและความยุ่งยากในการเขียน โดยใช้ AI สร้างข้อความ",
      en: "A web application for drafting formal documents with AI-generated text to reduce writing time and complexity.",
    },
    role: { th: "เพิ่มบทบาทของคุณ", en: "Add your role" },
    tags: { th: ["Generative AI", "เอกสารทางการ"], en: ["Generative AI", "Formal documents"] },
    caseStudy: {
      problem: {
        th: "การเริ่มต้นร่างเอกสารทางการใช้เวลาและมีขั้นตอนยุ่งยาก",
        en: "Starting a formal document can be time-consuming and cumbersome.",
      },
      solution: {
        th: "สร้างเว็บไซต์ที่ใช้ AI ช่วยร่างข้อความสำหรับเอกสารทางการ",
        en: "Built a website that uses AI to help draft text for formal documents.",
      },
      highlights: {
        th: ["ช่วยเริ่มต้นร่างเอกสาร", "ลดความซับซ้อนในการเขียน"],
        en: ["Helps users start a draft", "Reduces friction in formal writing"],
      },
    },
    links: { github: null, demo: null },
    imageUrl: govImg,
  },
  {
    id: "executive-decision-dashboard",
    category: "project",
    timelineYear: "2025",
    title: { th: "Executive Decision-Support Dashboard", en: "Executive Decision-Support Dashboard Project" },
    period: { th: "2025", en: "2025" },
    description: {
      th: "ออกแบบ Medallion data pipeline และ Star Schema ก่อนพัฒนา dashboard BI บนเว็บเพื่อสื่อสารตัวชี้วัดให้ผู้บริหาร",
      en: "Designed a Medallion data pipeline and Star Schema, then built web-based BI dashboards to communicate metrics for executive decisions.",
    },
    role: {
      th: "วิเคราะห์ requirement, data pipeline และ dashboard BI",
      en: "Requirements, data pipeline, and BI dashboard development",
    },
    tags: {
      th: ["Medallion Architecture", "Star Schema", "Data Pipeline", "BI Dashboard"],
      en: ["Medallion Architecture", "Star Schema", "Data Pipeline", "BI Dashboard"],
    },
    caseStudy: {
      problem: {
        th: "ข้อมูลจากหลายชุดต้องผ่านการทำ profile และจัดรูปแบบให้พร้อมวิเคราะห์ ก่อนนำเสนอ metric ที่ซับซ้อนแก่ผู้บริหาร",
        en: "Multiple datasets needed profiling and consistent modeling before complex metrics could support executive decisions.",
      },
      solution: {
        th: "เก็บความต้องการผู้ใช้ ทำ data profiling ออกแบบ Medallion pipeline กับ Star Schema และเผยแพร่ dashboard BI บนเว็บ",
        en: "Gathered user requirements, profiled datasets, designed a Medallion pipeline with a Star Schema, and deployed web-based BI dashboards.",
      },
      highlights: {
        th: ["ออกแบบ data model แบบ Star Schema", "สร้าง pipeline สำหรับข้อมูลพร้อมวิเคราะห์", "แปลง metric เป็นภาพที่ใช้ตัดสินใจได้"],
        en: ["Designed a Star Schema data model", "Created an analysis-ready pipeline", "Translated metrics into decision-support visuals"],
      },
    },
    links: { github: null, demo: null },
    imageUrl: executiveImg,
  },
  {
    id: "candlestick-pattern-detection",
    category: "project",
    timelineYear: "2025",
    title: { th: "Candlestick Pattern Detection", en: "Candlestick Pattern Detection" },
    period: { th: "2025", en: "2025" },
    description: {
      th: "สร้าง Vision Transformer ด้วย PyTorch และ pipeline แปลงข้อมูล OHLC time series เป็นภาพกราฟเพื่อจำแนกรูปแบบแท่งเทียน",
      en: "Built a Vision Transformer in PyTorch and a pipeline that converts OHLC time-series data into chart images to classify candlestick patterns.",
    },
    role: {
      th: "พัฒนา Vision Transformer และ data pipeline",
      en: "Vision Transformer and data pipeline development",
    },
    tags: {
      th: ["Vision Transformer", "PyTorch", "OHLC", "Time Series"],
      en: ["Vision Transformer", "PyTorch", "OHLC", "Time Series"],
    },
    caseStudy: {
      problem: {
        th: "ข้อมูลราคา OHLC เป็น time series และต้องแปลงให้อยู่ในรูปแบบที่โมเดล vision ใช้จำแนกรูปแบบได้",
        en: "OHLC data is time-series data and needed a visual representation suitable for pattern classification.",
      },
      solution: {
        th: "สร้าง Vision Transformer architecture ด้วย PyTorch และออกแบบ pipeline แปลง OHLC data เป็น chart images",
        en: "Created a Vision Transformer architecture from scratch in PyTorch and engineered an OHLC-to-chart-image pipeline.",
      },
      highlights: {
        th: ["สร้าง Vision Transformer architecture ด้วย PyTorch", "แปลง OHLC time series เป็น chart images", "จำแนกรูปแบบ candlestick"],
        en: ["Built a Vision Transformer architecture in PyTorch", "Converted OHLC time series into chart images", "Classified candlestick patterns"],
      },
    },
    links: { github: null, demo: null },
    imageUrl: candlestickImg,
  },
];

export const workAndProjectsData = [...workExperienceData, ...projectsData].sort((first, second) => {
  const firstRank = first.timelineYear === null ? timelineYears.length : timelineYears.indexOf(first.timelineYear);
  const secondRank = second.timelineYear === null ? timelineYears.length : timelineYears.indexOf(second.timelineYear);
  return firstRank - secondRank;
});
