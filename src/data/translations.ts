export type Locale = "en" | "hi";

export const translations = {
  en: {
    nav: {
      programs: "Programs",
      events: "Events",
      opportunities: "Opportunities",
      colleges: "Colleges",
      partners: "Partners",
      community: "Community",
      getInvolved: "Get Involved",
      contact: "Contact",
    },
    hero: {
      badge: "Registered National-Level NGO • Pan-India Youth Network",
      titleStart: "Where India's Youth",
      titleHighlight: "Build, Lead & Connect",
      subtitle:
        "InteractUp empowers students, young professionals, and aspiring entrepreneurs across India through national competitions, leadership fellowships, campus chapters, and international youth summits.",
      ctaPrimary: "Explore Opportunities",
      ctaSecondary: "Find Your Path",
    },
    countdown: {
      label: "Next Flagship Event",
      days: "Days",
      hours: "Hours",
      mins: "Mins",
      secs: "Secs",
    },
    sections: {
      impactTitle: "National Impact in Numbers",
      impactNote: "Note: Placeholder figures below — update in src/data/siteData.ts",
      mapTitle: "Our Pan-India Network",
      mapSubtitle: "Connecting campuses, chapters, and youth leaders across 22+ states.",
      programsTitle: "Programs & Initiatives",
      quizTitle: "Find Your InteractUp Path",
      storiesTitle: "Voices from the Network",
    },
  },
  hi: {
    nav: {
      programs: "कार्यक्रम",
      events: "आयोजन",
      opportunities: "अवसर",
      colleges: "कॉलेज",
      partners: "भागीदार",
      community: "समुदाय",
      getInvolved: "जुड़ें",
      contact: "संपर्क",
    },
    hero: {
      badge: "पंजीकृत राष्ट्रीय स्तर का एनजीओ • अखिल भारतीय युवा नेटवर्क",
      titleStart: "जहाँ भारत के युवा",
      titleHighlight: "निर्माण, नेतृत्व और जुड़ाव करते हैं",
      subtitle:
        "InteractUp राष्ट्रीय प्रतियोगिताओं, नेतृत्व फेलोशिप, कैंपस चैप्टर और अंतर्राष्ट्रीय युवा शिखर सम्मेलनों के माध्यम से पूरे भारत में छात्रों और युवा पेशेवरों को सशक्त बनाता है।",
      ctaPrimary: "अवसर देखें",
      ctaSecondary: "अपना मार्ग खोजें",
    },
    countdown: {
      label: "अगला प्रमुख आयोजन",
      days: "दिन",
      hours: "घंटे",
      mins: "मिनट",
      secs: "सेकंड",
    },
    sections: {
      impactTitle: "संख्याओं में राष्ट्रीय प्रभाव",
      impactNote: "नोट: नीचे प्लेसहोल्डर आंकड़े हैं — src/data/siteData.ts में अपडेट करें",
      mapTitle: "हमारा अखिल भारतीय नेटवर्क",
      mapSubtitle: "22+ राज्यों में कैंपस, चैप्टर और युवा लीडर्स को जोड़ना।",
      programsTitle: "कार्यक्रम और पहल",
      quizTitle: "अपना InteractUp मार्ग खोजें",
      storiesTitle: "नेटवर्क की आवाज़ें",
    },
  },
} as const;
