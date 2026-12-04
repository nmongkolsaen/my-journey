import { type StaticImageData } from "next/image";
import majukImg from "@/public/assets/majuk.jpg";
import campImg from "@/public/assets/camp.jpg";
import nucleusImg from "@/public/assets/nucleus.jpg";
import origginImg from "@/public/assets/origgin.jpg";
import chinaImg from "@/public/assets/china.jpg";
import microImg from "@/public/assets/micro.jpg";
import govImg from "@/public/assets/gov.jpg";
import puImg from "@/public/assets/pu.jpg";
import objectImg from "@/public/assets/object.png";
import misImg from "@/public/assets/mis.jpg";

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
    th: "ผลงานและประสบการณ์",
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
      th: "Majukcloud",
      en: "Majukcloud",
    },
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
    description: {
      th: "ร่วมพูดคุยกับ Dr. Chiou, Wen-An NanoCenter University of Maryland",
      en: "Had a discussion with Dr. Chiou, Wen-An from the NanoCenter, University of Maryland.",
    },
    imageUrl: microImg,
  },
] as const;

type LocalizedText = { th: string; en: string };
type LocalizedList = { th: readonly string[]; en: readonly string[] };

export type WorkProjectItem = {
  id: string;
  category: "work" | "project";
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
    imageUrl: null,
  },
  {
    id: "tiger-team-freelance-analysis",
    category: "work",
    title: { th: "The Tiger Team Foundation Technology Co., Ltd.", en: "The Tiger Team Foundation Technology Co., Ltd." },
    period: { th: "2024", en: "2024" },
    description: {
      th: "ทำงานวิเคราะห์ข้อมูลแบบ freelance ครอบคลุมการวางแผนเส้นทางขนส่งและการพัฒนาโมเดลคาดการณ์คุณภาพอ้อย",
      en: "Freelance data analysis across transportation route planning and a sugarcane quality prediction model.",
    },
    role: { th: "Freelance Data Analysis", en: "Freelance Data Analysis" },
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
    imageUrl: null,
  },
];

export const projectsData: WorkProjectItem[] = [
  {
    id: "promptgov",
    category: "project",
    title: { th: "PromptGov", en: "PromptGov" },
    period: { th: "เพิ่มช่วงเวลา", en: "Add dates" },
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
    id: "renewable-energy-prices",
    category: "project",
    title: { th: "Renewable Energy Prices", en: "Renewable Energy Prices" },
    period: { th: "เพิ่มช่วงเวลา", en: "Add dates" },
    description: {
      th: "คาดการณ์ราคาพลังงานหมุนเวียนด้วยโมเดล Machine Learning",
      en: "Predicting renewable energy prices using a machine learning model.",
    },
    role: { th: "เพิ่มบทบาทของคุณ", en: "Add your role" },
    tags: { th: ["Machine Learning", "พลังงานหมุนเวียน"], en: ["Machine Learning", "Renewable energy"] },
    caseStudy: {
      problem: {
        th: "ต้องการคาดการณ์ราคาพลังงานหมุนเวียนจากข้อมูลที่มี",
        en: "The project explores forecasting renewable energy prices from available data.",
      },
      solution: {
        th: "ใช้โมเดล Machine Learning เพื่อทำนายราคา",
        en: "Applied a machine learning model to predict prices.",
      },
      highlights: {
        th: ["ใช้โมเดล Machine Learning", "มุ่งเน้นการคาดการณ์ราคาพลังงาน"],
        en: ["Uses a machine learning model", "Focuses on energy price forecasting"],
      },
    },
    links: { github: null, demo: null },
    imageUrl: puImg,
  },
  {
    id: "detect-depression",
    category: "project",
    title: { th: "Detect Depression", en: "Detect Depression" },
    period: { th: "เพิ่มช่วงเวลา", en: "Add dates" },
    description: {
      th: "ตรวจจับใบหน้าเพื่อแสดงผลเบื้องต้นสำหรับโครงการตรวจคัดกรองภาวะซึมเศร้าด้วย Object Detection",
      en: "Facial detection for preliminary depression screening using object detection.",
    },
    role: { th: "เพิ่มบทบาทของคุณ", en: "Add your role" },
    tags: { th: ["Object Detection", "การตรวจจับใบหน้า"], en: ["Object Detection", "Facial detection"] },
    caseStudy: {
      problem: {
        th: "ต้องการแสดงผลการตรวจจับใบหน้าเบื้องต้นในโครงการคัดกรอง",
        en: "The project needed to present preliminary facial-detection results for a screening concept.",
      },
      solution: {
        th: "ใช้ Object Detection เพื่อตรวจจับใบหน้าและแสดงผลเบื้องต้น",
        en: "Used object detection to identify faces and display preliminary results.",
      },
      highlights: {
        th: ["ใช้ Object Detection", "เป็นผลเบื้องต้น ไม่ใช่การวินิจฉัยทางการแพทย์"],
        en: ["Uses object detection", "Provides preliminary output, not a medical diagnosis"],
      },
    },
    links: { github: null, demo: null },
    imageUrl: objectImg,
  },
  {
    id: "eff-prediction",
    category: "project",
    title: { th: "EFF Prediction", en: "EFF Prediction" },
    period: { th: "เพิ่มช่วงเวลา", en: "Add dates" },
    description: {
      th: "ใช้โมเดล Machine Learning ประเมินปริมาณน้ำตาลในอ้อยและประสิทธิภาพการทำงานในโรงงาน",
      en: "Measuring sugarcane sugar content and factory worker efficiency using a machine learning model.",
    },
    role: { th: "เพิ่มบทบาทของคุณ", en: "Add your role" },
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
  {
    id: "executive-decision-dashboard",
    category: "project",
    title: { th: "Executive Decision-Support Dashboard", en: "Executive Decision-Support Dashboard Project" },
    period: { th: "เพิ่มช่วงเวลา", en: "Add dates" },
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
    imageUrl: null,
  },
  {
    id: "candlestick-pattern-detection",
    category: "project",
    title: { th: "Candlestick Pattern Detection", en: "Candlestick Pattern Detection" },
    period: { th: "เพิ่มช่วงเวลา", en: "Add dates" },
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
    imageUrl: null,
  },
];

export const workAndProjectsData = [...workExperienceData, ...projectsData];
