type Localized = { en: string; ar: string };
type Access = { type: Localized; hours: Localized; fee: Localized };
const l = (en: string, ar: string): Localized => ({ en, ar });

const access = {
  exterior: { type: l('Street-level architecture stop', 'مشاهدة معمارية من الشارع'), hours: l('Use the public pavement during daylight for the clearest view. Follow site instructions for building access.', 'استخدم الرصيف العام في النهار للحصول على أوضح منظر واتبع تعليمات الموقع للدخول إلى المبنى.'), fee: l('The suggested exterior stop takes place on public pavements.', 'تتم المشاهدة الخارجية المقترحة من الأرصفة العامة.') },
  park: { type: l('Public park and museums', 'حديقة عامة ومتاحف'), hours: l('Follow the published park and museum schedules.', 'اتبع مواعيد الحديقة والمتاحف المنشورة.'), fee: l('Plan the outdoor walk first. Check for separate admission when adding an exhibition or an event.', 'خطط للجولة الخارجية أولًا واسأل عن تذكرة مستقلة عند إضافة معرض أو فعالية.') },
  museum: { type: l('Heritage or cultural visit', 'زيارة تراثية أو ثقافية'), hours: l('Plan indoor time using the venue’s opening schedule. Ask at the public entrance which rooms are open.', 'رتب وقت الزيارة الداخلية وفق جدول الموقع واسأل عند مدخل الجمهور عن القاعات المفتوحة.'), fee: l('Ask about admission for your group at the venue before entering the galleries.', 'استفسر من الموقع عن رسوم الدخول لمجموعتك قبل دخول القاعات.') },
  ticket: { type: l('Visitor attraction', 'وجهة للزوار'), hours: l('Use the entrance or tour time for your chosen date when planning the trip.', 'رتب الرحلة وفق موعد الدخول أو الجولة في التاريخ الذي تختاره.'), fee: l('Choose the specific visit or activity before checking its price with the operator.', 'حدد نوع الزيارة أو النشاط ثم راجع سعره لدى الجهة المشغلة.') },
  mall: { type: l('Shopping and leisure', 'تسوق وترفيه'), hours: l('Use the retailer’s or venue’s own hours if you are visiting for a particular shop, meal or screening.', 'اعتمد مواعيد المتجر أو المرفق الذي تقصده إذا كانت الزيارة للتسوق أو تناول الطعام أو مشاهدة عرض.'), fee: l('Budget separately for shopping, meals and ticketed entertainment.', 'خصص ميزانية مستقلة للتسوق والطعام والأنشطة التي تتطلب تذاكر.') },
  event: { type: l('Event venue', 'موقع للفعاليات'), hours: l('Use the event listing for gate opening and start times.', 'راجع صفحة الفعالية لمعرفة وقت فتح البوابات ووقت البداية.'), fee: l('Use the organizer’s listing for ticket categories and prices for your event.', 'راجع فئات التذاكر وأسعارها في إعلان منظم الفعالية.') },
  ferry: { type: l('Island and archaeology excursion', 'رحلة جزيرة وآثار'), hours: l('Set the day’s timetable around the outbound and return sailings.', 'رتب جدول اليوم وفق رحلتي العبّارة ذهابًا وعودةً.'), fee: l('Ask your operator to itemize the return ferry fare, any transfer and any guided visit.', 'اطلب من المشغل تحديد سعر العبّارة ذهابًا وعودةً وأي تنقل محلي أو جولة مرشدة على حدة.') },
  worship: { type: l('Active place of worship', 'دار عبادة قائمة'), hours: l('Use the parish schedule for services and ask about access beforehand if you want to enter.', 'راجع جدول الرعية لأوقات الصلوات واستفسر عن الدخول مسبقًا إذا كنت ترغب بزيارة الداخل.'), fee: l('Use the public approach for the exterior stop. Arrange any interior visit with the parish.', 'شاهد الواجهة من الطريق العام ورتب أي زيارة داخلية مع الرعية.') }
} satisfies Record<string, Access>;

const lodging = {
  sharq: l('Base yourself in Sharq to pair waterfront stops with downtown architecture. Compare taxi pickup points if your hotel is across a busy road.', 'اختر الإقامة في شرق للجمع بين الساحل وعمارة وسط المدينة. وقارن نقاط صعود سيارات الأجرة إذا كان الفندق على الجانب الآخر من شارع مزدحم.'),
  center: l('Choose central Kuwait City for a day split between Al-Mubarakiya and the Soor Street area. Pick a hotel near a marked crossing if you intend to walk.', 'اختر وسط مدينة الكويت ليوم يجمع المباركية ومنطقة شارع السور. واختر فندقًا قريبًا من معبر محدد إذا كنت تخطط للمشي.'),
  qibla: l('Stay around Qibla or central Kuwait City to group Gulf Road heritage visits. Allow for a taxi between stops if you are visiting at midday.', 'اختر الإقامة في القبلة أو وسط مدينة الكويت لتجميع زيارات معالم شارع الخليج. وخصص خيار سيارة أجرة بين المحطات في منتصف النهار.'),
  salmiya: l('Choose Salmiya for the coastal museums and promenades. Make central Kuwait City a separate outing if you also want time at the souk.', 'اختر السالمية للمتاحف والمماشي الساحلية. وخصص جولة مستقلة لوسط المدينة إذا أردت قضاء وقت في السوق أيضًا.'),
  hawalli: l('Stay in Hawally or Salmiya if this is part of a museum or match itinerary. Pick accommodation with a clear car pickup point.', 'اختر حولي أو السالمية إذا كانت الزيارة جزءًا من جولة متاحف أو مباريات. واختر إقامة لها نقطة واضحة لصعود السيارة.'),
  rai: l('Use a Kuwait City base and allow for the drive to Al Rai. Stay near the complex if shopping and dining are the main focus of the trip.', 'اتخذ مدينة الكويت قاعدةً واحسب زمن القيادة إلى الري. واختر مكانًا قريبًا من المجمع إذا كان التسوق والطعام محور الرحلة.'),
  zahra: l('For a late cinema or event booking, compare accommodation in South Surra with the return drive to your Kuwait City hotel.', 'إذا حجزت سينما أو فعالية متأخرة فقارن الإقامة في جنوب السرة بزمن العودة إلى فندقك في مدينة الكويت.'),
  fahaheel: l('Stay in Fahaheel for an evening by the harbour. For a single daytime visit, allow time for the return to your Kuwait City accommodation.', 'اختر الفحيحيل لأمسية قرب الميناء. ولزيارة نهارية واحدة خصص وقتًا للعودة إلى مكان إقامتك في مدينة الكويت.'),
  jahra: l('Keep Kuwait City as your base if Jahra is a single excursion. Plan a round trip instead of moving hotels for the fort alone.', 'احتفظ بإقامتك في مدينة الكويت إذا كانت الجهراء رحلة واحدة. خطط للذهاب والعودة دون تغيير الفندق لأجل القصر وحده.'),
  qurain: l('Use your Kuwait City base and make a separate round trip to the residential memorial site.', 'استخدم مكان إقامتك في مدينة الكويت قاعدةً وخطط لرحلة ذهاب وعودة مستقلة إلى الموقع التذكاري في الحي السكني.'),
  coast: l('Choose your mainland accommodation after confirming the departure pier. Leave a buffer between the evening return and any onward transfer.', 'اختر إقامتك في اليابسة بعد تأكيد رصيف الانطلاق. واترك هامشًا بين العودة المسائية وأي انتقال لاحق.'),
  ardiya: l('For a stadium event, prioritize a hotel with a clear pickup zone. Work backward from the match-day gate and return arrangements.', 'عند حضور فعالية في الاستاد أعط الأولوية لفندق يسهل الوصول إلى نقطة الركوب فيه. ورتب وقتك انطلاقًا من بوابة المباراة وخطة العودة.'),
  mishref: l('For an early exhibition, compare Salmiya and Mishref-area accommodation by the drive to your assigned hall. For one event, a city base also works.', 'إذا كان المعرض مبكرًا فقارن الإقامة في السالمية وقرب مشرف بحسب زمن الطريق إلى القاعة المحددة. ولحضور فعالية واحدة يمكنك الإقامة في المدينة.')
};
type VisitPlan = { mode: keyof typeof access; area: keyof typeof lodging; advice: Localized; question: Localized; answer: Localized; photoTip: Localized };
const plans: Record<string, VisitPlan> = {
  "nearby/kuwait-towers": {
    "mode": "ticket",
    "area": "sharq",
    "advice": {
      "en": "Allow 45–90 minutes if you are going up. Start with the waterfront panorama, then keep your tower ticket handy at the entrance.",
      "ar": "خصص ٤٥–٩٠ دقيقة إذا كنت ستصعد. ابدأ بمشهد الأبراج من الواجهة البحرية وأبق تذكرتك جاهزة عند المدخل."
    },
    "question": {
      "en": "Can I photograph the whole cluster from the entrance?",
      "ar": "هل تظهر الأبراج كلها من المدخل؟"
    },
    "answer": {
      "en": "Walk back along the waterfront until the three shafts separate in your frame. The entrance viewpoint is better for a close-up of the tiles.",
      "ar": "تراجع على الممشى البحري حتى تظهر الأعمدة الثلاثة منفصلة في الصورة. ومن جهة المدخل يمكنك تصوير تفاصيل البلاط."
    },
    "photoTip": {
      "en": "From the promenade, use a vertical frame for a single sphere and a wide frame for all three shafts.",
      "ar": "من الممشى استخدم إطارًا عموديًا لكرة واحدة وإطارًا عريضًا للأعمدة الثلاثة."
    }
  },
  "nearby/al-shaheed-park": {
    "mode": "park",
    "area": "center",
    "advice": {
      "en": "Spend 45–75 minutes on one phase. Take drinking water for the outdoor paths and add a museum only if it fits your route.",
      "ar": "خصص ٤٥–٧٥ دقيقة لمرحلة واحدة. احمل مياه الشرب للممرات الخارجية وأضف متحفًا إذا كان في طريقك."
    },
    "question": {
      "en": "Do park hours cover the museums as well?",
      "ar": "هل تشمل ساعات الحديقة المتاحف؟"
    },
    "answer": {
      "en": "Use park hours for the outdoor grounds. Consult the individual museum schedule if you want to go inside.",
      "ar": "اعتمد ساعات الحديقة للممرات الخارجية وراجع جدول المتحف الذي تخطط لدخوله."
    },
    "photoTip": {
      "en": "Frame the city beyond the planted paths. Keep a low foreground detail in the image to show how the park meets the skyline.",
      "ar": "صوّر المدينة خلف الممرات المزروعة وأدخل عنصرًا منخفضًا في المقدمة لإظهار علاقة الحديقة بالأفق."
    }
  },
  "nearby/liberation-tower": {
    "mode": "exterior",
    "area": "center",
    "advice": {
      "en": "Allow 10–20 minutes to compare two street corners. Approach from the Safat side and leave the service entrance clear.",
      "ar": "خصص ١٠–٢٠ دقيقة للمقارنة بين زاويتين في الشارع. اقترب من جهة الصفاة واترك مدخل الخدمة خاليًا."
    },
    "question": {
      "en": "Which view shows the height best?",
      "ar": "من أين يظهر ارتفاع البرج بوضوح؟"
    },
    "answer": {
      "en": "Stand back on a public pavement with a clear view of the base and use nearby buildings to show scale.",
      "ar": "ابتعد على رصيف عام يكشف قاعدة البرج واستعن بالمباني القريبة لإظهار فرق الارتفاع."
    },
    "photoTip": {
      "en": "From a Safat sidewalk use nearby building edges to establish scale. Leave space above the projecting upper structure.",
      "ar": "من رصيف في الصفاة استخدم جوانب المباني القريبة لإظهار الحجم واترك مساحة فوق الكتلة العلوية البارزة."
    }
  },
  "nearby/national-assembly-building": {
    "mode": "exterior",
    "area": "qibla",
    "advice": {
      "en": "Allow 15–25 minutes to view the roofline from two public vantage points. Keep to marked crossings on Gulf Road.",
      "ar": "خصص ١٥–٢٥ دقيقة لمشاهدة السقف من نقطتين عامتين. استخدم المعابر المحددة على شارع الخليج."
    },
    "question": {
      "en": "What detail is easiest to miss from a car?",
      "ar": "ما التفاصيل التي يصعب ملاحظتها من السيارة؟"
    },
    "answer": {
      "en": "The rhythm of the columns under the roof. Look from the side of the public approach to see how they support the broad front.",
      "ar": "إيقاع الأعمدة تحت السقف. انظر من جانب الطريق العام لترى كيف تحمل الواجهة العريضة."
    },
    "photoTip": {
      "en": "Use a side angle from public ground to show the canopy, its supports and the open space beneath it.",
      "ar": "اختر زاوية جانبية من مكان عام لإظهار المظلة وأعمدتها والفراغ تحتها."
    }
  },
  "nearby/jaber-cultural-centre": {
    "mode": "event",
    "area": "qibla",
    "advice": {
      "en": "Allow 20–30 minutes on the plaza before a show. Match the venue name on your ticket to the hall signs before joining a queue.",
      "ar": "اترك ٢٠–٣٠ دقيقة في الساحة قبل العرض. طابق اسم القاعة على تذكرتك مع اللوحات قبل الوقوف في الطابور."
    },
    "question": {
      "en": "When should I photograph the exterior on a show night?",
      "ar": "متى أصور الواجهة ليلة العرض؟"
    },
    "answer": {
      "en": "Do it on arrival before you enter the hall. Use the open plaza and keep the doorways clear for other guests.",
      "ar": "صوّر الواجهة عند الوصول قبل دخول القاعة. استخدم الساحة المفتوحة واترك المداخل سالكة للآخرين."
    },
    "photoTip": {
      "en": "Frame the geometry from the plaza, then step closer for one repeating panel without standing in the entrance flow.",
      "ar": "صوّر النقوش الهندسية من الساحة ثم اقترب من لوحة متكررة واحدة دون الوقوف في مسار الداخلين."
    }
  },
  "nearby/abdullah-al-salem-cultural-centre": {
    "mode": "ticket",
    "area": "salmiya",
    "advice": {
      "en": "Allow 90–120 minutes for a visit focused on one or two subjects. Choose the first museum before crossing the campus.",
      "ar": "خصص ٩٠–١٢٠ دقيقة لزيارة تركز على موضوع أو موضوعين. اختر المتحف الأول قبل عبور المجمع."
    },
    "question": {
      "en": "Which street should I enter in the map?",
      "ar": "أي شارع أكتب في الخريطة؟"
    },
    "answer": {
      "en": "Use Baghdad Street in Salmiya, the address on the centre’s ticket portal.",
      "ar": "استخدم شارع بغداد في السالمية، وهو العنوان الوارد في منصة تذاكر المركز."
    },
    "photoTip": {
      "en": "Use the open campus approach to place two buildings in the same frame and show the gaps that guide movement between them.",
      "ar": "استخدم المسار المفتوح بالمجمع لجمع مبنيين في إطار واحد وإظهار المسافة التي يمر عبرها الزوار."
    }
  },
  "nearby/dickson-house": {
    "mode": "museum",
    "area": "sharq",
    "advice": {
      "en": "Allow 15–25 minutes for the frontage and a longer stop if you enter. Pair it with the waterfront rather than waiting outside a closed door.",
      "ar": "خصص ١٥–٢٥ دقيقة لمشاهدة الواجهة ووقتًا أطول عند الدخول. اجمع الزيارة مع الساحل إذا كان المبنى مغلقًا."
    },
    "question": {
      "en": "Is the house on the same scale as the nearby malls?",
      "ar": "هل البيت بحجم المجمعات التجارية القريبة؟"
    },
    "answer": {
      "en": "The house is a smaller domestic building. Look for the cultural centre sign and balcony at street level.",
      "ar": "البيت مبنى سكني أصغر. ابحث عند مستوى الشارع عن لوحة المركز الثقافي والشرفة."
    },
    "photoTip": {
      "en": "From the public approach, include both the balcony and the cultural centre sign for an image that identifies the house.",
      "ar": "من الطريق العام اجمع الشرفة ولوحة المركز الثقافي في الإطار لتظهر هوية البيت."
    }
  },
  "nearby/museum-modern-art": {
    "mode": "museum",
    "area": "sharq",
    "advice": {
      "en": "Allow 30–60 minutes for the galleries. Start at the former school frontage and then let the current exhibition determine how long you spend inside.",
      "ar": "خصص ٣٠–٦٠ دقيقة للصالات. ابدأ بواجهة المدرسة السابقة واترك للمعرض الحالي تحديد مدة الجولة في الداخل."
    },
    "question": {
      "en": "What should I look for between galleries?",
      "ar": "ماذا ألاحظ أثناء الانتقال بين الصالات؟"
    },
    "answer": {
      "en": "Compare the repeated arches and proportions of the rooms. They help you read the building as a former school.",
      "ar": "قارن الأقواس المتكررة ونسب الغرف لتتبين وظيفة المبنى السابقة كمدرسة."
    },
    "photoTip": {
      "en": "Take a straight-on image of the old school entrance and an oblique image showing the repeated openings.",
      "ar": "التقط صورة أمامية لمدخل المدرسة القديمة وأخرى مائلة تظهر الفتحات المتكررة."
    }
  },
  "nearby/maritime-museum": {
    "mode": "museum",
    "area": "sharq",
    "advice": {
      "en": "Allow 30–45 minutes. Give the boats outside a few minutes of their own before moving on to the display cases.",
      "ar": "خصص ٣٠–٤٥ دقيقة. امنح السفن الخارجية بضع دقائق قبل الانتقال إلى خزائن العرض."
    },
    "question": {
      "en": "Can I make this part of a walk to Souq Sharq?",
      "ar": "هل أدرجه ضمن جولة مشي إلى سوق شرق؟"
    },
    "answer": {
      "en": "Yes. Use the public crossing toward Souq Sharq after the museum and allow time to reach the marina side of the complex.",
      "ar": "نعم. استخدم المعبر العام نحو سوق شرق بعد المتحف واترك وقتًا للوصول إلى جهة المرسى."
    },
    "photoTip": {
      "en": "Frame the full length of a wooden hull from its side. Add a close image of the timber joints where visitors can approach.",
      "ar": "صوّر هيكل السفينة الخشبي كاملًا من الجانب ثم التقط تفاصيل الوصلات الخشبية من الجزء المتاح للزوار."
    }
  },
  "nearby/souq-sharq": {
    "mode": "mall",
    "area": "sharq",
    "advice": {
      "en": "Set aside 45–90 minutes for the concourse and marina. Choose the waterfront first if your priority is the harbour view.",
      "ar": "خصص ٤٥–٩٠ دقيقة للممر التجاري والمرسى. ابدأ بالواجهة البحرية إذا كان منظر الميناء أولويتك."
    },
    "question": {
      "en": "Is there a simple meeting point after shopping?",
      "ar": "أين نلتقي بسهولة بعد التسوق؟"
    },
    "answer": {
      "en": "Agree on a named entrance or a specific point on the marina side, because the shopping and waterfront approaches serve different parts.",
      "ar": "اتفقوا على مدخل معلوم أو نقطة محددة جهة المرسى لأن ممرات التسوق والواجهة البحرية تخدم أجزاء مختلفة."
    },
    "photoTip": {
      "en": "Photograph across the marina basin so the boats form the foreground and the shopping frontage remains visible behind them.",
      "ar": "صوّر عبر حوض المرسى لتظهر القوارب في المقدمة وواجهة السوق وراءها."
    }
  },
  "nearby/green-island": {
    "mode": "ticket",
    "area": "sharq",
    "advice": {
      "en": "Allow 45–75 minutes for an outdoor visit and keep time in reserve for the return to the mainland gate.",
      "ar": "خصص ٤٥–٧٥ دقيقة للجولة الخارجية واترك وقتًا للعودة إلى بوابة اليابسة."
    },
    "question": {
      "en": "Which side is best for the city view?",
      "ar": "أي جهة أفضل لمشاهدة المدينة؟"
    },
    "answer": {
      "en": "Use the edge facing back toward Kuwait City. Walk past the entrance area so the shoreline opens out in front of you.",
      "ar": "اختر الحافة المواجهة لمدينة الكويت. تجاوز منطقة المدخل حتى ينفتح منظر الساحل أمامك."
    },
    "photoTip": {
      "en": "Use the city-facing waterfront for an unobstructed skyline. Include the curve of the island if you are shooting from farther back.",
      "ar": "استخدم الواجهة المواجهة للمدينة للحصول على أفق مفتوح وأبرز انحناء الجزيرة إذا كنت تصور من مسافة أبعد."
    }
  },
  "nearby/scientific-center": {
    "mode": "ticket",
    "area": "salmiya",
    "advice": {
      "en": "Allow 90–150 minutes for the aquarium and seafront. Treat a timed IMAX screening as a separate stop when planning your order.",
      "ar": "خصص ٩٠–١٥٠ دقيقة للأكواريوم والواجهة البحرية. تعامل مع عرض آيماكس المحدد التوقيت كمحطة مستقلة عند ترتيب الزيارة."
    },
    "question": {
      "en": "Does an IMAX booking give me aquarium entry?",
      "ar": "هل يشمل حجز آيماكس دخول الأكواريوم؟"
    },
    "answer": {
      "en": "Use the ticket category shown in the booking system. Select aquarium entry separately when your IMAX ticket lists only the screening.",
      "ar": "اعتمد فئة التذكرة المبينة في منصة الحجز. واختر دخول الأكواريوم منفصلًا إذا كانت تذكرة آيماكس تخص العرض وحده."
    },
    "photoTip": {
      "en": "Use the seafront to show the building in its coastal setting. Avoid reflections on aquarium glass by moving off the direct light axis.",
      "ar": "صوّر المبنى من الواجهة البحرية في سياقه الساحلي. وابتعد عن محور الإضاءة المباشرة لتقليل الانعكاس على زجاج الأكواريوم."
    }
  },
  "nearby/marina-mall": {
    "mode": "mall",
    "area": "salmiya",
    "advice": {
      "en": "Allow 60–90 minutes to pair the indoor shops with a walk around the waterfront. Use the bridge connection rather than trying to cross traffic midblock.",
      "ar": "خصص ٦٠–٩٠ دقيقة للجمع بين التسوق والمشي عند الساحل. استخدم ممر الربط بدل عبور الطريق وسط حركة السيارات."
    },
    "question": {
      "en": "Do the cinema and shops open at the same time?",
      "ar": "هل تفتح السينما والمتاجر في الوقت نفسه؟"
    },
    "answer": {
      "en": "The official directory gives separate hours for retailers, cinema and restaurants. Use the entry for the activity you are coming for.",
      "ar": "يعرض الدليل الرسمي ساعات مستقلة للمتاجر والسينما والمطاعم. اعتمد ساعات النشاط الذي تقصده."
    },
    "photoTip": {
      "en": "Stand on a public walkway beside the basin and place the crescent frontage and the yacht masts in the same frame.",
      "ar": "قف على ممشى عام بجوار الحوض واجمع واجهة الهلال وصواري اليخوت في إطار واحد."
    }
  },
  "nearby/al-hamra-tower": {
    "mode": "exterior",
    "area": "sharq",
    "advice": {
      "en": "Spend 10–20 minutes comparing the stone and glass elevations. Stay on public pavements and walk past the block for the wider angle.",
      "ar": "خصص ١٠–٢٠ دقيقة لمقارنة الواجهة الحجرية بالزجاجية. ابق على الأرصفة العامة وتجاوز الكتلة للحصول على زاوية أوسع."
    },
    "question": {
      "en": "What is the useful photo if I have only one stop?",
      "ar": "ما أفضل صورة إذا كان لدي توقف واحد؟"
    },
    "answer": {
      "en": "Use an open corner that includes the stone edge alongside the glazed face. That angle makes the turn of the structure visible.",
      "ar": "اختر زاوية مفتوحة تظهر الحافة الحجرية بجوار الواجهة الزجاجية لتوضح التفاف المبنى."
    },
    "photoTip": {
      "en": "Choose a street corner at a distance where the glass elevation and the curved stone wall can be seen together.",
      "ar": "اختر زاوية شارع بعيدة نسبيًا لتظهر الواجهة الزجاجية والجدار الحجري المنحني معًا."
    }
  },
  "nearby/national-library": {
    "mode": "museum",
    "area": "qibla",
    "advice": {
      "en": "Allow 20–45 minutes if you have a specific collection in mind. Ask at reception before going to the reading rooms.",
      "ar": "خصص ٢٠–٤٥ دقيقة إذا كنت تقصد مجموعة محددة. اسأل الاستقبال قبل التوجه إلى قاعات القراءة."
    },
    "question": {
      "en": "Is the library a museum visit?",
      "ar": "هل زيارة المكتبة تشبه زيارة المتحف؟"
    },
    "answer": {
      "en": "Use it as a research or architecture stop. Pair it with the National Museum if you want a traditional exhibition visit.",
      "ar": "اجعلها محطة للبحث أو لمشاهدة العمارة. واجمعها مع المتحف الوطني إذا أردت زيارة معرض متحفي."
    },
    "photoTip": {
      "en": "Frame the main entrance from the public approach. Ask staff about photography before taking pictures in the reading spaces.",
      "ar": "صوّر المدخل الرئيسي من الطريق العام واستأذن الموظفين قبل التصوير في قاعات القراءة."
    }
  },
  "nearby/al-salam-palace": {
    "mode": "ticket",
    "area": "qibla",
    "advice": {
      "en": "Set aside at least an hour and work around the tour slot on your booking. The route through the rooms is the focus of the visit.",
      "ar": "خصص ساعة على الأقل ورتب يومك حول موعد الجولة في الحجز. ويشكل المرور عبر القاعات محور الزيارة."
    },
    "question": {
      "en": "How far in advance can I book?",
      "ar": "كم يلزمني من الوقت للحجز مسبقًا؟"
    },
    "answer": {
      "en": "The museum asks visitors to book online at least 24 hours before the scheduled visit.",
      "ar": "يطلب المتحف حجز التذاكر عبر الإنترنت قبل موعد الزيارة بما لا يقل عن ٢٤ ساعة."
    },
    "photoTip": {
      "en": "Use an allowed exterior viewpoint for the palace front. Keep any indoor photography within the guide’s instructions.",
      "ar": "اختر نقطة خارجية مسموحًا بها لتصوير واجهة القصر واتبع تعليمات المرشد عند التصوير داخل المبنى."
    }
  },
  "nearby/tareq-rajab-museum": {
    "mode": "museum",
    "area": "hawalli",
    "advice": {
      "en": "Allow 45–75 minutes and concentrate on two kinds of craft. The displays reward slow looking more than trying to read every label.",
      "ar": "خصص ٤٥–٧٥ دقيقة وركز على نوعين من الحرف. تأمل تفاصيل المعروضات على مهل بدل محاولة قراءة كل بطاقة."
    },
    "question": {
      "en": "What should I choose if I only have half an hour?",
      "ar": "ماذا أختار إذا لم يكن لدي سوى نصف ساعة؟"
    },
    "answer": {
      "en": "Follow one material through the displays, such as metalwork. Compare a few pieces closely instead of moving through every room.",
      "ar": "تتبع مادة واحدة مثل المشغولات المعدنية. قارن بضع قطع عن قرب بدل المرور السريع بكل القاعات."
    },
    "photoTip": {
      "en": "With permission, use a close frame for one inscription or craft detail. Keep flash off in the galleries.",
      "ar": "بعد الاستئذان التقط عن قرب نقشًا أو تفصيلاً حرفيًا واحدًا وتجنب تشغيل الفلاش في القاعات."
    }
  },
  "nearby/mirror-house": {
    "mode": "ticket",
    "area": "hawalli",
    "advice": {
      "en": "Keep a generous visit window. The guided tour can exceed two hours, so avoid placing another timed booking immediately afterward.",
      "ar": "خصص وقتًا كافيًا للزيارة. فقد تتجاوز الجولة ساعتين، لذا اترك فاصلاً قبل أي حجز محدد التوقيت بعدها."
    },
    "question": {
      "en": "Is the reservation form enough to confirm entry?",
      "ar": "هل يكفي إرسال طلب الحجز لتأكيد الدخول؟"
    },
    "answer": {
      "en": "Wait for the Mirror House team’s confirmation by WhatsApp after sending the form, and request your visit at least 24 hours in advance.",
      "ar": "أرسل الطلب قبل الزيارة بما لا يقل عن ٢٤ ساعة وانتظر رسالة التأكيد عبر واتساب من فريق بيت المرايا."
    },
    "photoTip": {
      "en": "Where photography is allowed, change your angle to catch reflections across several pieces of mirror instead of pointing straight at one surface.",
      "ar": "عندما يسمح بالتصوير غيّر زاوية النظر لتجمع انعكاسات عدة قطع من المرايا بدل توجيه الكاميرا مباشرة إلى سطح واحد."
    }
  },
  "nearby/bait-al-othman": {
    "mode": "museum",
    "area": "hawalli",
    "advice": {
      "en": "Allow 45–75 minutes and make everyday objects the thread of your visit. Leave time to compare the courtyard and domestic rooms.",
      "ar": "خصص ٤٥–٧٥ دقيقة واجعل مقتنيات الحياة اليومية محور الجولة. واترك وقتًا للمقارنة بين الفناء والغرف المنزلية."
    },
    "question": {
      "en": "Can children follow a simple theme?",
      "ar": "ما الموضوع الذي يسهل على الأطفال متابعته؟"
    },
    "answer": {
      "en": "Ask them to find objects for cooking, work or play, then compare where those activities would have taken place in the house.",
      "ar": "اطلب منهم البحث عن أدوات الطبخ أو العمل أو اللعب، ثم ناقشوا أين كانت تجري هذه الأنشطة داخل البيت."
    },
    "photoTip": {
      "en": "With permission, frame a doorway from the courtyard so one image shows the transition from open space to domestic rooms.",
      "ar": "بعد الاستئذان صوّر مدخلاً من الفناء لتظهر في صورة واحدة الصلة بين المساحة المفتوحة وغرف البيت."
    }
  },
  "nearby/the-avenues": {
    "mode": "mall",
    "area": "rai",
    "advice": {
      "en": "Allow 90 minutes for two districts and a meal. If you are meeting a driver afterward, save the entrance name before moving through the complex.",
      "ar": "خصص ٩٠ دقيقة لزيارة حيين وتناول وجبة. وإذا كان سائق سيلتقي بك لاحقًا فاحفظ اسم المدخل قبل التجول."
    },
    "question": {
      "en": "Which part shows the architecture on a short visit?",
      "ar": "أي جزء يوضح عمارة المجمع في زيارة قصيرة؟"
    },
    "answer": {
      "en": "Start in Grand Avenue and look up at the glazing. Add a neighboring district to compare its narrower scale.",
      "ar": "ابدأ في غراند أفنيو وتأمل السقف الزجاجي. ثم أضف حيًا مجاورًا للمقارنة مع ممراته الأضيق."
    },
    "photoTip": {
      "en": "Photograph the roof from inside Grand Avenue while standing clear of the thoroughfare, and include a storefront to show its height.",
      "ar": "صوّر السقف من داخل غراند أفنيو بعيدًا عن مسار الحركة واجعل إحدى واجهات المتاجر مرجعًا لإظهار الارتفاع."
    }
  },
  "nearby/360-mall": {
    "mode": "mall",
    "area": "zahra",
    "advice": {
      "en": "Allow 45–90 minutes for the atrium and your activity. Choose an upper-level viewing point without standing in front of escalators.",
      "ar": "خصص ٤٥–٩٠ دقيقة لمشاهدة البهو والنشاط الذي تقصده. اختر نقطة مشاهدة علوية دون الوقوف أمام السلالم المتحركة."
    },
    "question": {
      "en": "Where is the circular plan easiest to see?",
      "ar": "من أين يظهر المخطط الدائري بوضوح؟"
    },
    "answer": {
      "en": "Walk to a public upper-level railing and look across several floors of the atrium at once.",
      "ar": "توجه إلى حاجز عام في طابق علوي وانظر إلى عدة طوابق من البهو في آن واحد."
    },
    "photoTip": {
      "en": "Use an upper public railing to include several levels of the curved atrium. Keep the escalator landings clear.",
      "ar": "استخدم حاجزًا عامًا في طابق علوي لإظهار عدة مستويات من البهو المنحني واترك مداخل السلالم المتحركة خالية."
    }
  },
  "nearby/al-kout-mall": {
    "mode": "mall",
    "area": "fahaheel",
    "advice": {
      "en": "Allow 60–90 minutes for shopping and the waterfront, apart from the drive to Fahaheel. End at the water if the weather suits a walk.",
      "ar": "خصص ٦٠–٩٠ دقيقة للتسوق والواجهة البحرية إضافةً إلى الطريق إلى الفحيحيل. اختتم عند الماء إذا كان الجو مناسبًا للمشي."
    },
    "question": {
      "en": "What should I use as the return pickup?",
      "ar": "أين أحدد نقطة الركوب للعودة؟"
    },
    "answer": {
      "en": "Choose a named mall entrance or designated pickup area before walking down to the water.",
      "ar": "اختر مدخلًا معروفًا للمجمع أو منطقة صعود مخصصة قبل النزول إلى الواجهة البحرية."
    },
    "photoTip": {
      "en": "Photograph the public waterfront with the mall behind it and stay clear of any working berth or service entrance.",
      "ar": "صوّر الواجهة البحرية العامة والمجمع في الخلفية وابتعد عن الأرصفة التشغيلية ومداخل الخدمة."
    }
  },
  "nearby/red-fort": {
    "mode": "museum",
    "area": "jahra",
    "advice": {
      "en": "Allow 30–45 minutes on site, plus travel time to Jahra. Begin at the public frontage and use an angled view of the walls.",
      "ar": "خصص ٣٠–٤٥ دقيقة في الموقع إضافةً إلى زمن الطريق إلى الجهراء. ابدأ بالواجهة العامة وشاهد الأسوار من زاوية مائلة."
    },
    "question": {
      "en": "What is worth seeing from outside?",
      "ar": "ماذا يستحق المشاهدة من الخارج؟"
    },
    "answer": {
      "en": "Look for the low earthen walls and corner towers together. Their proportions explain the compact defensive layout.",
      "ar": "تأمل الأسوار الترابية المنخفضة وأبراج الزوايا معًا لتفهم المخطط الدفاعي المدمج."
    },
    "photoTip": {
      "en": "Set one corner tower at the edge of the frame and follow the earthen wall along the diagonal from a public spot.",
      "ar": "ضع أحد أبراج الزوايا عند طرف الإطار واجعل السور الترابي يمتد مائلاً في الصورة من نقطة عامة."
    }
  },
  "nearby/qurain-martyrs-museum": {
    "mode": "museum",
    "area": "qurain",
    "advice": {
      "en": "Allow 30–45 minutes as a quiet memorial visit. Read the interpretation before studying the marks preserved on the building.",
      "ar": "خصص ٣٠–٤٥ دقيقة لزيارة هادئة للموقع التذكاري. اقرأ الشرح قبل تأمل الآثار المحفوظة على المبنى."
    },
    "question": {
      "en": "How should I approach photography at the memorial?",
      "ar": "كيف أتعامل مع التصوير في الموقع التذكاري؟"
    },
    "answer": {
      "en": "Follow site instructions and keep the memorial names and other visitors’ space in mind. Photograph the exterior from public viewpoints.",
      "ar": "اتبع تعليمات الموقع وراع حرمة أسماء الشهداء ومساحة الزوار الآخرين. صوّر الواجهة من نقاط المشاهدة العامة."
    },
    "photoTip": {
      "en": "Use the public approach for a respectful exterior image. Follow the memorial’s instructions inside.",
      "ar": "استخدم الطريق العام لالتقاط صورة خارجية تراعي طبيعة الموقع التذكاري واتبع تعليماته في الداخل."
    }
  },
  "nearby/failaka-island": {
    "mode": "ferry",
    "area": "coast",
    "advice": {
      "en": "Reserve a substantial part of the day. Confirm the return sailing before the outbound trip and leave a buffer for the transfer back to the pier.",
      "ar": "خصص جزءًا كبيرًا من اليوم. أكد موعد عبّارة العودة قبل الذهاب واترك وقتًا احتياطيًا للانتقال إلى الرصيف."
    },
    "question": {
      "en": "Will the ferry ticket cover a heritage-site visit?",
      "ar": "هل تشمل تذكرة العبّارة زيارة المواقع التراثية؟"
    },
    "answer": {
      "en": "Treat the boat, local transfer and any organized heritage visit as separate parts. Ask your chosen operator what the booking includes.",
      "ar": "تعامل مع العبّارة والتنقل المحلي وأي جولة تراثية منظمة كأجزاء مستقلة. اسأل الجهة التي تحجز معها عما تشمله التذكرة."
    },
    "photoTip": {
      "en": "Frame the coastline from an accessible path. At archaeological sites, take the photo from the visitor side of any boundaries.",
      "ar": "صوّر الساحل من مسار متاح. وعند المواقع الأثرية التقط الصورة من الجهة المخصصة للزوار عند وجود حدود."
    }
  },
  "nearby/holy-family-cathedral": {
    "mode": "worship",
    "area": "qibla",
    "advice": {
      "en": "Allow 10–20 minutes for the exterior. Step away from the parish door when services begin or end.",
      "ar": "خصص ١٠–٢٠ دقيقة لمشاهدة الواجهة. ابتعد عن مدخل الرعية أثناء بدء الصلوات أو انتهائها."
    },
    "question": {
      "en": "Can I plan an interior photography stop?",
      "ar": "هل أخطط للتصوير داخل الكاتدرائية؟"
    },
    "answer": {
      "en": "Ask the parish before photographing inside. Keep the visit quiet and give priority to people attending services.",
      "ar": "استأذن الرعية قبل التصوير داخل الكاتدرائية. والتزم الهدوء وأعط الأولوية للمصلين."
    },
    "photoTip": {
      "en": "Use an open point across the entrance approach to show the whole frontage and keep the parish doorway clear.",
      "ar": "اختر نقطة مفتوحة مقابل طريق الدخول لإظهار الواجهة كاملة واترك مدخل الرعية سالكًا."
    }
  },
  "nearby/jaber-stadium": {
    "mode": "event",
    "area": "ardiya",
    "advice": {
      "en": "Allow extra time for match traffic and security. Set your return meeting point before entering so the group can find it afterward.",
      "ar": "خصص وقتًا إضافيًا للازدحام والتفتيش. وحدد نقطة لقاء للعودة قبل الدخول حتى يسهل على المجموعة العثور عليها بعد الفعالية."
    },
    "question": {
      "en": "Should I use the stadium pin as the match-day drop-off?",
      "ar": "هل أعتمد دبوس الاستاد كنقطة نزول يوم المباراة؟"
    },
    "answer": {
      "en": "Use the event-specific drop-off and gate information if traffic controls separate it from the main stadium entrance.",
      "ar": "اعتمد نقطة النزول والبوابة المحددتين للفعالية إذا فصل تنظيم المرور بينهما وبين المدخل الرئيسي للاستاد."
    },
    "photoTip": {
      "en": "A wide shot from the public approach shows the stadium bowl. Take it before joining the gate queue.",
      "ar": "تظهر صورة واسعة من الطريق العام شكل المدرجات. التقطها قبل الانضمام إلى طابور البوابة."
    }
  },
  "nearby/kipco-tower": {
    "mode": "exterior",
    "area": "sharq",
    "advice": {
      "en": "Allow 10–20 minutes for two public street viewpoints. Give the top of the building room in the photo instead of standing directly under the tower.",
      "ar": "خصص ١٠–٢٠ دقيقة لنقطتي مشاهدة من الشارع. اترك مساحة لقمة المبنى في الصورة بدل الوقوف عند قاعدته مباشرة."
    },
    "question": {
      "en": "Can I see the full tower without going inside?",
      "ar": "هل أرى البرج كاملًا دون الدخول؟"
    },
    "answer": {
      "en": "Yes. Use two open public corners around the block to compare the angled faces and base.",
      "ar": "نعم. استخدم زاويتين عامتين مفتوحتين حول الكتلة لمقارنة الواجهات المائلة والقاعدة."
    },
    "photoTip": {
      "en": "Frame the angled upper portion together with the base from a public corner at the far side of the block.",
      "ar": "اجمع الجزء العلوي المائل والقاعدة من زاوية عامة في الطرف البعيد من الكتلة."
    }
  },
  "nearby/arraya-tower": {
    "mode": "exterior",
    "area": "sharq",
    "advice": {
      "en": "Allow 15–25 minutes if you are combining it with another downtown tower. Choose your return crossing before stepping back for photos.",
      "ar": "خصص ١٥–٢٥ دقيقة إذا كنت تجمعه مع برج آخر في وسط المدينة. حدد معبر العودة قبل التراجع للتصوير."
    },
    "question": {
      "en": "What detail sets it apart in a skyline photo?",
      "ar": "ما الذي يميز البرج في صورة لأفق المدينة؟"
    },
    "answer": {
      "en": "The narrow upper section and its spire. Include a lower foreground building to show the difference in scale.",
      "ar": "الجزء العلوي النحيل وساريته. أدخل مبنى منخفضًا في المقدمة لإظهار فرق الارتفاع."
    },
    "photoTip": {
      "en": "Place the spire against open sky and a lower building in the foreground for scale.",
      "ar": "اجعل السارية أمام سماء مفتوحة وأدخل مبنى منخفضًا في المقدمة لإظهار فرق الحجم."
    }
  },
  "nearby/al-tijaria-tower": {
    "mode": "exterior",
    "area": "center",
    "advice": {
      "en": "Allow 10–15 minutes before continuing to Al Shaheed Park. Use the parkward side for a distant view as well as a corner close to the building.",
      "ar": "خصص ١٠–١٥ دقيقة قبل متابعة السير إلى حديقة الشهيد. شاهد البرج من جهة الحديقة من بعيد ثم من زاوية أقرب."
    },
    "question": {
      "en": "Is a wide-angle photo necessary?",
      "ar": "هل أحتاج إلى عدسة واسعة؟"
    },
    "answer": {
      "en": "Walk farther down a public pavement if your lens cannot fit the whole tower. Distance gives the twist more room in the frame.",
      "ar": "ابتعد على رصيف عام إذا لم تتسع العدسة لإطار البرج كاملًا. فالمسافة تظهر الالتفاف بوضوح أكبر."
    },
    "photoTip": {
      "en": "Compare two street corners and use the one showing the broadest change in the shape of the twisting facade.",
      "ar": "قارن بين زاويتين في الشارع واختر الزاوية التي تبرز تغير شكل الواجهة الملتفة."
    }
  },
  "nearby/sabah-al-salem-stadium": {
    "mode": "event",
    "area": "hawalli",
    "advice": {
      "en": "On match days, use the gate printed on the ticket and set aside extra time to find your stand. Outside an event, make this a brief exterior stop.",
      "ar": "في أيام المباريات استخدم البوابة المطبوعة على التذكرة واترك وقتًا للوصول إلى المدرج. وخارج الفعاليات اكتف بتوقف قصير أمام الملعب."
    },
    "question": {
      "en": "Where should I meet friends before a match?",
      "ar": "أين ألتقي أصدقائي قبل المباراة؟"
    },
    "answer": {
      "en": "Choose a named gate or nearby public landmark and confirm the stand on each ticket before joining the queue.",
      "ar": "اختاروا بوابة معروفة أو معلمًا عامًا قريبًا وطابقوا اسم المدرج على التذاكر قبل الوقوف في الطابور."
    },
    "photoTip": {
      "en": "Photograph the stand frontage before arriving crowds reach the gate. Use the public pavement as your viewpoint.",
      "ar": "صوّر واجهة المدرجات قبل وصول الحشود إلى البوابة ومن الرصيف العام."
    }
  },
  "nearby/al-sadaqua-stadium": {
    "mode": "event",
    "area": "hawalli",
    "advice": {
      "en": "Approach from the Adailiya side according to organizers’ directions. Allow more time on tournament days for security and walking between gates.",
      "ar": "اقترب من جهة العديلية وفق إرشادات المنظمين. واترك وقتًا إضافيًا في أيام البطولات للتفتيش والمشي بين البوابات."
    },
    "question": {
      "en": "Can I rely on the general gate if my ticket names another one?",
      "ar": "هل أتوجه إلى المدخل العام إذا ذكرت تذكرتي بوابة أخرى؟"
    },
    "answer": {
      "en": "Use the gate on the ticket for the fixture. Save its name for your driver and for the return meeting point.",
      "ar": "استخدم البوابة المحددة على تذكرة المباراة. واحفظ اسمها للسائق ولنقطة اللقاء بعد الخروج."
    },
    "photoTip": {
      "en": "Use the stand frontage as the subject from a public point outside the security queue.",
      "ar": "اجعل واجهة المدرجات موضوع الصورة من نقطة عامة خارج طابور التفتيش."
    }
  },
  "nearby/international-fair": {
    "mode": "event",
    "area": "mishref",
    "advice": {
      "en": "Allow 60–120 minutes for a focused visit to one event. Write down the hall number before leaving and leave time to cross the grounds.",
      "ar": "خصص ٦٠–١٢٠ دقيقة لزيارة فعالية واحدة. دوّن رقم القاعة قبل الانطلاق واترك وقتًا لعبور أرض المعارض."
    },
    "question": {
      "en": "Do the office hours tell me when my exhibition opens?",
      "ar": "هل ساعات المكتب هي مواعيد فتح المعرض؟"
    },
    "answer": {
      "en": "Follow the event listing and hall number for visitors. The office timetable is for contacting the fair company.",
      "ar": "اعتمد صفحة الفعالية ورقم القاعة لمواعيد الزوار. أما ساعات المكتب فتخص التواصل مع شركة المعرض."
    },
    "photoTip": {
      "en": "Include the hall number in the exterior photo so the image also helps identify the entrance after the event.",
      "ar": "أظهر رقم القاعة في الصورة الخارجية لتساعد الصورة على تحديد المدخل بعد الفعالية."
    }
  }
};

const published: Record<string, { hours?: Localized; fee?: Localized; url: string }> = {
  'nearby/marina-mall': {
    hours: l('Retailers 10:00–22:00 on weekdays and 10:00–23:00 on weekends. Cinema 12:00–00:00.', 'المتاجر ١٠:٠٠–٢٢:٠٠ في أيام الأسبوع و١٠:٠٠–٢٣:٠٠ في عطلة نهاية الأسبوع. السينما ١٢:٠٠–٠٠:٠٠.'),
    url: 'https://www.marinaworld.com.kw/opening-hours'
  },
  'nearby/the-avenues': {
    hours: l('The mall publishes 10:00–23:00. Use each venue’s listing for individual hours.', 'ينشر المجمع مواعيد ١٠:٠٠–٢٣:٠٠. راجع صفحة المرفق الذي تقصده لساعاته الخاصة.'),
    url: 'https://the-avenues.com/kuwait/en'
  },
  'nearby/abdullah-al-salem-cultural-centre': {
    hours: l('Choose an available date and session in the centre’s booking calendar.', 'اختر تاريخًا وفترة متاحين في تقويم الحجز الخاص بالمركز.'),
    fee: l('Select the date first, then review the ticket types and prices in the official booking portal.', 'اختر التاريخ أولًا ثم راجع فئات التذاكر وأسعارها في منصة الحجز الرسمية.'),
    url: 'https://booking.ascckw.com/'
  },
  'nearby/al-salam-palace': {
    hours: l('Reserve a scheduled tour online at least 24 hours in advance.', 'احجز جولة في موعد محدد عبر الإنترنت قبل الزيارة بما لا يقل عن ٢٤ ساعة.'),
    fee: l('The museum applies a unified ticket price from age 12. Use the official tour booking to see the applicable charge.', 'يوحد المتحف سعر التذكرة للزوار من سن ١٢ عامًا. راجع حجز الجولة الرسمي لمعرفة الرسوم.'),
    url: 'https://aspm.com.kw/ar/faqs/'
  },
  'nearby/mirror-house': {
    hours: l('Visits are by confirmed appointment. Send your request at least 24 hours ahead.', 'تتم الزيارة بموعد مؤكد. أرسل طلبك قبلها بما لا يقل عن ٢٤ ساعة.'),
    fee: l('Use the current reservation instructions and agreed payment details for your group.', 'اتبع تعليمات الحجز الحالية وتفاصيل الدفع المتفق عليها لمجموعتك.'),
    url: 'https://www.mirrorhouseq8.com/frequently-asked-questions/'
  },
  'nearby/scientific-center': {
    hours: l('Choose a visit date and, for IMAX, a screening time in the ticket system.', 'اختر تاريخ الزيارة، وحدد وقت العرض في منصة التذاكر إذا كنت تقصد آيماكس.'),
    fee: l('The official IMAX booking lists KWD 3.50 for an adult IMAX 3D ticket. Aquarium and other attractions use their own ticket categories.', 'تعرض منصة آيماكس الرسمية ٣٫٥٠ دنانير كويتية لتذكرة البالغ لعرض ثلاثي الأبعاد. للأكواريوم والأنشطة الأخرى فئات تذاكر مستقلة.'),
    url: 'https://services.tsck.org.kw/imax/en/default.aspx'
  }
};
export function getLandmarkVisit(slug: string) {
  const plan = plans[slug];
  if (!plan) return undefined;
  return { ...plan, ...access[plan.mode], ...published[slug], lodging: lodging[plan.area] };
}
