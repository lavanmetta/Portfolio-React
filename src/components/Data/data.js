import myProfile from '../Assets/myProfile.jpg';

const links = [
    {
        name: "Home",
        nav:"#home"
    },
    {
        name: "About",
        nav:"#about"
    },
    {
        name: "Skills",
        nav:"#skills"
    },
    {
        name: "Focus Areas",
        nav:"#projects"
    },
    {
        name: "Contact Me",
        nav:"#contact"
    }
]



const aboutMe = {
    about: "A Little Bit About Me",
    skill : 'What I Bring To The Table',
    aboutMe : "Hello, I'm Lavan, a Financial Crime Analyst with close to 3 years of experience across AML, KYC, transaction monitoring, fraud investigation, OFAC/sanctions screening, and adverse media research. I've worked with Wipro Technologies and Kroll Global Solutions, digging through alerts, building CIRAC-style SAR narratives, and thinking like an investigator rather than just clearing queues. I'm big on understanding the 'why' behind every red flag, not just the checklist. Thanks for stopping by — I'm always up for a conversation about financial crime, compliance, or how banks actually catch the bad guys.",
    img: myProfile,
    skillPara : "I work at the intersection of data and judgment — reviewing transaction monitoring alerts, running KYC/CDD and Enhanced Due Diligence checks, screening names against OFAC and sanctions lists, and writing clear, defensible SAR/STR narratives using the CIRAC framework. My day-to-day toolkit includes Unit21, LexisNexis, World-Check, and BLACKSWAN for case investigation, plus Excel and SQL for pulling and slicing data when a case needs more than a gut check. I approach every alert with the 5 Ws (Who, What, When, Where, Why) and an L1/L2/L3 escalation mindset, because a sloppy investigation costs more than a slow one.",
    name: "Metta Lavan",
    email:"lavanmetta111@gmail.com",
    address:"Hyderabad, Telangana",
    type1:"AML Analyst",
    type2:"KYC Specialist",
    type3:"Fraud Investigator",
    type4:"Compliance Professional",
    resume: 'https://drive.google.com/file/d/1wEZ3ZzDmVYhERqJDDJGNu765zszmfBuG/view?usp=sharing'
}





const skills = [
    { name: "Transaction Monitoring", icon: "ri-radar-line" },
    { name: "KYC / CDD / EDD", icon: "ri-user-search-line" },
    { name: "OFAC & Sanctions Screening", icon: "ri-shield-check-line" },
    { name: "SAR/STR Writing (CIRAC)", icon: "ri-file-text-line" },
    { name: "Adverse Media Research", icon: "ri-newspaper-line" },
    { name: "Unit21", icon: "ri-alert-line" },
    { name: "LexisNexis", icon: "ri-search-eye-line" },
    { name: "World-Check", icon: "ri-shield-user-line" },
    { name: "Excel", icon: "ri-file-excel-2-line" },
    { name: "SQL", icon: "ri-database-2-line" }
]


const projects = [

    {
        id: 1,
        projectIcon: "ri-radar-2-line",
        projectName: "Transaction Monitoring & Alert Investigation",
        link: 'https://www.linkedin.com/in/lavanmetta/',
        projectDescribe: "Investigated Unit21-generated TM alerts across structuring, layering, and rapid movement of funds typologies, applying the 5 Ws framework and L1/L2/L3 escalation logic to separate real risk from noise."
    },
    {
        id: 2,
        projectIcon: "ri-user-search-line",
        projectName: "KYC / CDD & Enhanced Due Diligence",
        link: 'https://www.linkedin.com/in/lavanmetta/',
        projectDescribe: "Performed customer identity verification, risk rating, and source of funds/wealth (SOF/SOW) checks, escalating high-risk and PEP profiles for Enhanced Due Diligence review."
    },
    {
        id: 3,
        projectIcon: "ri-shield-check-line",
        projectName: "OFAC & Sanctions Screening",
        link: 'https://www.linkedin.com/in/lavanmetta/',
        projectDescribe: "Screened customers and transactions against OFAC, World-Check, and other sanctions/watchlist databases, resolving true hits vs. false positives with documented rationale."
    },
    {
      id: 4,
      projectIcon: "ri-file-text-line",
      projectName: "SAR/STR Filing & CIRAC Narrative Writing",
      link: 'https://www.linkedin.com/in/lavanmetta/',
      projectDescribe: "Authored clear, defensible SAR/STR narratives using the CIRAC (Conclusion, Issue, Rule, Analysis, Conclusion) framework, backed by adverse media and LexisNexis research."
  },

]


const socialMedia = [
    {
        name : 'linkedin',
        link : 'https://www.linkedin.com/in/lavanmetta/',
        remixIconClass: 'ri-linkedin-fill'
    },
    {
        name : 'email',
        link : 'mailto:lavanmetta111@gmail.com',
        remixIconClass: 'ri-mail-fill'
    }
]




const items = [

    {
    title: "Apr 2026",
    cardTitle: "Fraud Analyst",
    cardSubtitle:"Kroll Global Solutions (via Varite Inc.)",
    cardDetailedText: "Worked as a Fraud Analyst investigating fraud cases and alerts, applying investigator-style thinking rather than checklist processing. Reviewed suspicious activity end-to-end, cross-referenced adverse media and case history, and documented findings with clear, defensible rationale.",
  },

  {
    title: "2022-2026",
    cardTitle: "SME / Senior Associate / Associate",
    cardSubtitle:"Wipro Technologies",
    cardDetailedText: "Progressed from Associate to Senior Associate to SME across AML, KYC, and Transaction Monitoring functions. Reviewed TM alerts across structuring, layering, and unusual-activity typologies, performed KYC/CDD and Enhanced Due Diligence checks, ran OFAC/sanctions and adverse media screening, and wrote SAR/STR narratives using the CIRAC framework.",
  },

  {
    title: "2019-2021",
    cardTitle: "Post-Graduation",
    cardSubtitle:"Mahatma Gandhi University",
    cardDetailedText: "After completing my undergraduate degree, I decided to pursue a post-graduation program. During my time at university, I had the opportunity to learn a variety of skills and gain practical experience through extracurricular activities.",
    media: {
      type: "IMAGE",
      source: {
        url: "https://img.freepik.com/free-vector/happy-diverse-students-celebrating-graduation-from-school_74855-5853.jpg?w=900&t=st=1677916935~exp=1677917535~hmac=c4c227009767f31e62eb269264a63242aa0e3216b8021dad5af359c0dcbca89f"
      }
    }
  },

  {
    title: "2016-2019",
    cardTitle: "Bachelor's Degree",
    cardSubtitle:"Vivekananda Degree and Pg College",
    cardDetailedText: "I completed my 3-year degree program in 2019, and it was a transformative experience that taught me a lot about myself and the world around me. Throughout my studies, I had the opportunity to learn a diverse range of subjects. Beyond the classroom, I participated in a variety of extracurricular activities, including a task program where I worked with other students and learned team management soft skills. These experiences helped me develop my leadership skills, as well as my ability to work collaboratively with others towards a common goal. Additionally, I learned a lot about soft skills like time management, communication, and critical thinking, which have proven to be valuable assets in both my personal and professional life. Overall, my 3-year degree program was an enriching experience that provided me with a strong foundation for my future endeavors.",
    media: {
      type: "IMAGE",
      source: {
        url: "https://img.freepik.com/free-vector/graduation-concept-illustration_114360-625.jpg?w=740&t=st=1677916982~exp=1677917582~hmac=e7be70fca3a86de850f4263893e2cb645a46a6fbf7e66e209a91491861d7d670"
      }
    }
  },


  {
    title: "2014-2016",
    cardTitle: "Intermediate",
    cardSubtitle:"SR Junior College",
    cardDetailedText: "After completing my secondary education, I enrolled in an intermediate program that was a pivotal experience in my personal and academic growth. During my two years in the program, I had the opportunity to study a variety of subjects, including physics, science. I also participated in extracurricular activities sports teams. In addition to academic and extracurricular pursuits, I also learned valuable life skills such as time management and self-discipline. These skills have proven useful in my personal and professional life, as they allow me to set goals and effectively manage my time to achieve them. Overall, my intermediate education provided me with a solid foundation for my academic and personal growth, and I look back on that time with fondness and gratitude.",
    media: {
      type: "IMAGE",
      source: {
        url: "https://img.freepik.com/free-vector/students-concept-illustration_114360-8327.jpg?w=900&t=st=1677917174~exp=1677917774~hmac=4c202cce1f138af09ba7dab88d6c5b0023cd8e48889d4e0c00b538ed7d7932de"
      }
    }
  },

  {
    title: "2013-2014",
    cardTitle: "Secondary School Certificate",
    cardSubtitle:"ZPHS High School",
    cardDetailedText: "My secondary school education (SSC) was a formative period in my life that helped shape my academic and personal development. During my time in secondary school, I had the opportunity to study a variety of subjects, including mathematics, science, and language arts. I also participated in extracurricular activities such as sports and Quiz games.I learned important life lessons from my teachers such as time management and self-discipline, which have proven useful in my personal and professional life. Overall, I am grateful for the opportunities and experiences I had during that time.    ",
    media: {
      type: "IMAGE",
      source: {
        url: "https://img.freepik.com/premium-vector/student-wearing-uniform-character-collection_180264-155.jpg?w=996"
      }
    }
  },


];


export function getTimeline() {
    return items
}


export function getSocialMedia() {
    return socialMedia
}

export function getLinks() {
    return links
}

export function getAboutMe() {
    return aboutMe
}

export function getMySkills() {
    return skills
}

export function getMyProject() {
    return projects
}