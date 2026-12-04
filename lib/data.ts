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

export const projectsData = [
  {
    title: {
      th: "PromptGov",
      en: "PromptGov",
    },
    description: {
      th: "website สร้างเอกสารทางการ ที่ช่วยคุณลดเวลาและความยุ่งยากในการเขียนเอกสารลง โดยใช้ AI generate ข้อความ",
      en: "A web application for drafting formal documents that reduces writing time and complexity using AI-generated text.",
    },
    imageUrl: govImg,
  },
  {
    title: {
      th: "Renewable Energy Prices",
      en: "Renewable Energy Prices",
    },
    description: {
      th: "ทำนายราคาพลังงานหมุนเวียนโดยใช้ machine learning model",
      en: "Predicting renewable energy prices using a machine learning model.",
    },
    imageUrl: puImg,
  },
  {
    title: {
      th: "Detect Depression",
      en: "Detect Depression",
    },
    description: {
      th: "ตรวจจับใบหน้าเพื่อแสดงผลเบื้องต้นในการตรวจโรคซึมเศร้า ใช้ Object detection",
      en: "Facial detection for preliminary depression screening using Object Detection.",
    },
    imageUrl: objectImg,
  },
  {
    title: {
      th: "EFF Prediction",
      en: "EFF Prediction",
    },
    description: {
      th: "ตรวจวัดปริมาณน้ำตาลในอ้อย และ ประสิทธิภาพการทำงานของคนในโรงงาน โดยใช้ machine learning model",
      en: "Measuring sugarcane sugar content and factory worker efficiency using a machine learning model.",
    },
    imageUrl: misImg,
  },
] as const;
