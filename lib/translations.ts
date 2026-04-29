export type Language = "en" | "fr" | "ar";

export const translations = {
  en: {
    languageName: "English",
    nav: {
      problem: "Problem",
      how: "How it Works",
      demo: "Demo",
      faq: "FAQ",
    },
    cta: {
      book: "Book a Free Demo",
      test: "Test the AI Agent",
      tryAgain: "Try again",
    },
    hero: {
      badge: "AI follow-up for dental clinics",
      floating: "Faster follow-up",
      headline: "Stop Losing Dental Leads Because You Reply Too Late",
      subheadline:
        "LeadAgent replies to new patient inquiries instantly, qualifies them, follows up automatically, and helps your dental clinic book more appointments.",
      microcopy:
        "Built for dental clinics, orthodontists, cosmetic dentists, and implant clinics.",
      preview: {
        eyebrow: "Live lead preview",
        lead: "New lead",
        message: "I want to know the price for teeth whitening",
        score: "AI score",
        hot: "Hot",
        service: "Service",
        serviceValue: "Teeth whitening",
        action: "Next action",
        actionValue: "Send reply + book appointment",
      },
    },
    problem: {
      title:
        "Most dental clinics do not lose leads because of bad marketing. They lose them because follow-up is slow.",
      items: [
        "New patient inquiries wait hours for a reply",
        "Staff forget to follow up",
        "High-intent leads get mixed with casual questions",
        "Owners do not know which leads need attention",
        "Faster clinics win the patient first",
      ],
    },
    solution: {
      title: "Meet your AI lead follow-up agent",
      text: "When a new inquiry comes in, LeadAgent reads the message, understands the treatment requested, scores the lead as hot, warm, or cold, writes a natural reply, notifies your clinic, and follows up if the patient does not respond.",
      rows: [
        ["Score", "Hot, warm, or cold lead priority"],
        ["Reply", "Short, natural patient response"],
        ["Notify", "Clinic alert with the next action"],
      ],
    },
    visuals: {
      kicker: "Premium operating layer",
      title: "Designed to feel calm, clinical, and reliable",
      text: "LeadAgent gives every inquiry a clean path: capture, qualify, reply, notify, and follow up. The clinic sees the priority without digging through inboxes.",
      items: [
        {
          title: "Lead command center",
          text: "See hot leads, treatments requested, reply status, and next actions in one focused view.",
          image: "/images/leadagent-dashboard.svg",
          alt: "LeadAgent lead command center dashboard preview",
        },
        {
          title: "Follow-up workflow",
          text: "A structured sequence keeps patient conversations moving without manual chasing.",
          image: "/images/leadagent-workflow.svg",
          alt: "LeadAgent automated follow-up workflow graphic",
        },
        {
          title: "Clinic growth signal",
          text: "Owners can spot missed opportunities, urgent leads, and booking intent faster.",
          image: "/images/leadagent-intelligence.svg",
          alt: "LeadAgent clinic growth and lead intelligence visual",
        },
      ],
    },
    luxury: {
      kicker: "Conversion system",
      title: "A premium follow-up experience patients can feel",
      text: "Every interaction is designed to feel instant, composed, and trustworthy. The clinic gets clarity; the patient gets a fast next step.",
      inputPlaceholder: "Hi, I need implants and want to know the next available appointment.",
      send: "Analyze lead",
      rail: ["Captured", "Qualified", "Replied", "Booked"],
      metrics: [
        ["Hot lead", "92%"],
        ["Reply ready", "8s"],
        ["Follow-up", "Auto"],
      ],
      note: "Designed for speed, not noise.",
    },
    how: {
      title: "How LeadAgent turns inquiries into booked appointments",
      steps: [
        {
          title: "Capture the inquiry",
          text: "Connect your website form, landing page, ads, or contact form.",
        },
        {
          title: "Qualify with AI",
          text: "The agent understands what the patient wants and scores the lead.",
        },
        {
          title: "Reply instantly",
          text: "The patient receives a short, natural reply with the next step.",
        },
        {
          title: "Follow up automatically",
          text: "If they do not respond, LeadAgent follows up again later.",
        },
      ],
    },
    demo: {
      title: "Test the AI Agent With a Dental Lead",
      kicker: "Live AI demo",
      description:
        "Use the sample lead below or enter your own. The result comes back through the same secure API route your site would use in production.",
      running: "Running AI demo...",
      run: "Run AI demo",
      resultTitle: "AI Suggested Reply",
      leadScore: "Lead Score",
      nextAction: "Next Action",
      status: "Status",
      demoMode: "Demo mode",
      successCta: "Like the result?",
      notReturned: "Not returned",
      complete: "Complete",
      noReply: "No suggested reply was returned.",
      error:
        "The AI demo could not complete right now. Please check the form and try again.",
      fields: {
        clinicName: "Clinic name",
        ownerEmail: "Clinic email / owner email",
        location: "Clinic location",
        services: "Services offered",
        bookingLink: "Booking link",
        leadName: "Lead name",
        leadEmail: "Lead email",
        leadPhone: "Lead phone",
        leadMessage: "Lead message",
      },
    },
    contact: {
      title: "Want this installed for your clinic?",
      kicker: "Book a free demo",
      description:
        "Tell us where your leads come from and we will show how LeadAgent can fit into your clinic workflow.",
      submit: "Book a Free Demo",
      sending: "Sending request...",
      success:
        "Thanks — your demo request was received. We’ll contact you soon.",
      error:
        "We could not send your demo request right now. Please try again.",
      fields: {
        name: "Name",
        clinicName: "Clinic name",
        email: "Work email",
        phone: "Phone",
        location: "Clinic location",
        source: "Current lead source",
        message: "Message",
      },
      sources: [
        "Website",
        "Facebook ads",
        "Instagram",
        "WhatsApp",
        "Google Ads",
        "Other",
      ],
    },
    benefits: {
      title: "What LeadAgent helps your clinic do",
      items: [
        "Reply to inquiries faster",
        "Recover missed leads",
        "Book more consultations",
        "Prioritize hot leads",
        "Keep every lead organized",
        "Reduce manual follow-up work",
      ],
    },
    niches: {
      title: "Built for appointment-based dental clinics",
      items: [
        "General dental clinics",
        "Cosmetic dentists",
        "Implant clinics",
        "Orthodontists",
        "Teeth whitening clinics",
        "Multi-location clinics",
      ],
    },
    faq: {
      title: "FAQ",
      items: [
        {
          q: "Does this replace my receptionist?",
          a: "No. It helps your team reply faster, organize leads, and follow up consistently.",
        },
        {
          q: "Can it work with my website?",
          a: "Yes. It can connect to your website form, landing page, ads, email, or CRM.",
        },
        {
          q: "Can it send WhatsApp or SMS?",
          a: "The first version uses email. WhatsApp and SMS can be added later.",
        },
        {
          q: "Will the AI invent prices?",
          a: "No. The agent is instructed not to invent prices or availability. It can ask the patient to book or request more details.",
        },
        {
          q: "Can I test it before paying?",
          a: "Yes. Use the demo form or book a free demo.",
        },
      ],
    },
    final: {
      title: "Ready to recover more dental leads?",
      text: "Book a free demo and see how LeadAgent would respond to your patient inquiries.",
    },
  },
  fr: {
    languageName: "Français",
    nav: {
      problem: "Problème",
      how: "Fonctionnement",
      demo: "Démo",
      faq: "FAQ",
    },
    cta: {
      book: "Réserver une démo gratuite",
      test: "Tester l’agent IA",
      tryAgain: "Réessayer",
    },
    hero: {
      badge: "Suivi IA pour cabinets dentaires",
      floating: "Suivi plus rapide",
      headline: "Arrêtez de perdre des leads dentaires parce que vous répondez trop tard",
      subheadline:
        "LeadAgent répond instantanément aux demandes de nouveaux patients, les qualifie, relance automatiquement et aide votre cabinet dentaire à réserver plus de rendez-vous.",
      microcopy:
        "Conçu pour les cabinets dentaires, orthodontistes, dentistes esthétiques et cliniques d’implants.",
      preview: {
        eyebrow: "Aperçu d’un lead",
        lead: "Nouveau lead",
        message: "I want to know the price for teeth whitening",
        score: "Score IA",
        hot: "Chaud",
        service: "Service",
        serviceValue: "Blanchiment dentaire",
        action: "Prochaine action",
        actionValue: "Envoyer une réponse + proposer un rendez-vous",
      },
    },
    problem: {
      title:
        "La plupart des cabinets dentaires ne perdent pas des leads à cause du marketing. Ils les perdent parce que le suivi est trop lent.",
      items: [
        "Les demandes de nouveaux patients attendent des heures avant une réponse",
        "L’équipe oublie de relancer",
        "Les leads à forte intention se mélangent aux simples questions",
        "Le propriétaire ne sait pas quels leads méritent une attention urgente",
        "Les cabinets les plus rapides gagnent le patient en premier",
      ],
    },
    solution: {
      title: "Votre agent IA de suivi des leads",
      text: "Lorsqu’une nouvelle demande arrive, LeadAgent lit le message, comprend le traitement demandé, classe le lead comme chaud, tiède ou froid, rédige une réponse naturelle, prévient le cabinet et relance si le patient ne répond pas.",
      rows: [
        ["Score", "Priorité du lead : chaud, tiède ou froid"],
        ["Réponse", "Réponse patient courte et naturelle"],
        ["Notification", "Alerte au cabinet avec la prochaine action"],
      ],
    },
    visuals: {
      kicker: "Système premium de suivi",
      title: "Une expérience calme, clinique et fiable",
      text: "LeadAgent donne à chaque demande un parcours clair : capturer, qualifier, répondre, notifier et relancer. Le cabinet voit la priorité sans fouiller dans plusieurs boîtes de réception.",
      items: [
        {
          title: "Centre de contrôle des leads",
          text: "Visualisez les leads chauds, traitements demandés, statuts de réponse et prochaines actions.",
          image: "/images/leadagent-dashboard.svg",
          alt: "Aperçu du tableau de bord LeadAgent pour le suivi des leads",
        },
        {
          title: "Workflow de relance",
          text: "Une séquence structurée maintient les conversations patients en mouvement.",
          image: "/images/leadagent-workflow.svg",
          alt: "Graphique du workflow automatisé de LeadAgent",
        },
        {
          title: "Signal de croissance",
          text: "Les propriétaires repèrent plus vite les opportunités manquées et les leads urgents.",
          image: "/images/leadagent-intelligence.svg",
          alt: "Visuel LeadAgent de croissance et d’intelligence des leads",
        },
      ],
    },
    luxury: {
      kicker: "Système de conversion",
      title: "Une expérience de suivi premium que les patients ressentent",
      text: "Chaque interaction est conçue pour être instantanée, posée et fiable. Le cabinet gagne en clarté ; le patient reçoit rapidement la prochaine étape.",
      inputPlaceholder: "Bonjour, j’ai besoin d’implants et je veux connaître le prochain rendez-vous disponible.",
      send: "Analyser le lead",
      rail: ["Capturé", "Qualifié", "Répondu", "Réservé"],
      metrics: [
        ["Lead chaud", "92%"],
        ["Réponse prête", "8s"],
        ["Relance", "Auto"],
      ],
      note: "Conçu pour la vitesse, pas pour le bruit.",
    },
    how: {
      title: "Comment LeadAgent transforme les demandes en rendez-vous",
      steps: [
        {
          title: "Capturer la demande",
          text: "Connectez votre formulaire de site, landing page, publicités ou formulaire de contact.",
        },
        {
          title: "Qualifier avec l’IA",
          text: "L’agent comprend ce que le patient veut et attribue un score au lead.",
        },
        {
          title: "Répondre instantanément",
          text: "Le patient reçoit une réponse courte et naturelle avec la prochaine étape.",
        },
        {
          title: "Relancer automatiquement",
          text: "S’il ne répond pas, LeadAgent relance plus tard.",
        },
      ],
    },
    demo: {
      title: "Testez l’agent IA avec un lead dentaire",
      kicker: "Démo IA en direct",
      description:
        "Utilisez l’exemple ci-dessous ou saisissez votre propre lead. Le résultat revient par la même route API sécurisée que votre site utiliserait en production.",
      running: "Démo IA en cours...",
      run: "Lancer la démo IA",
      resultTitle: "Réponse suggérée par l’IA",
      leadScore: "Score du lead",
      nextAction: "Prochaine action",
      status: "Statut",
      demoMode: "Mode démo",
      successCta: "Vous aimez le résultat ?",
      notReturned: "Non retourné",
      complete: "Terminé",
      noReply: "Aucune réponse suggérée n’a été retournée.",
      error:
        "La démo IA n’a pas pu aboutir pour le moment. Vérifiez le formulaire et réessayez.",
      fields: {
        clinicName: "Nom du cabinet",
        ownerEmail: "Email du cabinet / propriétaire",
        location: "Localisation du cabinet",
        services: "Services proposés",
        bookingLink: "Lien de réservation",
        leadName: "Nom du lead",
        leadEmail: "Email du lead",
        leadPhone: "Téléphone du lead",
        leadMessage: "Message du lead",
      },
    },
    contact: {
      title: "Vous voulez installer ce système dans votre cabinet ?",
      kicker: "Réserver une démo gratuite",
      description:
        "Dites-nous d’où viennent vos leads et nous vous montrerons comment LeadAgent peut s’intégrer à votre workflow.",
      submit: "Réserver une démo gratuite",
      sending: "Envoi de la demande...",
      success:
        "Merci — votre demande de démo a bien été reçue. Nous vous contacterons bientôt.",
      error:
        "Nous n’avons pas pu envoyer votre demande pour le moment. Veuillez réessayer.",
      fields: {
        name: "Nom",
        clinicName: "Nom du cabinet",
        email: "Email professionnel",
        phone: "Téléphone",
        location: "Localisation du cabinet",
        source: "Source actuelle des leads",
        message: "Message",
      },
      sources: [
        "Site web",
        "Publicités Facebook",
        "Instagram",
        "WhatsApp",
        "Google Ads",
        "Autre",
      ],
    },
    benefits: {
      title: "Ce que LeadAgent aide votre cabinet à faire",
      items: [
        "Répondre plus vite aux demandes",
        "Récupérer les leads manqués",
        "Réserver plus de consultations",
        "Prioriser les leads chauds",
        "Organiser chaque lead",
        "Réduire le suivi manuel",
      ],
    },
    niches: {
      title: "Conçu pour les cabinets dentaires avec rendez-vous",
      items: [
        "Cabinets dentaires généralistes",
        "Dentistes esthétiques",
        "Cliniques d’implants",
        "Orthodontistes",
        "Cliniques de blanchiment dentaire",
        "Cliniques multi-sites",
      ],
    },
    faq: {
      title: "FAQ",
      items: [
        {
          q: "Est-ce que cela remplace ma réceptionniste ?",
          a: "Non. Cela aide votre équipe à répondre plus vite, organiser les leads et relancer régulièrement.",
        },
        {
          q: "Est-ce compatible avec mon site web ?",
          a: "Oui. LeadAgent peut se connecter à votre formulaire, landing page, publicités, email ou CRM.",
        },
        {
          q: "Peut-il envoyer WhatsApp ou SMS ?",
          a: "La première version utilise l’email. WhatsApp et SMS peuvent être ajoutés plus tard.",
        },
        {
          q: "L’IA peut-elle inventer des prix ?",
          a: "Non. L’agent reçoit l’instruction de ne pas inventer de prix ou de disponibilités. Il peut proposer de réserver ou demander plus de détails.",
        },
        {
          q: "Puis-je tester avant de payer ?",
          a: "Oui. Utilisez le formulaire de démo ou réservez une démo gratuite.",
        },
      ],
    },
    final: {
      title: "Prêt à récupérer plus de leads dentaires ?",
      text: "Réservez une démo gratuite et voyez comment LeadAgent répondrait aux demandes de vos patients.",
    },
  },
  ar: {
    languageName: "العربية",
    nav: {
      problem: "المشكلة",
      how: "طريقة العمل",
      demo: "التجربة",
      faq: "الأسئلة",
    },
    cta: {
      book: "احجز عرضًا مجانيًا",
      test: "جرّب الوكيل الذكي",
      tryAgain: "حاول مرة أخرى",
    },
    hero: {
      badge: "متابعة ذكية لعيادات الأسنان",
      floating: "متابعة أسرع",
      headline: "لا تخسر مرضى جدد بسبب التأخر في الرد",
      subheadline:
        "يقوم LeadAgent بالرد فورًا على استفسارات المرضى الجدد، تأهيلهم، متابعتهم تلقائيًا، ومساعدة عيادتك على حجز مواعيد أكثر.",
      microcopy:
        "مصمم لعيادات الأسنان، تقويم الأسنان، تجميل الأسنان، وزراعة الأسنان.",
      preview: {
        eyebrow: "معاينة عميل جديد",
        lead: "عميل جديد",
        message: "I want to know the price for teeth whitening",
        score: "تقييم الذكاء الاصطناعي",
        hot: "ساخن",
        service: "الخدمة",
        serviceValue: "تبييض الأسنان",
        action: "الإجراء التالي",
        actionValue: "إرسال رد + حجز موعد",
      },
    },
    problem: {
      title:
        "معظم عيادات الأسنان لا تخسر العملاء بسبب ضعف التسويق، بل بسبب بطء المتابعة.",
      items: [
        "استفسارات المرضى الجدد تنتظر وقتًا طويلًا قبل الرد",
        "الفريق ينسى المتابعة",
        "العملاء الجادون يختلطون مع الاستفسارات العادية",
        "صاحب العيادة لا يعرف أي العملاء يحتاجون متابعة عاجلة",
        "العيادات الأسرع في الرد تكسب المريض أولًا",
      ],
    },
    solution: {
      title: "تعرّف على وكيل المتابعة الذكي",
      text: "عندما يصل استفسار جديد، يقوم LeadAgent بقراءة الرسالة، فهم العلاج المطلوب، تصنيف العميل كساخن أو متوسط أو بارد، كتابة رد طبيعي، تنبيه العيادة، والمتابعة إذا لم يرد المريض.",
      rows: [
        ["التقييم", "أولوية العميل: ساخن أو متوسط أو بارد"],
        ["الرد", "رد قصير وطبيعي للمريض"],
        ["التنبيه", "تنبيه العيادة مع الخطوة التالية"],
      ],
    },
    visuals: {
      kicker: "طبقة تشغيل احترافية",
      title: "تجربة هادئة، طبية، وموثوقة",
      text: "يمنح LeadAgent كل استفسار مسارًا واضحًا: استقبال، تأهيل، رد، تنبيه، ثم متابعة. ترى العيادة الأولوية دون البحث في عدة صناديق بريد.",
      items: [
        {
          title: "لوحة تحكم العملاء",
          text: "اعرض العملاء الجادين، العلاج المطلوب، حالة الرد، والخطوة التالية في مكان واحد.",
          image: "/images/leadagent-dashboard.svg",
          alt: "معاينة لوحة تحكم LeadAgent للعملاء",
        },
        {
          title: "مسار المتابعة",
          text: "تسلسل منظم يحافظ على تقدم محادثات المرضى دون متابعة يدوية مرهقة.",
          image: "/images/leadagent-workflow.svg",
          alt: "رسم لمسار المتابعة التلقائية في LeadAgent",
        },
        {
          title: "إشارة النمو",
          text: "يساعد أصحاب العيادات على رؤية الفرص الضائعة والعملاء العاجلين بسرعة أكبر.",
          image: "/images/leadagent-intelligence.svg",
          alt: "رسم LeadAgent للنمو وتحليل العملاء",
        },
      ],
    },
    luxury: {
      kicker: "نظام تحويل العملاء",
      title: "تجربة متابعة فاخرة يشعر بها المرضى",
      text: "كل تفاعل مصمم ليكون فوريًا، هادئًا، وموثوقًا. تحصل العيادة على وضوح، ويحصل المريض على الخطوة التالية بسرعة.",
      inputPlaceholder: "مرحبًا، أحتاج إلى زراعة أسنان وأريد معرفة أقرب موعد متاح.",
      send: "تحليل العميل",
      rail: ["تم الاستقبال", "تم التأهيل", "تم الرد", "تم الحجز"],
      metrics: [
        ["عميل ساخن", "92%"],
        ["الرد جاهز", "8s"],
        ["المتابعة", "تلقائية"],
      ],
      note: "مصمم للسرعة، وليس للضوضاء.",
    },
    how: {
      title: "كيف يحوّل LeadAgent الاستفسارات إلى مواعيد",
      steps: [
        {
          title: "استقبال الاستفسار",
          text: "اربط نموذج موقعك، صفحة الهبوط، الإعلانات، أو نموذج التواصل.",
        },
        {
          title: "التأهيل بالذكاء الاصطناعي",
          text: "يفهم الوكيل ما يريده المريض ويصنف درجة أهمية العميل.",
        },
        {
          title: "الرد الفوري",
          text: "يتلقى المريض ردًا قصيرًا وطبيعيًا مع الخطوة التالية.",
        },
        {
          title: "المتابعة التلقائية",
          text: "إذا لم يرد المريض، يقوم LeadAgent بالمتابعة لاحقًا.",
        },
      ],
    },
    demo: {
      title: "جرّب الوكيل الذكي باستفسار من مريض",
      kicker: "تجربة مباشرة",
      description:
        "استخدم المثال الجاهز أو أدخل بياناتك. ستظهر النتيجة من خلال نفس مسار API الآمن المستخدم في الإنتاج.",
      running: "جاري تشغيل التجربة...",
      run: "شغّل تجربة الذكاء الاصطناعي",
      resultTitle: "الرد المقترح من الذكاء الاصطناعي",
      leadScore: "درجة العميل",
      nextAction: "الإجراء التالي",
      status: "الحالة",
      demoMode: "وضع التجربة",
      successCta: "هل أعجبتك النتيجة؟",
      notReturned: "لم يتم إرجاعه",
      complete: "مكتمل",
      noReply: "لم يتم إرجاع رد مقترح.",
      error: "تعذر تشغيل التجربة الآن. يرجى مراجعة النموذج والمحاولة مرة أخرى.",
      fields: {
        clinicName: "اسم العيادة",
        ownerEmail: "بريد العيادة / بريد المالك",
        location: "موقع العيادة",
        services: "الخدمات المقدمة",
        bookingLink: "رابط الحجز",
        leadName: "اسم العميل",
        leadEmail: "بريد العميل",
        leadPhone: "هاتف العميل",
        leadMessage: "رسالة العميل",
      },
    },
    contact: {
      title: "هل تريد تثبيت هذا النظام لعيادتك؟",
      kicker: "احجز عرضًا مجانيًا",
      description:
        "أخبرنا من أين تأتي عملاؤك وسنوضح كيف يمكن أن يناسب LeadAgent سير العمل في عيادتك.",
      submit: "احجز عرضًا مجانيًا",
      sending: "جاري إرسال الطلب...",
      success: "شكرًا لك — تم استلام طلب العرض التجريبي وسنتواصل معك قريبًا.",
      error: "تعذر إرسال طلب العرض التجريبي الآن. يرجى المحاولة مرة أخرى.",
      fields: {
        name: "الاسم",
        clinicName: "اسم العيادة",
        email: "البريد المهني",
        phone: "الهاتف",
        location: "موقع العيادة",
        source: "مصدر العملاء الحالي",
        message: "الرسالة",
      },
      sources: [
        "الموقع الإلكتروني",
        "إعلانات فيسبوك",
        "إنستغرام",
        "واتساب",
        "إعلانات Google",
        "أخرى",
      ],
    },
    benefits: {
      title: "ما الذي يساعد LeadAgent عيادتك على فعله",
      items: [
        "الرد على الاستفسارات بسرعة أكبر",
        "استرجاع العملاء الضائعين",
        "حجز استشارات أكثر",
        "إعطاء الأولوية للعملاء الجادين",
        "تنظيم جميع العملاء في مكان واحد",
        "تقليل المتابعة اليدوية",
      ],
    },
    niches: {
      title: "مصمم لعيادات الأسنان التي تعتمد على المواعيد",
      items: [
        "عيادات الأسنان العامة",
        "أطباء تجميل الأسنان",
        "عيادات زراعة الأسنان",
        "عيادات تقويم الأسنان",
        "عيادات تبييض الأسنان",
        "العيادات متعددة الفروع",
      ],
    },
    faq: {
      title: "الأسئلة الشائعة",
      items: [
        {
          q: "هل يستبدل موظف الاستقبال؟",
          a: "لا. يساعد فريقك على الرد بسرعة، تنظيم العملاء، والمتابعة بشكل مستمر.",
        },
        {
          q: "هل يعمل مع موقعي؟",
          a: "نعم. يمكن ربطه بنموذج الموقع، صفحة الهبوط، الإعلانات، البريد الإلكتروني، أو نظام إدارة العملاء.",
        },
        {
          q: "هل يمكنه إرسال واتساب أو SMS؟",
          a: "النسخة الأولى تستخدم البريد الإلكتروني. يمكن إضافة واتساب و SMS لاحقًا.",
        },
        {
          q: "هل يمكن للذكاء الاصطناعي اختراع الأسعار؟",
          a: "لا. الوكيل موجه لعدم اختراع الأسعار أو المواعيد، ويمكنه طلب تفاصيل إضافية أو توجيه المريض للحجز.",
        },
        {
          q: "هل يمكنني تجربته قبل الدفع؟",
          a: "نعم. يمكنك استخدام نموذج التجربة أو حجز عرض مجاني.",
        },
      ],
    },
    final: {
      title: "هل أنت مستعد لاسترجاع المزيد من العملاء؟",
      text: "احجز عرضًا مجانيًا وشاهد كيف سيرد LeadAgent على استفسارات مرضاك.",
    },
  },
} as const;

export type Translation = (typeof translations)[Language];
