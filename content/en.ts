import type { ServiceId } from './site';

const services = {
  "truyen-thong-van-hoa": {
    "title": "Cultural Communication & Promotion",
    "description": "Develop strategies, messages, content, and promotional campaigns for cultural projects, museums, cultural institutions, and community events.",
    "deliverables": "Communication strategy, campaign plan, messaging framework."
  },
  "phat-trien-du-an-van-hoa": {
    "title": "Creative Cultural Project Development",
    "description": "Advise on program structures, operating models, content direction, and implementation for cultural, community education, and local initiatives.",
    "deliverables": "Project proposal, program concept, operating model."
  },
  "nghien-cuu-van-hoa": {
    "title": "Cultural & Audience Research",
    "description": "Study contexts and audiences, organize source materials, and identify cultural narratives aligned with communication objectives.",
    "deliverables": "Cultural dossier, research report."
  },
  "ra-soat-phap-ly": {
    "title": "Heritage Legal & Rights Advisory Support",
    "description": "Support reviews of rights to use materials, images, audio, and cultural symbols, agreements with practitioners and communities, and identification of legal risks.",
    "deliverables": "Rights inventory, risk checklist, legal specialist referrals when needed."
  },
  "phat-trien-nen-tang-so": {
    "title": "Digital Platform Development",
    "description": "Advise on and develop websites, landing pages, registration systems, digital libraries, interactive maps, and community platforms.",
    "deliverables": "Website, digital library, practitioner profiles, registration system."
  },
  "so-hoa-tu-lieu": {
    "title": "Cultural Digitization & Data Management",
    "description": "Organize information and data and develop storage structures that support accessibility, management, and long-term development.",
    "deliverables": "Data structure, materials catalog, digital archive."
  },
  "ung-dung-ai": {
    "title": "AI for Cultural Communication",
    "description": "Advise on AI workflows for research, content creation, chatbots, and interactive tools for cultural communication and education.",
    "deliverables": "AI workflows, chatbots, content-support tools."
  },
  "trai-nghiem-tuong-tac": {
    "title": "Interactive Experiences",
    "description": "Design digital touchpoints through which audiences can explore heritage using interfaces, data, images, sound, and stories.",
    "deliverables": "Interactive prototypes, digital experiences, interpretation interfaces."
  },
  "san-xuat-noi-dung": {
    "title": "Multiplatform Content Production",
    "description": "Develop content for social media, websites, press, video, documentaries, communication publications, and education.",
    "deliverables": "Articles, videos, social content packages, publications."
  },
  "creative-art-direction": {
    "title": "Creative Direction & Art Direction",
    "description": "Develop creative direction, visual systems, key visuals, communication concepts, and visual language for cultural projects.",
    "deliverables": "Creative concept, mood board, key visual, visual direction."
  },
  "to-chuc-su-kien": {
    "title": "Cultural Events & Experience Design",
    "description": "Design and operate workshops, exhibitions, talks, school tours, city tours, performances, and heritage experience spaces.",
    "deliverables": "Experience concept, script, event and coordination plan."
  },
  "chien-dich-van-hoa": {
    "title": "Cultural Campaigns & Product Development",
    "description": "Develop campaigns, cultural products, community content, and co-creation activities that invite audiences to retell and share heritage.",
    "deliverables": "Campaign concept, communication products, co-creation model."
  }
} satisfies Record<ServiceId, { title: string; description: string; deliverables: string }>;

const english = {
  "navigation": [
    "About",
    "Expertise",
    "Works",
    "Contact"
  ],
  "hero": {
    "eyebrow": "HERITAGE / TECHNOLOGY / CREATIVITY",
    "heading": [
      "Culture begins",
      "with what",
      "we see."
    ],
    "description": "GOVIETNAMEZE develops cultural consulting, creative communication, and technology solutions that connect Vietnam’s heritage with contemporary audiences.",
    "contact": "Let’s collaborate",
    "works": "Explore our work",
    "scroll": "Scroll to explore"
  },
  "about": {
    "heading": "Heritage. Technology. Creativity.",
    "description": "GOVIETNAMEZE operates at the intersection of heritage, technology, and creativity. We work with businesses, institutions, and communities to research, interpret, and develop cultural values into content, experiences, and communication solutions relevant to contemporary life.",
    "statement": "From documentation to stories. From stories to experiences. From experiences to connections.",
    "vision": {
      "title": "Our Vision",
      "description": "To become a cultural communication and creative consultancy that connects Vietnam’s heritage with contemporary audiences, contributing to an ecosystem where heritage continues to be retold, developed, and lived in everyday life."
    },
    "mission": {
      "title": "Our Mission",
      "description": "To safeguard, interpret, and develop Vietnam’s cultural heritage through research, technology, and creativity; working alongside communities, businesses, and institutions to make culture more accessible in responsible ways."
    }
  },
  "expertise": {
    "heading": "What we can do for you.",
    "description": "From research and consulting to creativity, technology, and implementation, GVN provides solutions tailored to each cultural brief.",
    "cta": "Discuss your needs"
  },
  "pillarSummaries": {
    "heritage": "Understand cultural values to develop responsible projects.",
    "technology": "Expand access to and interaction with heritage.",
    "creativity": "Translate cultural materials into contemporary content and experiences."
  },
  "works": {
    "heading": "From ideas to meaningful outcomes.",
    "description": "Explore the projects GVN develops and supports, from cultural research to communication, creativity, and experiences."
  },
  "projects": {
    "dan-choi-dan-ca": {
      "role": "Cultural consulting & specialist coordination",
      "summary": "Supporting research into folk music traditions and connecting specialists, practitioners, and communities throughout project development."
    },
    "go-chau-thien-hoi": {
      "role": "Heritage communication project",
      "summary": "Connecting young audiences with the practice of Mother Goddess worship through digital content, exhibitions, and cultural experiences."
    },
    "art-aquarium": {
      "role": "Cultural & Heritage Consulting",
      "summary": "Providing cultural consultation, heritage interpretation, and experience design recommendations to connect Vietnamese cultural values with contemporary immersive art."
    }
  },
  "approach": {
    "heading": "From cultural understanding to meaningful execution.",
    "description": "We support the entire project journey, from research to implementation and evaluation."
  },
  "steps": [
    {
      "title": "Research",
      "description": "Understand contexts, audiences, and cultural materials; identify the challenge to address."
    },
    {
      "title": "Strategy & Create",
      "description": "Develop solutions, narratives, and appropriate creative directions."
    },
    {
      "title": "Deliver & Evaluate",
      "description": "Coordinate production, communication, experiences, and evaluation against objectives."
    }
  ],
  "partners": {
    "heading": "Connecting expertise. Creating value together.",
    "description": "GVN brings together researchers, specialists, practitioners, heritage communities, and creative partners to develop solutions tailored to each project.",
    "logoHeading": "Clients & Partners"
  },
  "contact": {
    "heading": "Let’s create something meaningful together.",
    "description": "Developing a cultural project, exploring creative possibilities, or looking for a partner to bring your ideas to life? Share your brief with GVN."
  },
  "leadership": {
    "heading": "One shared belief. Distinct perspectives.",
    "quotes": [
      "Cultural communication is not just about sharing values; it is about fostering understanding across cultures, generations, and communities.",
      "Young people need to understand the value of heritage, because they will be the ones who safeguard it and carry it forward.",
      "Keep yesterday’s flame alive to illuminate today, so heritage can continue to live and light the way for tomorrow."
    ]
  },
  "seo": {
    "language": "en",
    "locale": "en_US",
    "title": "GOVIETNAMEZE | Cultural Consulting & Creative Communication",
    "description": "GOVIETNAMEZE provides cultural consulting, communication strategy, heritage project development, creative production, and digital solutions in Vietnam.",
    "openGraphTitle": "GOVIETNAMEZE — Heritage. Technology. Creativity.",
    "socialDescription": "Connecting Vietnam’s cultural heritage with contemporary audiences through research, strategy, creativity, and technology."
  }
};

export { english, services as englishServices };
