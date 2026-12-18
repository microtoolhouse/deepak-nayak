/* ==========================================================================
   Deepak Nayak Portfolio — Minimal Vanilla JS
   Handles: Theme toggle, EN/HI bilingual switch, mobile menu, scroll reveal,
            active nav highlight, certificate lightbox, spam-protected email,
            and static-friendly contact form with mailto fallback.
   ========================================================================== */

(function () {
  "use strict";

  /* ------------------------------------------------------------------------
     1. Translations (English / Hindi) — strictly factual, matching resume
     ------------------------------------------------------------------------ */
  const i18n = {
    en: {
      skip: "Skip to main content",
      brand_sub: "Lab Technician • MLT",
      nav_about: "About",
      nav_skills: "Skills",
      nav_experience: "Experience",
      nav_education: "Education",
      nav_workflow: "Lab Process",
      nav_contact: "Contact",
      hero_badge: "Open to Hospital & Diagnostic Lab Roles • Gorakhpur, UP",
      hero_role: "Laboratory Technician · Medical Laboratory Technology",
      hero_value:
        "Hands-on pathology technician with 2 years of experience performing accurate routine testing, microscopy, staining, culture work, and analyzer operations with disciplined hygiene and quality control.",
      cta_resume: "Download Resume (PDF)",
      cta_call: "Call Now",
      cta_whatsapp: "WhatsApp",
      fact1_val: "2 Years",
      fact1_lbl: "Pathology Lab",
      fact2_val: "5 Analyzers",
      fact2_lbl: "Operated Hands-On",
      fact3_val: "BMLT",
      fact3_lbl: "Pursuing (Jaipur)",
      fact4_val: "EN / HI",
      fact4_lbl: "Bilingual",
      badge_title: "Verified Experience",
      badge_sub: "Pulse Care Pathology · 2024–2026",
      about_kicker: "About Me",
      about_title: "Dedicated to accurate, dependable diagnostic lab work",
      about_p1:
        "I am a Laboratory Technician based in the Shivaji Nagar Colony area of Gorakhpur, Uttar Pradesh. In my day-to-day work, I collect and process clinical specimens, perform laboratory tests including microscopy, staining and culture techniques, and operate semi-automatic and automated analysis equipment.",
      about_p2:
        "I take pride in keeping every sample properly labelled, ensuring accuracy and reliability of results, maintaining lab cleanliness, following safety protocols, and supporting quality control and documentation processes. I communicate clearly in both English and Hindi with patients, colleagues, and consultants.",
      meta_loc_lbl: "Location",
      meta_loc_val: "Gorakhpur (Shivaji Nagar Colony area), UP",
      meta_lang_lbl: "Languages",
      meta_lang_val: "English, Hindi",
      meta_status_lbl: "Education",
      meta_status_val: "BMLT (Pursuing) · CBSE 12th Biology (84.69%)",
      skills_kicker: "Core Competencies",
      skills_title: "Clinical laboratory skills across routine & specialized benches",
      skills_desc:
        "Practical procedures performed cleanly with clear documentation and attention to patient safety.",
      sk1_title: "Haematology & Blood Bank",
      sk1_i1_t: "CBC (Complete Blood Count)",
      sk1_i1_d: "Measures red cells, white cells, platelets, and hemoglobin to support routine health screening.",
      sk1_i2_t: "ESR (Sedimentation Rate)",
      sk1_i2_d: "Tracks how quickly red blood cells settle in a vertical tube to help flag inflammation.",
      sk1_i3_t: "Blood Grouping & Cross Matching",
      sk1_i3_d: "Determines ABO/Rh blood type and verifies compatibility before safe transfusion.",
      sk2_title: "Clinical Pathology",
      sk2_i1_t: "Urine Examination",
      sk2_i1_d: "Physical, chemical, and microscopic checks supporting UTI, kidney, and glucose evaluation.",
      sk2_i2_t: "Stool Examination",
      sk2_i2_d: "Routine visual, chemical, and microscopic inspection for digestive markers and parasites.",
      sk2_i3_t: "Serological & All Routine Tests",
      sk2_i3_d: "Antigen/antibody blood assays and daily computerized routine diagnostic panels.",
      sk3_title: "Microbiology",
      sk3_i1_t: "Culture Techniques",
      sk3_i1_d: "Preparing specimens on nutrient media to support isolation and identification of microbes.",
      sk3_i2_t: "Specimen Processing",
      sk3_i2_d: "Careful receiving, labelling, centrifugation, and bench preparation to prevent cross-contamination.",
      sk3_i3_t: "Staining & Microscopy",
      sk3_i3_d: "Preparing fixed stained slides and examining cellular and bacterial morphology under the microscope.",
      sk4_title: "Lab Practice & Quality",
      sk4_i1_t: "Sample Collection",
      sk4_i1_d: "Patient-friendly specimen collection, tube selection, and accurate identification.",
      sk4_i2_t: "Quality Control & Report Preparation",
      sk4_i2_d: "Routine QC verification, clean documentation, and computerized report entry.",
      sk4_i3_t: "Safety & Hygiene",
      sk4_i3_d: "Maintaining clean benches, proper PPE usage, and safe sample disposal standards.",
      inst_kicker: "Equipment Familiarity",
      inst_title: "Instruments I operate",
      inst1_t: "Maglumi",
      inst1_d: "Automated immunoassay (CLIA) analyzer for hormones, vitamins & markers.",
      inst2_t: "Biochemistry Analyzer",
      inst2_d: "Measures glucose, liver, kidney & lipid analytes in serum or plasma.",
      inst3_t: "Cell Counter",
      inst3_d: "Hematology analyzer counting RBCs, WBCs & platelets for CBC panels.",
      inst4_t: "Semi-Automatic Analyzer",
      inst4_d: "Photometric bench reading after careful manual sample-reagent mixing.",
      inst5_t: "ABG Analyzer",
      inst5_d: "Measures arterial blood oxygen, carbon dioxide & acid-base balance (pH).",
      exp_kicker: "Experience",
      exp_title: "Verified pathology department tenure",
      exp_date: "04 Jan 2024 – 11 Jan 2026",
      exp_dur: "2 Years",
      exp_role: "Lab Technician — Pathology Department",
      exp_d1: "Collected, labelled, and handled patient samples according to daily lab protocols.",
      exp_d2: "Performed fully computerized and basic laboratory testing procedures accurately.",
      exp_d3: "Maintained proper hygiene, cleanliness, and safety standards across work benches.",
      exp_d4: "Supported routine quality control checks, documentation, and report preparation.",
      exp_quote: "“We found him to be a hardworking, honest, and dedicated employee.”",
      exp_cert_date: "Certificate issued 11/01/2026",
      cert_label: "Official Experience Certificate",
      cert_zoom: "Tap to inspect full certificate",
      cert_caption: "Signed by Dr. Akriti Gupta, MBBS, MD (Pathology) · Reg. No. 126634 · Pulse Care Pathology",
      edu_kicker: "Education",
      edu_title: "Academic foundation in medical laboratory science",
      edu1_badge: "Pursuing",
      edu1_title: "Bachelor of Medical Laboratory Technology (BMLT)",
      edu1_inst: "University of Technology, Jaipur",
      edu1_note: "Currently strengthening theoretical and practical training alongside two years of real-world pathology bench experience.",
      edu2_title: "Class 12th — Science Stream (Biology)",
      edu2_inst: "Central Board of Secondary Education (CBSE)",
      edu2_note: "Strong grounding in Biology and core sciences supporting clinical laboratory techniques and diagnostic understanding.",
      wf_kicker: "A Day in the Lab",
      wf_title: "How I approach every sample, step by step",
      wf_desc: "Consistent discipline across pre-analytical, analytical, and post-analytical stages keeps results reliable.",
      wf1_t: "Sample Collection",
      wf1_d: "Greet patients calmly in Hindi or English, confirm identity, select the right tube, and collect samples safely.",
      wf2_t: "Processing & Labelling",
      wf2_d: "Verify labels immediately, log details on the computer, and prepare serum, slides, or culture media cleanly.",
      wf3_t: "Testing & Analysis",
      wf3_d: "Run microscopy, staining, routine tests, and analyzers (cell counter, biochemistry, Maglumi, ABG, semi-auto).",
      wf4_t: "Quality Control",
      wf4_d: "Monitor control readings, keep benches hygienic, follow safety rules, and flag anything needing review.",
      wf5_t: "Report Preparation",
      wf5_d: "Double-check entries against source specimens and prepare accurate documentation for pathologist sign-off.",
      vid_kicker: "In the Lab",
      vid_title: "Real moments at the pathology bench",
      vid_desc: "Short clips from my day-to-day laboratory workspace with microscopy and analyzer equipment.",
      vid1_title: "Microscopy & Maglumi 800 Bench",
      vid1_sub: "Binocular microscope workspace with Snibe Maglumi 800 immunoassay analyzer.",
      vid2_title: "Automated Analyzer Workstation",
      vid2_sub: "Routine analyzer setup paired with computerized laboratory documentation.",
      vid_fallback: "Your browser does not support embedded video playback.",
      contact_kicker: "Get in Touch",
      contact_title: "Hiring a Laboratory Technician in Gorakhpur?",
      contact_lead:
        "I am available for full-time roles at hospitals, diagnostic centres, and pathology laboratories in Gorakhpur and nearby areas. Reach out directly by phone, WhatsApp, email, or the quick form.",
      ct_phone_lbl: "Call Directly",
      ct_wa_lbl: "WhatsApp Message",
      ct_wa_val: "Chat on WhatsApp",
      ct_email_lbl: "Email (spam-protected)",
      ct_email_val: "Open email app",
      ct_res_lbl: "Resume Document",
      ct_res_val: "Download PDF Resume",
      ct_location: "Shivaji Nagar Colony area, Gorakhpur, Uttar Pradesh, India",
      form_title: "Send a quick message",
      form_sub: "Share your hospital/lab name and role details. I will respond promptly.",
      form_name_lbl: "Your Name",
      form_org_lbl: "Hospital / Diagnostic Lab",
      form_contact_lbl: "Phone or Email",
      form_msg_lbl: "Message",
      form_submit: "Send Message",
      footer_sub: "Laboratory Technician · Gorakhpur, Uttar Pradesh",
      footer_resume: "Resume PDF",
      footer_disclaimer: "Portfolio website. Not a diagnostic or medical-advice service.",
      lb_title: "Pulse Care Pathology — Experience Certificate",
      lb_sub: "Issued 11/01/2026 · Signed by Dr. Akriti Gupta, MBBS, MD (Pathology)",
    },
    hi: {
      skip: "मुख्य सामग्री पर जाएँ",
      brand_sub: "लैब टेक्नीशियन • MLT",
      nav_about: "परिचय",
      nav_skills: "कौशल",
      nav_experience: "अनुभव",
      nav_education: "शिक्षा",
      nav_workflow: "लैब प्रक्रिया",
      nav_contact: "संपर्क",
      hero_badge: "अस्पताल और डायग्नोस्टिक लैब पदों हेतु उपलब्ध • गोरखपुर, उ.प्र.",
      hero_role: "लैबोरेटरी टेक्नीशियन · मेडिकल लैबोरेटरी टेक्नोलॉजी",
      hero_value:
        "पैथोलॉजी विभाग में 2 वर्षों के व्यावहारिक अनुभव के साथ रूटीन जांच, माइक्रोस्कोपी, स्टेनिंग, कल्चर और सेमी-ऑटोमेटिक/ऑटोमेटेड एनालाइज़र संचालन में कुशल। स्वच्छता, सुरक्षा और क्वालिटी कंट्रोल के प्रति प्रतिबद्ध।",
      cta_resume: "रिज़्यूमे डाउनलोड (PDF)",
      cta_call: "कॉल करें",
      cta_whatsapp: "व्हाट्सऐप",
      fact1_val: "2 वर्ष",
      fact1_lbl: "पैथोलॉजी लैब",
      fact2_val: "5 एनालाइज़र",
      fact2_lbl: "व्यावहारिक संचालन",
      fact3_val: "BMLT",
      fact3_lbl: "अध्ययनरत (जयपुर)",
      fact4_val: "हिं / EN",
      fact4_lbl: "द्विभाषी",
      badge_title: "सत्यापित अनुभव",
      badge_sub: "पल्स केयर पैथोलॉजी · 2024–2026",
      about_kicker: "मेरे बारे में",
      about_title: "सटीक और विश्वसनीय डायग्नोस्टिक लैब कार्य के लिए समर्पित",
      about_p1:
        "मैं शिवाजी नगर कॉलोनी क्षेत्र, गोरखपुर (उत्तर प्रदेश) से एक लैबोरेटरी टेक्नीशियन हूँ। मेरे दैनिक कार्य में सैंपल कलेक्शन और प्रोसेसिंग, माइक्रोस्कोपी, स्टेनिंग व कल्चर तकनीकें, तथा सेमी-ऑटोमेटिक व ऑटोमेटेड एनालिसिस उपकरणों का संचालन शामिल है।",
      about_p2:
        "मैं हर सैंपल की सही लेबलिंग, परिणामों की सटीकता, प्रयोगशाला की स्वच्छता, सुरक्षा प्रोटोकॉल और क्वालिटी कंट्रोल व डॉक्यूमेंटेशन का विशेष ध्यान रखता हूँ। मैं हिंदी और अंग्रेज़ी दोनों भाषाओं में मरीज़ों और टीम के साथ स्पष्ट संवाद करता हूँ।",
      meta_loc_lbl: "स्थान",
      meta_loc_val: "गोरखपुर (शिवाजी नगर कॉलोनी क्षेत्र), उ.प्र.",
      meta_lang_lbl: "भाषाएँ",
      meta_lang_val: "हिंदी, अंग्रेज़ी",
      meta_status_lbl: "शिक्षा",
      meta_status_val: "BMLT (अध्ययनरत) · CBSE 12वीं बायोलॉजी (84.69%)",
      skills_kicker: "मुख्य कौशल",
      skills_title: "रूटीन और विशेष बेंच पर क्लिनिकल लैब दक्षता",
      skills_desc: "स्वच्छ प्रक्रिया, सटीक डॉक्यूमेंटेशन और रोगी सुरक्षा के साथ किए जाने वाले व्यावहारिक परीक्षण।",
      sk1_title: "हीमेटोलॉजी और ब्लड बैंक",
      sk1_i1_t: "CBC (कम्प्लीट ब्लड काउंट)",
      sk1_i1_d: "लाल रक्त कोशिकाओं, श्वेत रक्त कोशिकाओं, प्लेटलेट्स और हीमोग्लोबिन की जांच।",
      sk1_i2_t: "ESR (सेडिमेंटेशन रेट)",
      sk1_i2_d: "शरीर में सूजन या संक्रमण के संकेतों के लिए लाल रक्त कोशिकाओं के बैठने की गति मापता है।",
      sk1_i3_t: "ब्लड ग्रुपिंग और क्रॉस मैचिंग",
      sk1_i3_d: "ABO/Rh ब्लड ग्रुप की पहचान और सुरक्षित रक्त आधान (ट्रांसफ्यूज़न) से पहले अनुकूलता की जांच।",
      sk2_title: "क्लिनिकल पैथोलॉजी",
      sk2_i1_t: "यूरिन जांच (Urinalysis)",
      sk2_i1_d: "संक्रमण, किडनी स्वास्थ्य और शुगर के आकलन हेतु भौतिक, रासायनिक और सूक्ष्मदर्शी जांच।",
      sk2_i2_t: "स्टूल जांच",
      sk2_i2_d: "पाचन संबंधी संकेतों और परजीवियों की पहचान के लिए रूटीन एवं सूक्ष्मदर्शी परीक्षण।",
      sk2_i3_t: "सीरोलॉजिकल और सभी रूटीन टेस्ट",
      sk2_i3_d: "एंटीजन/एंटीबॉडी रक्त जांच और दैनिक कंप्यूटरीकृत रूटीन पैथोलॉजी परीक्षण।",
      sk3_title: "माइक्रोबायोलॉजी",
      sk3_i1_t: "कल्चर तकनीक",
      sk3_i1_d: "सूक्ष्मजीवों की पहचान के लिए न्यूट्रिएंट मीडिया पर सैंपल तैयार करना और कल्चर प्रक्रिया।",
      sk3_i2_t: "स्पेसिमेन प्रोसेसिंग",
      sk3_i2_d: "संदूषण रोकने के लिए सैंपल की सही प्राप्ति, लेबलिंग, सेंट्रीफ्यूगेशन और तैयारी।",
      sk3_i3_t: "स्टेनिंग और माइक्रोस्कोपी",
      sk3_i3_d: "स्टेन्ड स्लाइड तैयार करना और सूक्ष्मदर्शी से कोशिकाओं व जीवाणुओं का निरीक्षण करना।",
      sk4_title: "लैब अभ्यास और गुणवत्ता",
      sk4_i1_t: "सैंपल कलेक्शन",
      sk4_i1_d: "सहज और सुरक्षित नमूना संग्रह, सही ट्यूब का चयन और सटीक पहचान।",
      sk4_i2_t: "क्वालिटी कंट्रोल और रिपोर्ट तैयारी",
      sk4_i2_d: "दैनिक QC जांच, स्वच्छ रिकॉर्ड और कंप्यूटरीकृत रिपोर्ट प्रविष्टि।",
      sk4_i3_t: "सुरक्षा और स्वच्छता",
      sk4_i3_d: "साफ कार्यस्थल, PPE का सही उपयोग और सुरक्षित अपशिष्ट निपटान मानकों का पालन।",
      inst_kicker: "उपकरण संचालन",
      inst_title: "वे एनालाइज़र जो मैं संचालित करता हूँ",
      inst1_t: "Maglumi",
      inst1_d: "हार्मोन, विटामिन और संक्रमण मार्करों के लिए ऑटोमेटेड CLIA इम्यूनोएसे एनालाइज़र।",
      inst2_t: "बायोकेमिस्ट्री एनालाइज़र",
      inst2_d: "सीरम/प्लाज़्मा में शुगर, लिवर, किडनी और लिपिड मापदंडों की जांच।",
      inst3_t: "सेल काउंटर",
      inst3_d: "CBC के लिए RBC, WBC और प्लेटलेट्स की गिनती करने वाला हीमेटोलॉजी एनालाइज़र।",
      inst4_t: "सेमी-ऑटोमेटिक एनालाइज़र",
      inst4_d: "मैनुअल सैंपल-रीएजेंट मिश्रण के बाद फोटोमेट्रिक रीडिंग और गणना।",
      inst5_t: "ABG एनालाइज़र",
      inst5_d: "धमनी रक्त में ऑक्सीजन, कार्बन डाइऑक्साइड और अम्ल-क्षार संतुलन (pH) की जांच।",
      exp_kicker: "कार्य अनुभव",
      exp_title: "सत्यापित पैथोलॉजी विभाग अनुभव",
      exp_date: "04 जनवरी 2024 – 11 जनवरी 2026",
      exp_dur: "2 वर्ष",
      exp_role: "लैब टेक्नीशियन — पैथोलॉजी विभाग",
      exp_d1: "दैनिक लैब प्रोटोकॉल के अनुसार रोगी के सैंपल एकत्र करना, लेबल लगाना और संभालना।",
      exp_d2: "पूरी तरह से कंप्यूटरीकृत और बुनियादी प्रयोगशाला जांच प्रक्रियाओं का सटीक संचालन।",
      exp_d3: "कार्यस्थल पर स्वच्छता, साफ-सफाई और सुरक्षा मानकों का नियमित पालन।",
      exp_d4: "दैनिक क्वालिटी कंट्रोल जांच, डॉक्यूमेंटेशन और रिपोर्ट तैयार करने में सहयोग।",
      exp_quote: "“हमने उन्हें एक मेहनती, ईमानदार और समर्पित कर्मचारी पाया।”",
      exp_cert_date: "प्रमाण पत्र जारी तिथि 11/01/2026",
      cert_label: "आधिकारिक अनुभव प्रमाण पत्र",
      cert_zoom: "पूरा प्रमाण पत्र देखने के लिए टैप करें",
      cert_caption: "डॉ. आकृति गुप्ता, MBBS, MD (पैथोलॉजी) · पंजी. सं. 126634 · पल्स केयर पैथोलॉजी द्वारा हस्ताक्षरित",
      edu_kicker: "शिक्षा",
      edu_title: "मेडिकल लैबोरेटरी विज्ञान में शैक्षणिक आधार",
      edu1_badge: "अध्ययनरत",
      edu1_title: "बैचलर ऑफ मेडिकल लैबोरेटरी टेक्नोलॉजी (BMLT)",
      edu1_inst: "यूनिवर्सिटी ऑफ टेक्नोलॉजी, जयपुर",
      edu1_note: "दो वर्षों के वास्तविक पैथोलॉजी अनुभव के साथ सैद्धांतिक और व्यावहारिक प्रशिक्षण जारी।",
      edu2_title: "कक्षा 12वीं — विज्ञान वर्ग (जीव विज्ञान)",
      edu2_inst: "केंद्रीय माध्यमिक शिक्षा बोर्ड (CBSE)",
      edu2_note: "जीव विज्ञान और मुख्य विज्ञान विषयों में मजबूत आधार, जो क्लिनिकल लैब कार्य में सहायक है।",
      wf_kicker: "लैब में एक दिन",
      wf_title: "हर सैंपल को संभालने की मेरी क्रमबद्ध प्रक्रिया",
      wf_desc: "प्री-एनालिटिकल से पोस्ट-एनालिटिकल चरणों तक अनुशासन सटीक परिणाम सुनिश्चित करता है।",
      wf1_t: "सैंपल कलेक्शन",
      wf1_d: "हिंदी या अंग्रेज़ी में सहज संवाद, पहचान पुष्टि, सही ट्यूब चयन और सुरक्षित नमूना संग्रह।",
      wf2_t: "प्रोसेसिंग और लेबलिंग",
      wf2_d: "तुरंत लेबल सत्यापन, कंप्यूटर पर एंट्री और सीरम, स्लाइड या कल्चर मीडिया की स्वच्छ तैयारी।",
      wf3_t: "टेस्टिंग और विश्लेषण",
      wf3_d: "माइक्रोस्कोपी, स्टेनिंग, रूटीन जांच और सभी प्रमुख एनालाइज़र पर परीक्षण।",
      wf4_t: "क्वालिटी कंट्रोल",
      wf4_d: "कंट्रोल रीडिंग की जांच, स्वच्छता और सुरक्षा नियमों का पालन, तथा संदेह होने पर सत्यापन।",
      wf5_t: "रिपोर्ट तैयारी",
      wf5_d: "स्रोत सैंपल से डेटा का मिलान कर पैथोलॉजिस्ट की समीक्षा हेतु सटीक रिपोर्ट तैयार करना।",
      vid_kicker: "लैब की झलक",
      vid_title: "पैथोलॉजी कार्यस्थल के वास्तविक दृश्य",
      vid_desc: "माइक्रोस्कोपी और एनालाइज़र उपकरणों के साथ मेरे दैनिक प्रयोगशाला कार्यस्थल की झलक।",
      vid1_title: "माइक्रोस्कोपी और Maglumi 800 बेंच",
      vid1_sub: "बाइनोकुलर माइक्रोस्कोप और पीछे Snibe Maglumi 800 इम्यूनोएसे एनालाइज़र।",
      vid2_title: "ऑटोमेटेड एनालाइज़र वर्कस्टेशन",
      vid2_sub: "कंप्यूटरीकृत डॉक्यूमेंटेशन के साथ रूटीन एनालाइज़र कार्यस्थल।",
      vid_fallback: "आपका ब्राउज़र एम्बेडेड वीडियो प्लेबैक सपोर्ट नहीं करता।",
      contact_kicker: "संपर्क करें",
      contact_title: "गोरखपुर में लैब टेक्नीशियन की तलाश है?",
      contact_lead:
        "मैं गोरखपुर और आसपास के अस्पतालों, डायग्नोस्टिक सेंटरों और पैथोलॉजी लैब में पूर्णकालिक पदों के लिए उपलब्ध हूँ। कॉल, व्हाट्सऐप, ईमेल या नीचे दिए गए फ़ॉर्म से सीधे संपर्क करें।",
      ct_phone_lbl: "सीधे कॉल करें",
      ct_wa_lbl: "व्हाट्सऐप संदेश",
      ct_wa_val: "व्हाट्सऐप पर चैट करें",
      ct_email_lbl: "ईमेल (स्पैम-सुरक्षित)",
      ct_email_val: "ईमेल ऐप खोलें",
      ct_res_lbl: "रिज़्यूमे दस्तावेज़",
      ct_res_val: "PDF रिज़्यूमे डाउनलोड करें",
      ct_location: "शिवाजी नगर कॉलोनी क्षेत्र, गोरखपुर, उत्तर प्रदेश, भारत",
      form_title: "त्वरित संदेश भेजें",
      form_sub: "अपने अस्पताल/लैब का नाम और पद का विवरण साझा करें। मैं शीघ्र उत्तर दूँगा।",
      form_name_lbl: "आपका नाम",
      form_org_lbl: "अस्पताल / डायग्नोस्टिक लैब",
      form_contact_lbl: "फ़ोन नंबर या ईमेल",
      form_msg_lbl: "संदेश",
      form_submit: "संदेश भेजें",
      footer_sub: "लैबोरेटरी टेक्नीशियन · गोरखपुर, उत्तर प्रदेश",
      footer_resume: "रिज़्यूमे PDF",
      footer_disclaimer: "पोर्टफोलियो वेबसाइट। यह कोई डायग्नोस्टिक या चिकित्सीय सलाह सेवा नहीं है।",
      lb_title: "पल्स केयर पैथोलॉजी — अनुभव प्रमाण पत्र",
      lb_sub: "जारी तिथि 11/01/2026 · डॉ. आकृति गुप्ता, MBBS, MD (पैथोलॉजी) द्वारा हस्ताक्षरित",
    },
  };

  let currentLang = "en";

  function applyLanguage(lang) {
    if (!i18n[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (i18n[lang][key]) {
        el.textContent = i18n[lang][key];
      }
    });
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    try {
      localStorage.setItem("dn-lang", lang);
    } catch (e) {}
  }

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.getAttribute("data-lang")));
  });

  try {
    const savedLang = localStorage.getItem("dn-lang");
    if (savedLang === "hi" || savedLang === "en") {
      applyLanguage(savedLang);
    }
  } catch (e) {}

  /* ------------------------------------------------------------------------
     2. Light / Dark Theme Toggle
     ------------------------------------------------------------------------ */
  const themeBtn = document.getElementById("theme-toggle");
  function syncThemeLabel() {
    if (!themeBtn) return;
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    themeBtn.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
  }
  syncThemeLabel();

  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("dn-theme", next);
      } catch (e) {}
      syncThemeLabel();
    });
  }

  /* ------------------------------------------------------------------------
     3. Mobile Menu Toggle
     ------------------------------------------------------------------------ */
  const menuBtn = document.getElementById("menu-toggle");
  const mobileMenu = document.getElementById("mobile-menu");

  function closeMobileMenu() {
    if (!menuBtn || !mobileMenu) return;
    menuBtn.setAttribute("aria-expanded", "false");
    menuBtn.setAttribute("aria-label", "Open navigation menu");
    mobileMenu.hidden = true;
  }

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener("click", () => {
      const expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      menuBtn.setAttribute(
        "aria-label",
        expanded ? "Open navigation menu" : "Close navigation menu"
      );
      mobileMenu.hidden = expanded;
    });

    mobileMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileMenu);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuBtn.getAttribute("aria-expanded") === "true") {
        closeMobileMenu();
        menuBtn.focus();
      }
    });
  }

  /* ------------------------------------------------------------------------
     4. Spam-Protected Email Action (assembled only on interaction)
     ------------------------------------------------------------------------ */
  const emailBtn = document.getElementById("email-action-btn");
  function getEmailAddress() {
    if (!emailBtn) return "";
    return `${emailBtn.dataset.u}@${emailBtn.dataset.d}`;
  }
  if (emailBtn) {
    emailBtn.addEventListener("click", () => {
      const addr = getEmailAddress();
      const subj = encodeURIComponent("Laboratory Technician Opportunity — Gorakhpur");
      window.location.href = `mailto:${addr}?subject=${subj}`;
      const lbl = document.getElementById("email-btn-label");
      if (lbl) lbl.textContent = addr;
    });
  }

  /* ------------------------------------------------------------------------
     5. Experience Certificate Lightbox (accessible modal + Escape + focus)
     ------------------------------------------------------------------------ */
  const openCertBtn = document.getElementById("open-cert-btn");
  const closeCertBtn = document.getElementById("close-cert-btn");
  const lightbox = document.getElementById("cert-lightbox");
  const backdrop = document.getElementById("lightbox-backdrop");
  let lastFocused = null;

  function openLightbox() {
    if (!lightbox) return;
    lastFocused = document.activeElement;
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    if (closeCertBtn) closeCertBtn.focus();
  }

  function closeLightbox() {
    if (!lightbox || lightbox.hidden) return;
    lightbox.hidden = true;
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus();
    }
  }

  if (openCertBtn) openCertBtn.addEventListener("click", openLightbox);
  if (closeCertBtn) closeCertBtn.addEventListener("click", closeLightbox);
  if (backdrop) backdrop.addEventListener("click", closeLightbox);

  document.addEventListener("keydown", (e) => {
    if (!lightbox || lightbox.hidden) return;
    if (e.key === "Escape") {
      closeLightbox();
    } else if (e.key === "Tab") {
      // Single focusable control in modal — trap focus smoothly inside dialog
      e.preventDefault();
      if (closeCertBtn) closeCertBtn.focus();
    }
  });

  /* ------------------------------------------------------------------------
     6. Contact Form Validation + Formspree Submit / mailto Fallback
     ------------------------------------------------------------------------ */
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");

  function setError(inputId, errId, msg) {
    const input = document.getElementById(inputId);
    const err = document.getElementById(errId);
    if (input) input.classList.toggle("invalid", Boolean(msg));
    if (err) err.textContent = msg;
  }

  if (form) {
    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      if (statusEl) {
        statusEl.textContent = "";
        statusEl.classList.remove("error");
      }

      const name = document.getElementById("sender-name").value.trim();
      const org = document.getElementById("sender-org").value.trim();
      const contact = document.getElementById("sender-contact").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      let valid = true;
      if (!name) {
        setError(
          "sender-name",
          "err-name",
          currentLang === "hi" ? "कृपया अपना नाम दर्ज करें।" : "Please enter your name."
        );
        valid = false;
      } else {
        setError("sender-name", "err-name", "");
      }

      if (!contact) {
        setError(
          "sender-contact",
          "err-contact",
          currentLang === "hi"
            ? "कृपया फ़ोन नंबर या ईमेल दर्ज करें।"
            : "Please provide a phone number or email."
        );
        valid = false;
      } else {
        setError("sender-contact", "err-contact", "");
      }

      if (!message || message.length < 8) {
        setError(
          "sender-message",
          "err-message",
          currentLang === "hi"
            ? "कृपया थोड़ा विस्तृत संदेश लिखें।"
            : "Please enter a brief message (at least 8 characters)."
        );
        valid = false;
      } else {
        setError("sender-message", "err-message", "");
      }

      if (!valid) return;

      const action = form.getAttribute("action") || "";
      const isPlaceholder = action.includes("REPLACE_WITH_YOUR_FORMSPREE_ID");

      if (isPlaceholder) {
        // Graceful mailto fallback while Formspree endpoint is still a placeholder
        const addr = getEmailAddress();
        const subject = encodeURIComponent(
          `Lab Technician Inquiry from ${name}${org ? " (" + org + ")" : ""}`
        );
        const body = encodeURIComponent(
          `Name: ${name}\nOrganization: ${org || "N/A"}\nContact: ${contact}\n\nMessage:\n${message}`
        );
        if (statusEl) {
          statusEl.textContent =
            currentLang === "hi"
              ? "ऑनलाइन फ़ॉर्म एंडपॉइंट अभी सेट नहीं है — आपका संदेश भेजने के लिए ईमेल ऐप खोला जा रहा है।"
              : "Online form endpoint is not configured yet — opening your email app with your message pre-filled.";
        }
        window.location.href = `mailto:${addr}?subject=${subject}&body=${body}`;
        form.reset();
        return;
      }

      try {
        const submitBtn = document.getElementById("form-submit-btn");
        if (submitBtn) submitBtn.disabled = true;
        const res = await fetch(action, {
          method: "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" },
        });
        if (res.ok) {
          form.reset();
          if (statusEl) {
            statusEl.textContent =
              currentLang === "hi"
                ? "धन्यवाद! आपका संदेश सफलतापूर्वक भेज दिया गया है।"
                : "Thank you! Your message has been sent successfully.";
          }
        } else {
          throw new Error("Request failed");
        }
      } catch (err) {
        if (statusEl) {
          statusEl.classList.add("error");
          statusEl.textContent =
            currentLang === "hi"
              ? "संदेश भेजने में समस्या आई। कृपया कॉल या व्हाट्सऐप से संपर्क करें।"
              : "Could not send message right now. Please call or message on WhatsApp instead.";
        }
      } finally {
        const submitBtn = document.getElementById("form-submit-btn");
        if (submitBtn) submitBtn.disabled = false;
      }
    });
  }

  /* ------------------------------------------------------------------------
     7. Scroll Reveal & Active Nav Highlight (respects reduced motion)
     ------------------------------------------------------------------------ */
  const reveals = document.querySelectorAll(".reveal");
  const reducedMotion = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reducedMotion || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-visible"));
  } else {
    document.documentElement.classList.add("js-reveal");
    const revealInViewNow = () => {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      reveals.forEach((el) => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh * 1.05) {
          el.classList.add("is-visible");
        }
      });
    };
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting || entry.boundingClientRect.top < window.innerHeight) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: "0px 0px 80px 0px" }
    );
    reveals.forEach((el) => revealObserver.observe(el));
    revealInViewNow();
    window.addEventListener("load", revealInViewNow, { once: true });
  }

  const navLinks = document.querySelectorAll(".main-nav a");
  const sections = document.querySelectorAll("main section[id]");
  if ("IntersectionObserver" in window && navLinks.length && sections.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((a) => {
              a.classList.toggle("active", a.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* Pause other lab videos when one starts playing */
  const labVideos = document.querySelectorAll(".lab-video");
  labVideos.forEach((vid) => {
    vid.addEventListener("play", () => {
      labVideos.forEach((other) => {
        if (other !== vid && !other.paused) other.pause();
      });
    });
  });

  /* Update footer copyright year if needed */
  const yearEl = document.getElementById("year");
  if (yearEl) {
    const yr = new Date().getFullYear();
    if (yr >= 2026) yearEl.textContent = String(yr);
  }
})();
