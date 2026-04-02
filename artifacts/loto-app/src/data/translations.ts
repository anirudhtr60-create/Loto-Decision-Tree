export type Language = "en" | "hi";

export const translations = {
  en: {
    appTitle: "LOTO Decision Tree",
    appSubtitle: "Lockout / Tagout Mode Selector",
    tabTree: "Decision Tree",
    tabReference: "Mode Reference",
    footer: "Based on Appendix A — LOTO Decision Tree",
    questionLabel: "Question",
    ofApprox: "of ~",
    complete: "% complete",
    yes: "YES",
    confirm: "Confirm",
    no: "NO",
    deny: "Deny",
    goBack: "Go back",
    startOver: "Start Over",
    result: "RESULT",
    requirements: "Requirements",
    examples: "Examples",
    decisionPath: "Decision Path",
    referenceTitle: "Mode Reference Guide",
    referenceSubtitle: "Tap any mode to expand details, requirements, and examples.",
    langToggle: "हिंदी",
    activityTitle: "What activity will you be performing?",
    activitySubtitle: "Describe your task before we guide you through the safety assessment.",
    activityPlaceholder: "e.g. Replacing conveyor belt, cleaning machine parts, electrical panel maintenance…",
    activityStart: "Start Assessment",
    activityLabel: "Activity",
    activityChangeLink: "Change activity",
  },
  hi: {
    appTitle: "LOTO निर्णय वृक्ष",
    appSubtitle: "लॉकआउट / टैगआउट मोड चयनकर्ता",
    tabTree: "निर्णय वृक्ष",
    tabReference: "मोड संदर्भ",
    footer: "परिशिष्ट A — LOTO निर्णय वृक्ष पर आधारित",
    questionLabel: "प्रश्न",
    ofApprox: "में से ~",
    complete: "% पूर्ण",
    yes: "हाँ",
    confirm: "पुष्टि करें",
    no: "नहीं",
    deny: "अस्वीकार",
    goBack: "वापस जाएं",
    startOver: "फिर से शुरू करें",
    result: "परिणाम",
    requirements: "आवश्यकताएं",
    examples: "उदाहरण",
    decisionPath: "निर्णय पथ",
    referenceTitle: "मोड संदर्भ मार्गदर्शिका",
    referenceSubtitle: "विवरण, आवश्यकताएं और उदाहरण देखने के लिए किसी मोड पर टैप करें।",
    langToggle: "English",
    activityTitle: "आप कौन सी गतिविधि करेंगे?",
    activitySubtitle: "सुरक्षा मूल्यांकन शुरू करने से पहले अपना कार्य बताएं।",
    activityPlaceholder: "उदा. कन्वेयर बेल्ट बदलना, मशीन के पुर्जे साफ करना, बिजली पैनल रखरखाव…",
    activityStart: "मूल्यांकन शुरू करें",
    activityLabel: "गतिविधि",
    activityChangeLink: "गतिविधि बदलें",
  },
};

export const decisionTreeTranslations = {
  en: {
    q1: {
      question:
        "Does the task require the equipment to be energized while working in or around equipment hazard zones?",
      subtext:
        "i.e. Does any part of the work require the machine to be powered/running while you are in the vicinity of hazard zones?",
    },
    q2_energized: {
      question:
        "Perform task risk assessment. Risk assessment should be performed by SME. Is residual risk acceptable?",
      subtext:
        "A Subject Matter Expert (SME) must evaluate whether the remaining risk after controls is acceptable.",
    },
    q2b_routine: {
      question: "Is it a routine task?",
      subtext:
        "Routine tasks are repetitive tasks with clearly documented steps in an SOP. Non-routine tasks are uncommon or first-time tasks.",
    },
    q3_disassembly: {
      question:
        "Does the task include DISASSEMBLY or TOUCHING the ENERGIZED PART?",
      subtext:
        "i.e. Disassembling & installation of driving parts/motion parts or parts containing hazardous energy (anything not clearly defined as minor servicing by the OEM)",
    },
    q4_full_body: {
      question:
        "Does the task require FULL BODY ACCESS (work inside INTERLOCKED GUARD)?",
      subtext:
        "Would your entire body need to enter the guarded zone to perform the task?",
    },
    q4b_risk_acceptable: {
      question: "Perform task risk assessment. Is residual risk acceptable?",
      subtext:
        "Evaluate whether the risk after applying controls (lock-out) is at an acceptable level.",
    },
    q5_work_through: {
      question: "Does the operator work THROUGH the INTERLOCKED GUARD?",
      subtext:
        "Would you reach through or work through the interlocked guard opening without fully entering the guarded zone?",
    },
    q5b_risk_acceptable: {
      question: "Perform task risk assessment. Is residual risk acceptable?",
      subtext:
        "Evaluate whether the risk of working through the guard is at an acceptable level.",
    },
  },
  hi: {
    q1: {
      question:
        "क्या इस कार्य के लिए उपकरण को उपकरण खतरा क्षेत्रों में या उसके आसपास काम करते समय ऊर्जावान (चालू) रहना आवश्यक है?",
      subtext:
        "अर्थात् क्या कार्य के किसी भाग के लिए मशीन को चालू/चलता हुआ रखना आवश्यक है जब आप खतरा क्षेत्रों के पास हों?",
    },
    q2_energized: {
      question:
        "कार्य जोखिम मूल्यांकन करें। जोखिम मूल्यांकन विषय विशेषज्ञ (SME) द्वारा किया जाना चाहिए। क्या अवशिष्ट जोखिम स्वीकार्य है?",
      subtext:
        "एक विषय विशेषज्ञ (SME) को यह मूल्यांकन करना होगा कि नियंत्रण के बाद शेष जोखिम स्वीकार्य है या नहीं।",
    },
    q2b_routine: {
      question: "क्या यह एक नियमित (रूटीन) कार्य है?",
      subtext:
        "नियमित कार्य वे दोहराव वाले कार्य हैं जिनके चरण SOP में स्पष्ट रूप से दर्ज हैं। गैर-नियमित कार्य असामान्य या पहली बार के कार्य होते हैं।",
    },
    q3_disassembly: {
      question:
        "क्या कार्य में ऊर्जावान भाग को खोलना (DISASSEMBLY) या छूना (TOUCHING) शामिल है?",
      subtext:
        "अर्थात् ड्राइविंग पार्ट्स/मोशन पार्ट्स या हानिकारक ऊर्जा युक्त पुर्जों को अलग करना और स्थापित करना (OEM द्वारा छोटी सर्विसिंग के रूप में स्पष्ट रूप से परिभाषित नहीं किया गया कुछ भी)",
    },
    q4_full_body: {
      question:
        "क्या कार्य के लिए पूरे शरीर का प्रवेश आवश्यक है (INTERLOCKED GUARD के अंदर काम करना)?",
      subtext:
        "क्या कार्य करने के लिए आपके पूरे शरीर को सुरक्षित क्षेत्र (guard zone) में प्रवेश करना होगा?",
    },
    q4b_risk_acceptable: {
      question:
        "कार्य जोखिम मूल्यांकन करें। क्या अवशिष्ट जोखिम स्वीकार्य है?",
      subtext:
        "नियंत्रण (लॉक-आउट) लागू करने के बाद जोखिम स्वीकार्य स्तर पर है या नहीं, इसका मूल्यांकन करें।",
    },
    q5_work_through: {
      question:
        "क्या ऑपरेटर INTERLOCKED GUARD के माध्यम से काम करता है?",
      subtext:
        "क्या आप पूरी तरह से सुरक्षित क्षेत्र में प्रवेश किए बिना interlocked guard के उद्घाटन के माध्यम से काम करते हैं?",
    },
    q5b_risk_acceptable: {
      question:
        "कार्य जोखिम मूल्यांकन करें। क्या अवशिष्ट जोखिम स्वीकार्य है?",
      subtext:
        "guard के माध्यम से काम करने के जोखिम का मूल्यांकन करें कि यह स्वीकार्य स्तर पर है या नहीं।",
    },
  },
};

export const resultInfoTranslations: Record<Language, Record<string, string>> = {
  en: {
    result_mode4_ptw:
      "The task cannot be performed without a formal Permit to Work. A Subject Matter Expert must perform the risk assessment and residual risk must be accepted through the PTW process.",
    result_mode3_routine_sop:
      "Manage the task with a SPECIFIC SOP. The operator must be trained on this SOP. Any changes to the SOP must be re-validated by SME again on risk assessment. This is for routine tasks requiring jog mode with steps clearly written in the SOP (practice as stated in user manual of OEM).",
    result_mode3_full_loto:
      "STOP THE MACHINE and apply FULL LOTO to perform the task. If there is no confirmation of category 3 or 4, Full LOTO must be applied.",
    result_mode2_lock:
      "STOP THE MACHINE and apply LOCK to PREVENT RESTART. Reliable & Exclusive Control required: Interlocking guard (ISO PLd or PLe, ANSI Category 3 or 4) AND Tag & padlock on mechanical door control OR Fortress/Trap Key System. Individual control for everyone entering the danger zone.",
    result_mode1_through_guard:
      "STOP THE MACHINE and work THROUGH the INTERLOCKED GUARD. Reliable Control required: Interlocking guard (ISO Performance Level PL) with PLd or PLe, ANSI Category 3 or 4.",
    result_mode0_normal:
      "Machine in operation using Panel (HMI). Ensure ZERO ACCESS — machine safeguarding must be in place and in a good condition. Tasks in normal operation without bypassing any safety devices and disassembly.",
  },
  hi: {
    result_mode4_ptw:
      "यह कार्य औपचारिक कार्य अनुमति (Permit to Work) के बिना नहीं किया जा सकता। एक विषय विशेषज्ञ (SME) को जोखिम मूल्यांकन करना होगा और PTW प्रक्रिया के माध्यम से अवशिष्ट जोखिम को स्वीकृति मिलनी चाहिए।",
    result_mode3_routine_sop:
      "कार्य को एक विशिष्ट SOP के साथ प्रबंधित करें। ऑपरेटर को इस SOP पर प्रशिक्षित होना चाहिए। SOP में किसी भी बदलाव को SME द्वारा जोखिम मूल्यांकन पर फिर से मान्य किया जाना चाहिए। यह उन नियमित कार्यों के लिए है जिनके लिए SOP में स्पष्ट रूप से लिखे चरणों के साथ jog mode की आवश्यकता है।",
    result_mode3_full_loto:
      "मशीन बंद करें (STOP THE MACHINE) और कार्य करने के लिए पूर्ण LOTO लागू करें। यदि Category 3 या 4 की पुष्टि नहीं है, तो Full LOTO लागू किया जाना चाहिए।",
    result_mode2_lock:
      "मशीन बंद करें और पुनः चालू होने से रोकने के लिए LOCK लगाएं। आवश्यक विश्वसनीय और विशेष नियंत्रण: Interlocking guard (ISO PLd या PLe, ANSI Category 3 या 4) और मैकेनिकल दरवाजे नियंत्रण पर टैग और ताला अथवा Fortress/Trap Key System। खतरा क्षेत्र में प्रवेश करने वाले प्रत्येक व्यक्ति के लिए व्यक्तिगत नियंत्रण।",
    result_mode1_through_guard:
      "मशीन बंद करें और INTERLOCKED GUARD के माध्यम से काम करें। आवश्यक विश्वसनीय नियंत्रण: ISO Performance Level PLd या PLe, ANSI Category 3 या 4 वाला Interlocking guard।",
    result_mode0_normal:
      "पैनल (HMI) का उपयोग करके मशीन संचालन में है। शून्य पहुंच (ZERO ACCESS) सुनिश्चित करें — मशीन की सुरक्षा व्यवस्था जगह पर और अच्छी स्थिति में होनी चाहिए। किसी भी सुरक्षा उपकरण को बायपास किए बिना और मशीन को अलग किए बिना सामान्य संचालन में कार्य।",
  },
};

export const modeTranslations = {
  en: {
    mode0: {
      label: "Mode 0",
      shortDescription: "Normal Operation",
      description:
        "Machine in normal operation using Panel / HMI. Zero access is required — all machine safeguarding must be in place and in good condition.",
      requirements: [
        "Machine safeguarding must be in place and in good condition",
        "Ensure ZERO ACCESS to hazard zones",
        "All safety devices must be functional",
        "Operator works from HMI / Control Panel only",
      ],
      examples: [
        "Routine, repetitive, and integral operations (as mentioned in user manual)",
        "Cleaning, inspection, or lubrication (bottle jam clearing, alignment, measurement)",
        "Normal production tasks without bypassing any safety devices or disassembly",
      ],
      warningNote: undefined,
    },
    mode1: {
      label: "Mode 1",
      shortDescription: "Work Through Interlocked Guard",
      description:
        "Stop the machine and work THROUGH the interlocked guard. Requires task risk assessment with acceptable residual risk.",
      requirements: [
        "Perform task risk assessment — residual risk must be acceptable",
        "Stop the machine before working",
        "Work only through the interlocked guard",
        "Reliable control to prevent restart: Interlocking guard (ISO Performance Level PL) with PLd or PLe, ANSI Category 3 or 4",
        "Individual control for everyone who enters the danger zone",
      ],
      examples: [
        "Operator works through the interlocked guard without fully entering the hazard zone",
        "Tasks that can be accomplished while keeping the guard door closed or partially open via interlocked access",
      ],
      warningNote: undefined,
    },
    mode2: {
      label: "Mode 2",
      shortDescription: "Lock to Prevent Restart",
      description:
        "Stop the machine and apply LOCK to PREVENT RESTART. Requires task risk assessment with acceptable residual risk.",
      requirements: [
        "Perform task risk assessment — residual risk must be acceptable",
        "Stop the machine before entry",
        "Apply a LOCK to prevent restart",
        "Reliable & Exclusive* Control to prevent restart:",
        "Interlocking guard (ISO PLd or PLe, ANSI Category 3 or 4)",
        "AND Tag & padlock on mechanical door control OR Fortress/Trap Key System",
        "*Individual control for everyone entering the danger zone",
      ],
      examples: [
        "Full body access through an interlocked guard with lock applied",
        "Tasks requiring entry into the machine guarded zone with full restart prevention",
      ],
      warningNote:
        "Note: Individual control required — every person entering the danger zone must apply their own lock.",
    },
    mode3: {
      label: "Mode 3",
      shortDescription: "Full LOTO",
      description:
        "Stop the machine and apply FULL LOTO to perform the task. Required when the task involves disassembly or touching energized parts.",
      requirements: [
        "STOP THE MACHINE completely",
        "Apply FULL LOTO (Lockout/Tagout) procedures",
        "De-energize all energy sources",
        "Verify zero energy state before beginning work",
        "If there is no confirmation of category 3 or 4, Full LOTO must be applied",
      ],
      examples: [
        "Tasks involving disassembly of machine components",
        "Touching or working on energized parts directly",
        "Installation of driving parts, motion parts, or parts containing hazardous energy",
        "Anything not clearly defined as minor servicing by the OEM",
      ],
      warningNote:
        "If there is no confirmation of Mode 3 or 4 classification, Full LOTO must be applied as default.",
    },
    mode3_routine: {
      label: "Mode 3 (Routine SOP)",
      shortDescription: "Full LOTO with Specific SOP",
      description:
        "Manage the task with a SPECIFIC SOP — operator must be trained on this SOP. Any changes to the SOP must be re-validated by SME again on risk assessment.",
      requirements: [
        "STOP THE MACHINE completely",
        "Apply FULL LOTO (Lockout/Tagout) procedures",
        "Use the specific documented SOP for this task",
        "Operator MUST be trained and certified on this SOP",
        "Routine tasks that require a jog mode — steps must be clearly written in SOP",
        "Any changes to SOP must be re-validated by SME on risk assessment",
      ],
      examples: [
        "Routine tasks which require a jog mode with steps clearly written in SOP",
        "Tasks as stated in user manual of OEM",
        "Recurring maintenance tasks with an established and reviewed SOP",
      ],
      warningNote:
        "*Any changes to SOP must be re-validated by SME again on risk assessment*",
    },
    mode4: {
      label: "Mode 4",
      shortDescription: "Permit to Work",
      description:
        "Manage the task with a PERMIT TO WORK. Required when equipment must remain energized and residual risk is not acceptable for a routine SOP task, or when working inside a safety guard to observe, diagnose, or troubleshoot.",
      requirements: [
        "Perform task risk assessment (SME must conduct this)",
        "Risk assessment must be documented and signed off",
        "PERMIT TO WORK must be issued and active",
        "Task is non-routine or residual risk could not be reduced to acceptable level",
        "In few cases: working inside safety guard to observe, diagnose, troubleshoot, or find abnormal condition or cause",
      ],
      examples: [
        "Non-routine tasks requiring equipment to be energized while working in or around hazard zones",
        "Tasks where residual risk is not acceptable after risk assessment",
        "Troubleshooting or diagnosis that cannot be done with the machine de-energized",
        "Working inside safety guard to find abnormal conditions",
      ],
      warningNote:
        "MODE 4 Permit to Work required. SME must perform and validate the risk assessment.",
    },
  },
  hi: {
    mode0: {
      label: "मोड 0",
      shortDescription: "सामान्य संचालन",
      description:
        "पैनल / HMI का उपयोग करके मशीन का सामान्य संचालन। शून्य पहुंच आवश्यक है — सभी मशीन सुरक्षा उपकरण जगह पर और अच्छी स्थिति में होने चाहिए।",
      requirements: [
        "मशीन की सुरक्षा व्यवस्था जगह पर और अच्छी स्थिति में होनी चाहिए",
        "खतरा क्षेत्रों में शून्य पहुंच (ZERO ACCESS) सुनिश्चित करें",
        "सभी सुरक्षा उपकरण कार्यशील होने चाहिए",
        "ऑपरेटर केवल HMI / कंट्रोल पैनल से काम करता है",
      ],
      examples: [
        "नियमित, दोहराव वाले और अभिन्न संचालन (उपयोगकर्ता पुस्तिका में उल्लिखित अनुसार)",
        "सफाई, निरीक्षण, या चिकनाई (बोतल जाम साफ करना, संरेखण, माप)",
        "किसी भी सुरक्षा उपकरण को बायपास किए बिना या अलग किए बिना सामान्य उत्पादन कार्य",
      ],
      warningNote: undefined,
    },
    mode1: {
      label: "मोड 1",
      shortDescription: "इंटरलॉक्ड गार्ड के माध्यम से काम करें",
      description:
        "मशीन बंद करें और INTERLOCKED GUARD के माध्यम से काम करें। स्वीकार्य अवशिष्ट जोखिम के साथ कार्य जोखिम मूल्यांकन आवश्यक है।",
      requirements: [
        "कार्य जोखिम मूल्यांकन करें — अवशिष्ट जोखिम स्वीकार्य होना चाहिए",
        "काम करने से पहले मशीन बंद करें",
        "केवल interlocked guard के माध्यम से काम करें",
        "पुनः चालू होने से रोकने के लिए विश्वसनीय नियंत्रण: ISO Performance Level PLd या PLe, ANSI Category 3 या 4",
        "खतरा क्षेत्र में प्रवेश करने वाले प्रत्येक व्यक्ति के लिए व्यक्तिगत नियंत्रण",
      ],
      examples: [
        "ऑपरेटर खतरा क्षेत्र में पूरी तरह प्रवेश किए बिना interlocked guard के माध्यम से काम करता है",
        "ऐसे कार्य जो इंटरलॉक्ड एक्सेस के माध्यम से गार्ड दरवाजा बंद या आंशिक रूप से खुला रखते हुए पूरे किए जा सकते हैं",
      ],
      warningNote: undefined,
    },
    mode2: {
      label: "मोड 2",
      shortDescription: "पुनः चालू होने से रोकने के लिए लॉक करें",
      description:
        "मशीन बंद करें और पुनः चालू होने से रोकने के लिए LOCK लगाएं। स्वीकार्य अवशिष्ट जोखिम के साथ कार्य जोखिम मूल्यांकन आवश्यक है।",
      requirements: [
        "कार्य जोखिम मूल्यांकन करें — अवशिष्ट जोखिम स्वीकार्य होना चाहिए",
        "प्रवेश करने से पहले मशीन बंद करें",
        "पुनः चालू होने से रोकने के लिए LOCK लगाएं",
        "पुनः चालू होने से रोकने के लिए विश्वसनीय और विशेष नियंत्रण:",
        "ISO PLd या PLe, ANSI Category 3 या 4 वाला Interlocking guard",
        "और मैकेनिकल दरवाजे नियंत्रण पर टैग और ताला लगाएं अथवा Fortress/Trap Key System",
        "*खतरा क्षेत्र में प्रवेश करने वाले प्रत्येक व्यक्ति के लिए व्यक्तिगत नियंत्रण",
      ],
      examples: [
        "लॉक लगाए गए interlocked guard के माध्यम से पूरे शरीर का प्रवेश",
        "मशीन के सुरक्षित क्षेत्र में पूर्ण पुनः चालू रोकथाम के साथ प्रवेश आवश्यक कार्य",
      ],
      warningNote:
        "नोट: व्यक्तिगत नियंत्रण आवश्यक है — खतरा क्षेत्र में प्रवेश करने वाले प्रत्येक व्यक्ति को अपना लॉक लगाना होगा।",
    },
    mode3: {
      label: "मोड 3",
      shortDescription: "पूर्ण LOTO",
      description:
        "मशीन बंद करें और कार्य करने के लिए पूर्ण LOTO लगाएं। आवश्यक है जब कार्य में मशीन को अलग करना या ऊर्जावान पुर्जों को छूना शामिल हो।",
      requirements: [
        "मशीन को पूरी तरह बंद करें (STOP THE MACHINE)",
        "पूर्ण LOTO (लॉकआउट/टैगआउट) प्रक्रियाएं लागू करें",
        "सभी ऊर्जा स्रोतों को निष्क्रिय करें",
        "काम शुरू करने से पहले शून्य ऊर्जा स्थिति सत्यापित करें",
        "यदि Category 3 या 4 की पुष्टि नहीं है, तो Full LOTO लागू किया जाना चाहिए",
      ],
      examples: [
        "मशीन के पुर्जों को अलग करने वाले कार्य",
        "ऊर्जावान पुर्जों को सीधे छूना या उन पर काम करना",
        "ड्राइविंग पार्ट्स, मोशन पार्ट्स या हानिकारक ऊर्जा युक्त पुर्जों की स्थापना",
        "OEM द्वारा छोटी सर्विसिंग के रूप में स्पष्ट रूप से परिभाषित नहीं किया गया कुछ भी",
      ],
      warningNote:
        "यदि मोड 3 या 4 वर्गीकरण की पुष्टि नहीं है, तो डिफ़ॉल्ट रूप से Full LOTO लागू किया जाना चाहिए।",
    },
    mode3_routine: {
      label: "मोड 3 (नियमित SOP)",
      shortDescription: "विशिष्ट SOP के साथ पूर्ण LOTO",
      description:
        "कार्य को एक विशिष्ट SOP के साथ प्रबंधित करें — ऑपरेटर को इस SOP पर प्रशिक्षित होना चाहिए। SOP में किसी भी बदलाव को SME द्वारा जोखिम मूल्यांकन पर फिर से मान्य किया जाना चाहिए।",
      requirements: [
        "मशीन को पूरी तरह बंद करें (STOP THE MACHINE)",
        "पूर्ण LOTO (लॉकआउट/टैगआउट) प्रक्रियाएं लागू करें",
        "इस कार्य के लिए विशिष्ट दस्तावेज़ीकृत SOP का उपयोग करें",
        "ऑपरेटर को इस SOP पर प्रशिक्षित और प्रमाणित होना चाहिए",
        "ऐसे नियमित कार्य जिनके लिए jog mode की आवश्यकता है — चरण SOP में स्पष्ट रूप से लिखे होने चाहिए",
        "SOP में किसी भी बदलाव को जोखिम मूल्यांकन पर SME द्वारा फिर से मान्य किया जाना चाहिए",
      ],
      examples: [
        "ऐसे नियमित कार्य जिनके लिए SOP में स्पष्ट रूप से लिखे चरणों के साथ jog mode की आवश्यकता है",
        "OEM की उपयोगकर्ता पुस्तिका में बताए गए कार्य",
        "स्थापित और समीक्षित SOP के साथ आवर्ती रखरखाव कार्य",
      ],
      warningNote:
        "*SOP में किसी भी बदलाव को जोखिम मूल्यांकन पर SME द्वारा फिर से मान्य किया जाना चाहिए*",
    },
    mode4: {
      label: "मोड 4",
      shortDescription: "कार्य अनुमति (Permit to Work)",
      description:
        "कार्य को PERMIT TO WORK के साथ प्रबंधित करें। आवश्यक है जब उपकरण को ऊर्जावान रहना हो और नियमित SOP कार्य के लिए अवशिष्ट जोखिम स्वीकार्य न हो, या सुरक्षा गार्ड के अंदर निरीक्षण, निदान या समस्या निवारण के लिए काम करते समय।",
      requirements: [
        "कार्य जोखिम मूल्यांकन करें (SME को यह करना होगा)",
        "जोखिम मूल्यांकन दस्तावेज़ीकृत और हस्ताक्षरित होना चाहिए",
        "PERMIT TO WORK जारी और सक्रिय होना चाहिए",
        "कार्य गैर-नियमित है या अवशिष्ट जोखिम को स्वीकार्य स्तर तक कम नहीं किया जा सका",
        "कुछ मामलों में: असामान्य स्थिति या कारण देखने, निदान करने, समस्या निवारण के लिए सुरक्षा गार्ड के अंदर काम करना",
      ],
      examples: [
        "गैर-नियमित कार्य जिनके लिए खतरा क्षेत्रों में या उसके आसपास काम करते समय उपकरण ऊर्जावान रहना आवश्यक है",
        "ऐसे कार्य जहां जोखिम मूल्यांकन के बाद अवशिष्ट जोखिम स्वीकार्य नहीं है",
        "समस्या निवारण या निदान जो मशीन को निष्क्रिय करके नहीं किया जा सकता",
        "असामान्य स्थितियों का पता लगाने के लिए सुरक्षा गार्ड के अंदर काम करना",
      ],
      warningNote:
        "मोड 4 कार्य अनुमति आवश्यक है। SME को जोखिम मूल्यांकन करना और मान्य करना होगा।",
    },
  },
};
