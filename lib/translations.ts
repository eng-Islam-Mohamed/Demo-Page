export type Language = "en" | "ar";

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
