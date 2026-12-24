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
        "Medical Laboratory Technologist with ~2.5 years of verified experience across Ayush Pathology and Pulse Care Pathology — skilled in routine haematology, biochemistry, thyroid/immunoassay, serology, microbiology culture plating, adult & pediatric phlebotomy, and automated analyzer operations.",
      cta_resume: "Download Resume (PDF)",
      cta_call: "Call Now",
      cta_whatsapp: "WhatsApp",
      fact1_val: "~2.5 Yrs",
      fact1_lbl: "2 Verified Labs",
      fact2_val: "5 Analyzers",
      fact2_lbl: "Maglumi, Mispa & More",
      fact3_val: "BMLT",
      fact3_lbl: "Pursuing (Jaipur)",
      fact4_val: "EN / HI",
      fact4_lbl: "Bilingual",
      badge_title: "2 Verified Certificates",
      badge_sub: "Ayush & Pulse Care Pathology",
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
      sk1_i1_t: "CBC & ESR",
      sk1_i1_d: "Complete Blood Count (RBC, WBC, Platelets, Hb) and Erythrocyte Sedimentation Rate for anemia, infection, and inflammation screening.",
      sk1_i2_t: "Blood Grouping & Cross Matching",
      sk1_i2_d: "ABO/Rh blood typing and compatibility cross matching prior to safe transfusion.",
      sk1_i3_t: "Malaria Parasite Microscopy",
      sk1_i3_d: "Peripheral blood smear / rapid screening to support malaria diagnosis.",
      sk5_title: "Biochemistry & Immunoassay",
      sk5_i1_t: "Blood Sugar (F/PP/R) & HbA1c",
      sk5_i1_d: "Fasting, post-prandial, random glucose, and 3-month glycemic control (HbA1c) assays.",
      sk5_i2_t: "LFT, KFT & Lipid Profile",
      sk5_i2_d: "Liver enzymes, kidney function markers, cholesterol panels, calcium, and uric acid.",
      sk5_i3_t: "Thyroid (T3, T4, TSH) & Electrolytes",
      sk5_i3_d: "CLIA hormone profiling plus serum electrolytes (Sodium, Potassium).",
      sk2_title: "Clinical Pathology & Serology",
      sk2_i1_t: "Urine R&M & Stool Examination",
      sk2_i1_d: "Physical, chemical, and microscopic checks for UTIs, renal markers, glucose, and parasites.",
      sk2_i2_t: "Fever & Rapid Serology",
      sk2_i2_d: "Widal Test and Dengue NS1 / IgG / IgM antigen-antibody assays.",
      sk2_i3_t: "Viral Markers & Routine Panels",
      sk2_i3_d: "HIV, HBsAg, HCV screening and daily computerized routine diagnostic panels.",
      sk3_title: "Microbiology & Culture",
      sk3_i1_t: "Culture & Multi-Sector Plating",
      sk3_i1_d: "2- and 3-sector partitioned agar plating with underside labeling for routine specimen isolation.",
      sk3_i2_t: "Specimen Processing",
      sk3_i2_d: "Careful receiving, vacutainer handling, centrifugation, and bench preparation preventing cross-contamination.",
      sk3_i3_t: "Staining & Microscopy",
      sk3_i3_d: "Fixed stained slide preparation and cellular/bacterial morphology examination.",
      sk4_title: "Phlebotomy, Quality & Lab Practice",
      sk4_i1_t: "Adult & Pediatric Sample Collection",
      sk4_i1_d: "Skilled venipuncture for adults and small children (pediatric phlebotomy), correct tube order, and patient comfort.",
      sk4_i2_t: "Quality Control & Report Dispatch",
      sk4_i2_d: "Routine QC verification, computerized LIMS entry, documentation, and timely report dispatch.",
      sk4_i3_t: "Biosafety & Waste Hygiene",
      sk4_i3_d: "Clean bench maintenance, proper PPE usage, and segregated biohazard liquid waste disposal.",
      inst_kicker: "Equipment Familiarity",
      inst_title: "Instruments I operate",
      inst1_t: "Snibe Maglumi 800",
      inst1_d: "Automated CLIA immunoassay analyzer for Thyroid (T3/T4/TSH), hormones, vitamins & markers.",
      inst2_t: "Agappe Mispa Analyzer",
      inst2_d: "Fully automated biochemistry analyzer for LFT, KFT, Lipid, Glucose, Calcium & Uric Acid.",
      inst3_t: "Cell Counter",
      inst3_d: "Hematology analyzer counting RBCs, WBCs & platelets for CBC panels.",
      inst4_t: "Semi-Automatic Analyzer",
      inst4_d: "Photometric bench reading after careful manual sample-reagent mixing.",
      inst5_t: "ABG Analyzer",
      inst5_d: "Measures arterial blood oxygen, carbon dioxide & acid-base balance (pH).",
      exp_kicker: "Experience",
      exp_title: "Verified pathology laboratory experience",
      exp2_date: "05 Jul 2026 – 21 Dec 2026",
      exp2_dur: "~5.5 Months · Latest",
      exp2_role: "Medical Laboratory Technologist",
      exp2_d1: "Independently performed routine haematology, biochemistry, thyroid, serology, and urine microscopy panels.",
      exp2_d2: "Tests verified: CBC, ESR, Blood Grouping, Blood Sugar (F/PP/R), HbA1c, LFT, KFT, Lipid Profile, Thyroid Profile (T3, T4, TSH), Urine R&M, Widal, Malaria Parasite, Dengue NS1/IgG/IgM, HIV, HBsAg, HCV, Electrolytes (Na⁺/K⁺), Calcium & Uric Acid.",
      exp2_d3: "Recognized for expert blood sample collection in both adults and small children (pediatric phlebotomy).",
      exp2_d4: "Handled sample processing, quality control verification, and timely report dispatch.",
      exp2_quote: "“During his working period, he was found sincere, hardworking and responsible in his work.”",
      cert2_label: "Ayush Pathology Certificate",
      cert2_caption: "Signed by Dr. Deval B. Dubey, MBBS, MD (Path, KGMU) · Reg. No. UPMCI 86763",
      lb2_title: "Ayush Pathology — Experience Certificate",
      lb2_sub: "05 Jul 2026 – 21 Dec 2026 · Signed by Dr. Deval B. Dubey, MBBS, MD (Path, KGMU)",
      exp_date: "04 Jan 2024 – 11 Jan 2026",
      exp_dur: "2 Years",
      exp_role: "Lab Technician — Pathology Department",
      exp_d1: "Collected, labelled, and handled patient samples according to daily lab protocols.",
      exp_d2: "Performed fully computerized and basic laboratory testing procedures accurately.",
      exp_d3: "Maintained proper hygiene, cleanliness, and safety standards across work benches.",
      exp_d4: "Supported routine quality control checks, documentation, and report preparation.",
      exp_quote: "“We found him to be a hardworking, honest, and dedicated employee.”",
      exp_cert_date: "Certificate issued 11/01/2026",
      cert_label: "Pulse Care Certificate",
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
      vid_title: "Equipment, culture work & bench workflow",
      vid_desc: "Real clips and annotated photos from my pathology workspace — labeled clearly so fellow technicians and pathologists can see exact bench practices at a glance.",
      gal_heading: "Bench Work & Microbiology Plates",
      gal_privacy: "Patient IDs redacted per confidentiality SOP",
      g1_tag: "Microscopy & CLIA",
      g1_title: "Microscope & Snibe Maglumi 800 Bench",
      g1_sub: "Binocular light microscope for smears & urine/stool microscopy, paired with the Snibe Maglumi 800 (CLIA) immunoassay analyzer behind.",
      g2_tag: "Clinical Chemistry",
      g2_title: "Agappe Mispa Automated Analyzer",
      g2_sub: "Open reaction/reagent rotor for automated serum chemistry runs (LFT, KFT, Lipid, Glucose) connected to the LIMS reporting workstation.",
      g3_tag: "Microbiology SOP",
      g3_title: "2-Sector Divided Culture Plate (Base View)",
      g3_sub: "Half-plate partitioning allows two routine specimens on one agar dish. Labeled on the underside (bottom) so lid swaps or condensation never lose identity.",
      g4_tag: "Culture Partitioning",
      g4_title: "3-Sector Divided Culture Plate (Base View)",
      g4_sub: "Three-way sector division for high-throughput routine screening (e.g., urine/swab primary streaking) with clean separation before incubation.",
      vid_subheading: "Short Workspace Clips",
      vid_count: "3 vertical clips · tap to play",
      vc1_tag: "Microscopy & CLIA",
      vid1_title: "Microscopy & Maglumi 800 Bench",
      vid1_sub: "Binocular microscope workspace with Snibe Maglumi 800 immunoassay analyzer and racked vacutainers.",
      vc2_tag: "Clinical Chemistry",
      vid2_title: "Automated Analyzer Workstation",
      vid2_sub: "Agappe Mispa biochemistry analyzer with open reaction rotor paired with computerized documentation.",
      vc3_tag: "Console & QC",
      vid3_title: "Analyzer Software & Sample Review",
      vid3_sub: "Working at the Maglumi 800 control console with racked specimen tubes for run verification & digital reporting.",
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
        "आयुष पैथोलॉजी और पल्स केयर पैथोलॉजी में ~2.5 वर्षों के सत्यापित अनुभव के साथ मेडिकल लैबोरेटरी टेक्नोलॉजिस्ट — हीमेटोलॉजी, बायोकेमिस्ट्री, थायरॉइड/इम्यूनोएसे, सीरोलॉजी, कल्चर प्लेटिंग, वयस्क एवं बाल (पेडियाट्रिक) सैंपल कलेक्शन और ऑटोमेटेड एनालाइज़र संचालन में कुशल।",
      cta_resume: "रिज़्यूमे डाउनलोड (PDF)",
      cta_call: "कॉल करें",
      cta_whatsapp: "व्हाट्सऐप",
      fact1_val: "~2.5 वर्ष",
      fact1_lbl: "2 सत्यापित लैब",
      fact2_val: "5 एनालाइज़र",
      fact2_lbl: "Maglumi, Mispa व अन्य",
      fact3_val: "BMLT",
      fact3_lbl: "अध्ययनरत (जयपुर)",
      fact4_val: "हिं / EN",
      fact4_lbl: "द्विभाषी",
      badge_title: "2 सत्यापित प्रमाण पत्र",
      badge_sub: "आयुष और पल्स केयर पैथोलॉजी",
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
      sk1_i1_t: "CBC और ESR",
      sk1_i1_d: "एनीमिया, संक्रमण और सूजन की जांच हेतु कम्प्लीट ब्लड काउंट (RBC, WBC, प्लेटलेट्स, Hb) और ESR।",
      sk1_i2_t: "ब्लड ग्रुपिंग और क्रॉस मैचिंग",
      sk1_i2_d: "ABO/Rh ब्लड ग्रुप की पहचान और सुरक्षित रक्त आधान से पहले क्रॉस मैचिंग।",
      sk1_i3_t: "मलेरिया पैरासाइट माइक्रोस्कोपी",
      sk1_i3_d: "मलेरिया के आकलन हेतु पेरिफेरल ब्लड स्मीयर एवं रैपिड स्क्रीनिंग।",
      sk5_title: "बायोकेमिस्ट्री और इम्यूनोएसे",
      sk5_i1_t: "ब्लड शुगर (F/PP/R) और HbA1c",
      sk5_i1_d: "फास्टिंग, PP, रैंडम शुगर और 3 माह के शुगर नियंत्रण (HbA1c) की जांच।",
      sk5_i2_t: "LFT, KFT और लिपिड प्रोफाइल",
      sk5_i2_d: "लिवर, किडनी फ़ंक्शन, कोलेस्ट्रॉल पैनल, कैल्शियम और यूरिक एसिड जांच।",
      sk5_i3_t: "थायरॉइड (T3, T4, TSH) और इलेक्ट्रोलाइट्स",
      sk5_i3_d: "CLIA हार्मोन प्रोफाइल तथा सीरम इलेक्ट्रोलाइट्स (सोडियम, पोटैशियम)।",
      sk2_title: "क्लिनिकल पैथोलॉजी और सीरोलॉजी",
      sk2_i1_t: "यूरिन R&M और स्टूल जांच",
      sk2_i1_d: "UTI, किडनी संकेतों, शुगर और परजीवियों हेतु भौतिक, रासायनिक और सूक्ष्मदर्शी जांच।",
      sk2_i2_t: "बुखार एवं रैपिड सीरोलॉजी",
      sk2_i2_d: "विडाल टेस्ट और डेंगू NS1 / IgG / IgM एंटीजन-एंटीबॉडी परीक्षण।",
      sk2_i3_t: "वायरल मार्कर और रूटीन पैनल",
      sk2_i3_d: "HIV, HBsAg, HCV स्क्रीनिंग और दैनिक कंप्यूटरीकृत रूटीन पैथोलॉजी जांच।",
      sk3_title: "माइक्रोबायोलॉजी और कल्चर",
      sk3_i1_t: "कल्चर और मल्टी-सेक्टर प्लेटिंग",
      sk3_i1_d: "रूटीन सैंपल आइसोलेशन हेतु बेस-लेबलिंग के साथ 2- और 3-सेक्टर एगार प्लेट विभाजन।",
      sk3_i2_t: "स्पेसिमेन प्रोसेसिंग",
      sk3_i2_d: "संदूषण रोकने के लिए वैक्यूटेनर हैंडलिंग, सेंट्रीफ्यूगेशन और स्वच्छ तैयारी।",
      sk3_i3_t: "स्टेनिंग और माइक्रोस्कोपी",
      sk3_i3_d: "स्टेन्ड स्लाइड तैयार करना और सूक्ष्मदर्शी से कोशिकाओं व जीवाणुओं का निरीक्षण।",
      sk4_title: "फ्लेबोटोमी, गुणवत्ता और लैब अभ्यास",
      sk4_i1_t: "वयस्क और बाल (पेडियाट्रिक) सैंपल कलेक्शन",
      sk4_i1_d: "वयस्कों और छोटे बच्चों में कुशल ब्लड कलेक्शन, सही ट्यूब क्रम और रोगी सुविधा।",
      sk4_i2_t: "क्वालिटी कंट्रोल और रिपोर्ट डिस्पैच",
      sk4_i2_d: "दैनिक QC सत्यापन, कंप्यूटरीकृत LIMS एंट्री और समय पर रिपोर्ट वितरण।",
      sk4_i3_t: "बायोसेफ्टी और स्वच्छता",
      sk4_i3_d: "साफ कार्यस्थल, PPE का सही उपयोग और सुरक्षित लिक्विड वेस्ट निपटान।",
      inst_kicker: "उपकरण संचालन",
      inst_title: "वे एनालाइज़र जो मैं संचालित करता हूँ",
      inst1_t: "Snibe Maglumi 800",
      inst1_d: "थायरॉइड (T3/T4/TSH), हार्मोन, विटामिन और मार्करों के लिए ऑटोमेटेड CLIA इम्यूनोएसे एनालाइज़र।",
      inst2_t: "Agappe Mispa एनालाइज़र",
      inst2_d: "LFT, KFT, लिपिड, शुगर, कैल्शियम और यूरिक एसिड के लिए फुल ऑटोमेटेड बायोकेमिस्ट्री एनालाइज़र।",
      inst3_t: "सेल काउंटर",
      inst3_d: "CBC के लिए RBC, WBC और प्लेटलेट्स की गिनती करने वाला हीमेटोलॉजी एनालाइज़र।",
      inst4_t: "सेमी-ऑटोमेटिक एनालाइज़र",
      inst4_d: "मैनुअल सैंपल-रीएजेंट मिश्रण के बाद फोटोमेट्रिक रीडिंग और गणना।",
      inst5_t: "ABG एनालाइज़र",
      inst5_d: "धमनी रक्त में ऑक्सीजन, कार्बन डाइऑक्साइड और अम्ल-क्षार संतुलन (pH) की जांच।",
      exp_kicker: "कार्य अनुभव",
      exp_title: "सत्यापित पैथोलॉजी प्रयोगशाला अनुभव",
      exp2_date: "05 जुलाई 2026 – 21 दिसंबर 2026",
      exp2_dur: "~5.5 माह · नवीनतम",
      exp2_role: "मेडिकल लैबोरेटरी टेक्नोलॉजिस्ट",
      exp2_d1: "हीमेटोलॉजी, बायोकेमिस्ट्री, थायरॉइड, सीरोलॉजी और यूरिन माइक्रोस्कोपी की रूटीन जांच स्वतंत्र रूप से संपन्न की।",
      exp2_d2: "सत्यापित जांचें: CBC, ESR, ब्लड ग्रुपिंग, शुगर (F/PP/R), HbA1c, LFT, KFT, लिपिड प्रोफाइल, थायरॉइड (T3, T4, TSH), यूरिन R&M, विडाल, मलेरिया पैरासाइट, डेंगू NS1/IgG/IgM, HIV, HBsAg, HCV, इलेक्ट्रोलाइट्स (Na⁺/K⁺), कैल्शियम और यूरिक एसिड।",
      exp2_d3: "वयस्कों और छोटे बच्चों (पेडियाट्रिक फ्लेबोटोमी) में कुशल ब्लड सैंपल कलेक्शन हेतु सराहना।",
      exp2_d4: "सैंपल प्रोसेसिंग, क्वालिटी कंट्रोल सत्यापन और समय पर रिपोर्ट डिस्पैच का संचालन।",
      exp2_quote: "“अपने कार्यकाल के दौरान वे ईमानदार, मेहनती और जिम्मेदार कर्मचारी पाए गए।”",
      cert2_label: "आयुष पैथोलॉजी प्रमाण पत्र",
      cert2_caption: "डॉ. देवल बी. दुबे, MBBS, MD (पैथोलॉजी, KGMU) · पंजी. सं. UPMCI 86763 द्वारा हस्ताक्षरित",
      lb2_title: "आयुष पैथोलॉजी — अनुभव प्रमाण पत्र",
      lb2_sub: "05 जुलाई 2026 – 21 दिसंबर 2026 · डॉ. देवल बी. दुबे, MBBS, MD (Path, KGMU)",
      exp_date: "04 जनवरी 2024 – 11 जनवरी 2026",
      exp_dur: "2 वर्ष",
      exp_role: "लैब टेक्नीशियन — पैथोलॉजी विभाग",
      exp_d1: "दैनिक लैब प्रोटोकॉल के अनुसार रोगी के सैंपल एकत्र करना, लेबल लगाना और संभालना।",
      exp_d2: "पूरी तरह से कंप्यूटरीकृत और बुनियादी प्रयोगशाला जांच प्रक्रियाओं का सटीक संचालन।",
      exp_d3: "कार्यस्थल पर स्वच्छता, साफ-सफाई और सुरक्षा मानकों का नियमित पालन।",
      exp_d4: "दैनिक क्वालिटी कंट्रोल जांच, डॉक्यूमेंटेशन और रिपोर्ट तैयार करने में सहयोग।",
      exp_quote: "“हमने उन्हें एक मेहनती, ईमानदार और समर्पित कर्मचारी पाया।”",
      exp_cert_date: "प्रमाण पत्र जारी तिथि 11/01/2026",
      cert_label: "पल्स केयर प्रमाण पत्र",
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
      vid_title: "उपकरण, कल्चर कार्य और बेंच वर्कफ़्लो",
      vid_desc: "मेरे पैथोलॉजी कार्यस्थल के वास्तविक क्लिप और स्पष्ट रूप से लेबल की गई तस्वीरें — ताकि लैब टेक्नीशियन और पैथोलॉजिस्ट प्रक्रिया को तुरंत समझ सकें।",
      gal_heading: "बेंच कार्य और माइक्रोबायोलॉजी प्लेटें",
      gal_privacy: "गोपनीयता SOP के तहत रोगी पहचान छुपाई गई है",
      g1_tag: "माइक्रोस्कोपी और CLIA",
      g1_title: "माइक्रोस्कोप और Snibe Maglumi 800 बेंच",
      g1_sub: "स्मीयर व यूरिन/स्टूल जांच के लिए बाइनोकुलर माइक्रोस्कोप और पीछे Snibe Maglumi 800 (CLIA) एनालाइज़र।",
      g2_tag: "क्लिनिकल केमिस्ट्री",
      g2_title: "Agappe Mispa ऑटोमेटेड एनालाइज़र",
      g2_sub: "LFT, KFT, लिपिड और शुगर जांच हेतु ओपन रिएक्शन रोटर व LIMS रिपोर्टिंग कंप्यूटर।",
      g3_tag: "माइक्रोबायोलॉजी SOP",
      g3_title: "2-सेक्टर विभाजित कल्चर प्लेट (बेस व्यू)",
      g3_sub: "एक ही एगार प्लेट के दो हिस्से कर दो रूटीन सैंपल लगाना। ढक्कन बदलने या नमी से पहचान न खोने के लिए नीचे की सतह पर लेबलिंग।",
      g4_tag: "कल्चर विभाजन",
      g4_title: "3-सेक्टर विभाजित कल्चर प्लेट (बेस व्यू)",
      g4_sub: "इंक्यूबेशन से पहले स्वच्छ विभाजन द्वारा एक प्लेट पर तीन रूटीन सैंपल की स्ट्रीकिंग।",
      vid_subheading: "संक्षिप्त कार्यस्थल क्लिप",
      vid_count: "3 वर्टिकल क्लिप · चलाने के लिए टैप करें",
      vc1_tag: "माइक्रोस्कोपी और CLIA",
      vid1_title: "माइक्रोस्कोपी और Maglumi 800 बेंच",
      vid1_sub: "बाइनोकुलर माइक्रोस्कोप, Snibe Maglumi 800 एनालाइज़र और वैक्यूटेनर सैंपल रैक।",
      vc2_tag: "क्लिनिकल केमिस्ट्री",
      vid2_title: "ऑटोमेटेड एनालाइज़र वर्कस्टेशन",
      vid2_sub: "कंप्यूटरीकृत डॉक्यूमेंटेशन के साथ Agappe Mispa बायोकेमिस्ट्री एनालाइज़र।",
      vc3_tag: "कंसोल और QC",
      vid3_title: "एनालाइज़र सॉफ़्टवेयर और सैंपल समीक्षा",
      vid3_sub: "रैक में रखे सैंपल के साथ Maglumi 800 कंप्यूटर कंसोल पर डिजिटल जांच और रिपोर्टिंग।",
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
     5. Reusable Lightbox Modal (Certificates & Bench Photos)
     ------------------------------------------------------------------------ */
  const closeCertBtn = document.getElementById("close-cert-btn");
  const lightbox = document.getElementById("cert-lightbox");
  const lbImg = document.getElementById("lightbox-img");
  const lbTitle = document.getElementById("lightbox-title");
  const lbSub = document.getElementById("lightbox-sub");
  const backdrop = document.getElementById("lightbox-backdrop");
  let lastFocused = null;

  function openLightbox(trigger) {
    if (!lightbox || !trigger) return;
    lastFocused = trigger;
    const src = trigger.getAttribute("data-lb-src");
    const w = trigger.getAttribute("data-lb-w");
    const h = trigger.getAttribute("data-lb-h");
    const titleKey = trigger.getAttribute("data-lb-title-key");
    const subKey = trigger.getAttribute("data-lb-sub-key");
    const alt = trigger.getAttribute("data-lb-alt") || "Full preview";

    if (lbImg && src) {
      lbImg.src = src;
      lbImg.alt = alt;
      if (w) lbImg.setAttribute("width", w);
      if (h) lbImg.setAttribute("height", h);
    }
    if (lbTitle && titleKey && i18n[currentLang][titleKey]) {
      lbTitle.textContent = i18n[currentLang][titleKey];
    }
    if (lbSub && subKey && i18n[currentLang][subKey]) {
      lbSub.textContent = i18n[currentLang][subKey];
    }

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

  document.querySelectorAll(".js-lightbox-trigger").forEach((btn) => {
    btn.addEventListener("click", () => openLightbox(btn));
  });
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
