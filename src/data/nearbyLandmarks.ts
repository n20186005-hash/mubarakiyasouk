import type { GuidePage } from './guidePages';

type Localized = { ar: string; en: string };
interface Landmark {
  slug: string;
  name: Localized;
  address: Localized;
  intro: Localized;
  transport: Localized;
  view: Localized;
  file?: string;
  source?: string;
  credit?: string;
  info: string;
  operator?: Localized;
  timing?: Localized;
  context: Localized;
  contextSource: string;
  walk: Localized[];
  question: Localized;
  answer: Localized;
}

const landmarks: Landmark[] = [
  {
    "slug": "nearby/kuwait-towers",
    "name": {
      "en": "Kuwait Towers",
      "ar": "أبراج الكويت"
    },
    "address": {
      "en": "Arabian Gulf Street, Sharq",
      "ar": "شارع الخليج العربي، شرق"
    },
    "intro": {
      "en": "The blue spheres mark Kuwait City's waterfront. The main tower contains a viewing level.",
      "ar": "تحدد الكرات الزرقاء ملامح الواجهة البحرية لمدينة الكويت، ويضم البرج الرئيسي منصة مشاهدة."
    },
    "transport": {
      "en": "Use the tower entrance for the viewing level, or continue along the waterfront for the exterior.",
      "ar": "استخدم مدخل البرج للصعود إلى منصة المشاهدة، أو واصل السير على الواجهة البحرية لمشاهدة الأبراج من الخارج."
    },
    "view": {
      "en": "Walk back from the base until all three towers fit in one frame.",
      "ar": "ابتعد عن القاعدة حتى تظهر الأبراج الثلاثة في إطار واحد."
    },
    "file": "Kuwait_towers.jpg",
    "credit": "Mikael Lindmark",
    "info": "https://www.kuwait-towers.com/",
    "context": {
      "en": "The public visitor facilities were entrusted to Touristic Enterprises Company in 1979. The cluster was designed around Kuwait’s water-storage needs, and its patterned spheres became a waterfront landmark.",
      "ar": "أُسندت إدارة مرافق الزوار إلى شركة المشروعات السياحية عام ١٩٧٩. وصُممت مجموعة الأبراج لتلبية احتياجات الكويت لتخزين المياه، ثم أصبحت كراتها المزخرفة معلمًا على الساحل."
    },
    "walk": [
      {
        "en": "Start on the Gulf Road promenade for a full view of the three towers, then follow the site entrance signs toward the main tower.",
        "ar": "ابدأ من ممشى شارع الخليج لرؤية الأبراج الثلاثة كاملة، ثم اتبع لوحات المدخل نحو البرج الرئيسي."
      },
      {
        "en": "From farther down the promenade, frame the spaces between the spheres as well as the columns.",
        "ar": "ابتعد على الممشى قليلًا لتظهر الفراغات بين الكرات والأعمدة في الصورة."
      }
    ],
    "question": {
      "en": "Can I visit without going up?",
      "ar": "هل أستطيع الزيارة دون الصعود؟"
    },
    "answer": {
      "en": "Yes. Use the public waterfront for the exterior view. Check the attraction’s admission details separately if you want to enter the viewing tower.",
      "ar": "نعم، يمكنك مشاهدة الأبراج من الواجهة البحرية العامة. راجع تفاصيل الدخول إذا أردت الصعود إلى برج المشاهدة."
    },
    "contextSource": "https://s3.amazonaws.com/media.archnet.org/system/publications/contents/213/original/FLS0217.pdf"
  },
  {
    "slug": "nearby/al-shaheed-park",
    "name": {
      "en": "Al Shaheed Park",
      "ar": "حديقة الشهيد"
    },
    "address": {
      "en": "Soor Street, Kuwait City",
      "ar": "شارع السور، مدينة الكويت"
    },
    "intro": {
      "en": "Paths, gardens and memorial elements run along the edge of the city center.",
      "ar": "تمتد المسارات والحدائق والعناصر التذكارية على طرف وسط المدينة."
    },
    "transport": {
      "en": "Choose a Soor Street park entrance and start with a short shaded loop before adding a longer walk.",
      "ar": "اختر مدخلا للحديقة من شارع السور وابدأ بجولة قصيرة في الظل قبل تمديد المسار."
    },
    "view": {
      "en": "Look back from an open garden path to frame the towers above the planting.",
      "ar": "انظر إلى الخلف من مسار مفتوح لتصوير الأبراج فوق المساحات المزروعة."
    },
    "file": "Shaheed_Park.jpg",
    "credit": "WanderRosie",
    "info": "https://alshaheedpark.kw/en/about-us/",
    "operator": {
      "ar": "شركة إدارة المرافق العمومية للمرحلتين الأولى والثانية",
      "en": "United Facilities Management for phases I and II"
    },
    "timing": {
      "ar": "٥ صباحًا إلى منتصف الليل بحسب موقع الحديقة.",
      "en": "5 am to midnight according to the park website."
    },
    "context": {
      "en": "United Facilities Management operates and maintains phases I and II under an agreement with the Amiri Diwan. The park occupies land along the line of the old city wall and brings memorial spaces, galleries and planted paths into one walk.",
      "ar": "تتولى شركة إدارة المرافق العمومية تشغيل المرحلتين الأولى والثانية وصيانتهما بموجب عقد مع الديوان الأميري. وتمتد الحديقة بمحاذاة مسار سور المدينة القديم، وتجمع مساحات تذكارية وقاعات عرض وممرات مزروعة."
    },
    "walk": [
      {
        "en": "Start at the gate nearest your chosen phase and follow its main loop before turning into the museum paths.",
        "ar": "ابدأ من البوابة الأقرب إلى المرحلة التي اخترتها واتبع المسار الرئيسي قبل التوجه إلى ممرات المتاحف."
      },
      {
        "en": "Look for the city skyline above the preserved Al Shaab Gate from an open path.",
        "ar": "ابحث عن زاوية مفتوحة يظهر فيها أفق المدينة فوق بوابة الشعب التاريخية."
      }
    ],
    "question": {
      "en": "Which entrance should I use for a short visit?",
      "ar": "أي مدخل أختار إذا كان وقتي محدودًا؟"
    },
    "answer": {
      "en": "Pick one phase before leaving and set the corresponding gate as your drop-off. Save the second phase for a longer outing.",
      "ar": "اختر مرحلة واحدة قبل الانطلاق وحدد بوابتها نقطةً للنزول. اترك المرحلة الثانية لزيارة أطول."
    },
    "contextSource": "https://ufm.wsisites.net/UFM-Signs-Contract-Al-Shaheed-Park"
  },
  {
    "slug": "nearby/liberation-tower",
    "name": {
      "en": "Liberation Tower",
      "ar": "برج التحرير"
    },
    "address": {
      "en": "Abdullah Al-Salem Street, Kuwait City",
      "ar": "شارع عبدالله السالم، مدينة الكويت"
    },
    "intro": {
      "en": "The telecommunications tower is a prominent vertical marker above the central business district.",
      "ar": "يشكل برج الاتصالات معلما عموديا بارزا فوق الحي التجاري المركزي."
    },
    "transport": {
      "en": "Approach on public sidewalks in the Safat area and plan the stop as an exterior visit.",
      "ar": "اقترب عبر الأرصفة العامة في منطقة الصفاة وخطط لمشاهدة البرج من الخارج."
    },
    "view": {
      "en": "Use a longer view down a street to capture the shaft and its upper decks together.",
      "ar": "اختر منظرا بعيدا على امتداد شارع لتجمع عمود البرج وطوابقه العليا في الصورة."
    },
    "file": "Liberationtower_kuwait.jpg",
    "credit": "Malaiya",
    "info": "https://commons.wikimedia.org/wiki/File:Liberationtower_kuwait.jpg",
    "context": {
      "en": "Kuwait’s Ministry of Communications is responsible for this telecommunications landmark, which officially opened in 1996. Its concrete shaft supports a projecting upper structure that is easiest to read from across a public street.",
      "ar": "تتولى وزارة المواصلات الكويتية شؤون هذا المعلم للاتصالات، الذي افتُتح رسميًا عام ١٩٩٦. ويحمل عموده الخرساني كتلةً علوية بارزة يسهل تمييزها من الرصيف المقابل."
    },
    "walk": [
      {
        "en": "Walk to the Safat area, then stop at an open street corner before approaching the base.",
        "ar": "توجه سيرًا إلى منطقة الصفاة وتوقف عند زاوية شارع مفتوحة قبل الاقتراب من القاعدة."
      },
      {
        "en": "Keep the pavements clear and give yourself enough distance to fit the full tower in the frame.",
        "ar": "اترك الرصيف سالكًا وابتعد بما يكفي لإدخال البرج كاملًا في الإطار."
      }
    ],
    "question": {
      "en": "Can I count on going inside?",
      "ar": "هل أخطط للصعود إلى داخل البرج؟"
    },
    "answer": {
      "en": "Plan a street-level visit and check Ministry announcements for any scheduled public opening before setting aside time for an interior stop.",
      "ar": "خطط لمشاهدة البرج من الشارع، وتابع إعلانات الوزارة عن مواعيد الزيارات العامة قبل تخصيص وقت للدخول."
    },
    "contextSource": "https://www.indiansinkuwait.com/news/print/61971"
  },
  {
    "slug": "nearby/national-assembly-building",
    "name": {
      "en": "Kuwait National Assembly Building",
      "ar": "مبنى مجلس الأمة الكويتي"
    },
    "address": {
      "en": "Arabian Gulf Street, Kuwait City",
      "ar": "شارع الخليج العربي، مدينة الكويت"
    },
    "intro": {
      "en": "Jørn Utzon's waterfront building is recognizable for its sweeping roof over the public-facing portico.",
      "ar": "يُعرف مبنى يورن أوتزون على الواجهة البحرية بسقفه المنحني فوق الرواق المواجه للشارع."
    },
    "transport": {
      "en": "Use the public Gulf Street pavement and respect access control around the parliamentary grounds.",
      "ar": "استخدم الرصيف العام على شارع الخليج والتزم بضوابط الدخول حول مبنى المجلس."
    },
    "view": {
      "en": "View the canopy obliquely to see the roof profile against the colonnade.",
      "ar": "انظر إلى المظلة من زاوية جانبية لترى انحناء السقف مع صف الأعمدة."
    },
    "file": "Kuwait_City_Arabian_Gulf_Street_10.jpg",
    "credit": "Zairon",
    "info": "https://arab-architecture.org/db/building/kuwait-national-assembly-building",
    "context": {
      "en": "Jørn Utzon designed this parliamentary building for Kuwait’s National Assembly. Its waterfront canopy uses a broad curved profile, with the columns below making the span legible as you move along Gulf Road.",
      "ar": "صمم يورن أوتزون هذا المبنى لمجلس الأمة الكويتي. وتتخذ مظلته البحرية انحناءً عريضًا يظهر امتداده بوضوح مع صف الأعمدة عند السير بمحاذاة شارع الخليج."
    },
    "walk": [
      {
        "en": "Use public pavements on Gulf Road.",
        "ar": "استخدم الأرصفة العامة على شارع الخليج."
      },
      {
        "en": "Compare the roof from a head-on position and then from farther to one side, where the curved line reads against the sky.",
        "ar": "شاهد السقف من الأمام أولًا ثم من زاوية جانبية أبعد حيث يظهر خطه المنحني على خلفية السماء."
      }
    ],
    "question": {
      "en": "Is this an exterior or interior stop?",
      "ar": "هل الزيارة خارجية أم داخلية؟"
    },
    "answer": {
      "en": "Use the public street for the architecture stop and follow the instructions at the site for any access or photography restrictions.",
      "ar": "شاهد العمارة من الشارع العام، والتزم بالتعليمات المعلنة بشأن الدخول والتصوير."
    },
    "contextSource": "https://arab-architecture.org/db/building/kuwait-national-assembly-building"
  },
  {
    "slug": "nearby/jaber-cultural-centre",
    "operator": {
      "ar": "مركز الشيخ جابر الأحمد الثقافي",
      "en": "Sheikh Jaber Al-Ahmad Cultural Centre"
    },
    "timing": {
      "ar": "اختر العرض والقاعة وتحقق من موعد الدخول في صفحة الفعالية.",
      "en": "Choose a performance and venue, then check the event listing for admission time."
    },
    "name": {
      "en": "Sheikh Jaber Al-Ahmad Cultural Centre",
      "ar": "مركز الشيخ جابر الأحمد الثقافي"
    },
    "address": {
      "en": "Gulf Road, Shuwaikh",
      "ar": "طريق الخليج، الشويخ"
    },
    "intro": {
      "en": "The cultural centre's faceted shells enclose Kuwait's major performance venues.",
      "ar": "تحيط الواجهات الهندسية متعددة الأوجه بعدد من قاعات العروض الرئيسية في الكويت."
    },
    "transport": {
      "en": "Book for the named venue on your ticket and allow time to cross the plaza from the drop-off.",
      "ar": "احجز للقاعة المحددة في تذكرتك واترك وقتا لعبور الساحة من نقطة النزول."
    },
    "view": {
      "en": "Use the open plaza to compare the patterned shells before a performance.",
      "ar": "استخدم الساحة المفتوحة لمشاهدة اختلاف النقوش على الواجهات قبل العرض."
    },
    "file": "Jacckuwait.jpg",
    "credit": "Tirimy",
    "info": "https://www.jacc-kw.com/plan-your-visit/",
    "context": {
      "en": "The Amiri Diwan’s cultural project opened in 2016. Its performance halls sit in sculptural volumes wrapped in geometric screens, so the pattern changes as you cross the plaza.",
      "ar": "افتُتح هذا المشروع الثقافي للديوان الأميري عام ٢٠١٦. وتقع قاعات العروض داخل كتل نحتية تحيط بها شاشات هندسية تتبدل صورتها أثناء عبور الساحة."
    },
    "walk": [
      {
        "en": "Arrive at the venue named on your ticket.",
        "ar": "توجه إلى القاعة المذكورة في تذكرتك."
      },
      {
        "en": "Before taking your seat, walk along the plaza frontage and frame one hall against the others to show the pattern at two scales.",
        "ar": "وقبل دخولها، امش بمحاذاة الساحة وصوّر إحدى القاعات أمام بقية المباني لإظهار النقوش على مسافتين."
      }
    ],
    "question": {
      "en": "Should I arrive at the main gate or a particular hall?",
      "ar": "هل أتوجه إلى المدخل العام أم إلى قاعة بعينها؟"
    },
    "answer": {
      "en": "Use the venue name and admission instructions on the event listing and ticket. Allow extra time to cross the complex.",
      "ar": "اعتمد اسم القاعة وتعليمات الدخول في صفحة الفعالية والتذكرة، واترك وقتًا لعبور المجمع."
    },
    "contextSource": "https://e.gov.kw/sites/kgoenglish/Pages/ApplicationPages/NewsDetail.aspx?nid=282809"
  },
  {
    "slug": "nearby/abdullah-al-salem-cultural-centre",
    "name": {
      "en": "Sheikh Abdullah Al Salem Cultural Centre",
      "ar": "مركز الشيخ عبدالله السالم الثقافي"
    },
    "address": {
      "en": "Baghdad Street, Salmiya",
      "ar": "شارع بغداد، السالمية"
    },
    "intro": {
      "en": "The campus brings natural history, science, space and cultural exhibitions together.",
      "ar": "يجمع المجمع معارض التاريخ الطبيعي والعلوم والفضاء والثقافة."
    },
    "transport": {
      "en": "Approach the campus from Baghdad Street in Salmiya and choose your museum at the entrance before starting the visit.",
      "ar": "توجه إلى المجمع من شارع بغداد في السالمية واختر المتحف الذي تريد زيارته عند المدخل."
    },
    "view": {
      "en": "Choose one collection for a short visit and use the courtyard to regroup before moving on.",
      "ar": "اختر مجموعة واحدة للزيارة القصيرة واجعل الفناء نقطة تجمع قبل المتابعة."
    },
    "file": "ASCC_Cultural_Centre_Kw.webp",
    "info": "https://www.ascckw.com/",
    "context": {
      "en": "The complex was commissioned on behalf of the Amiri Diwan. Its separate museum buildings make the campus itself part of the visit, especially when moving from natural history to science or space.",
      "ar": "أُنشئ المجمع بتكليف لصالح الديوان الأميري. وتوزع المتاحف على مبانٍ مستقلة يجعل التنقل بين التاريخ الطبيعي والعلوم والفضاء جزءًا من الزيارة."
    },
    "walk": [
      {
        "en": "Identify your first gallery near the entrance, then move through the campus in one direction.",
        "ar": "حدد صالتك الأولى قرب المدخل، ثم تنقل بين المباني في اتجاه واحد."
      },
      {
        "en": "Use the public exterior approaches for a photo that shows the separation between the buildings.",
        "ar": "التقط صورة من الممرات الخارجية العامة تظهر المساحات الفاصلة بين المباني."
      }
    ],
    "question": {
      "en": "What should I do if I only have time for one museum?",
      "ar": "ماذا أختار إذا كان الوقت يكفي لمتحف واحد؟"
    },
    "answer": {
      "en": "Choose your preferred subject on the centre’s visit information before arrival and go straight to that building.",
      "ar": "اختر الموضوع الذي يهمك من معلومات الزيارة قبل الوصول وتوجه مباشرة إلى المبنى المخصص له."
    },
    "contextSource": "https://www.culturalinnovations.com/sheikh-abdullah-al-salem-cultural-centre"
  },
  {
    "slug": "nearby/dickson-house",
    "name": {
      "en": "Dickson House",
      "ar": "بيت ديكسون"
    },
    "address": {
      "en": "Arabian Gulf Street, Sharq",
      "ar": "شارع الخليج العربي، شرق"
    },
    "intro": {
      "en": "The former British political agency residence preserves a domestic-scale landmark on the Sharq waterfront.",
      "ar": "يشكل مقر الإقامة السابق للوكالة السياسية البريطانية معلما سكنيا تاريخيا على واجهة شرق البحرية."
    },
    "transport": {
      "en": "Approach from the Gulf Street side and check the entrance before combining it with Souq Sharq.",
      "ar": "اقترب من جهة شارع الخليج وتوجه إلى المدخل قبل متابعة الجولة إلى سوق شرق."
    },
    "view": {
      "en": "Contrast the house's low frontage with the larger waterfront buildings around it.",
      "ar": "قارن واجهة البيت المنخفضة بالمباني الأكبر المحيطة به على الساحل."
    },
    "source": "https://www.tripadvisor.com/Attraction_Review-g294003-d7218545-Reviews-Dickson_House_Cultural_Centre-Kuwait_City.html",
    "credit": "Tripadvisor",
    "info": "https://www.tripadvisor.com/Attraction_Review-g294003-d7218545-Reviews-Dickson_House_Cultural_Centre-Kuwait_City.html",
    "context": {
      "en": "The National Council for Culture, Arts and Letters acquired and restored Harold and Violet Dickson’s former residence and converted it into a cultural centre. Its domestic scale and balcony provide a close contrast with the newer buildings along the shore.",
      "ar": "اقتنى المجلس الوطني للثقافة والفنون والآداب منزل هارولد وفيوليت ديكسون السابق ورممه وحوله إلى مركز ثقافي. ويختلف حجمه السكني وشرفته عن كتل المباني الأحدث الممتدة على الساحل."
    },
    "walk": [
      {
        "en": "Start on the public pavement, read the cultural-centre sign and compare the balcony and ground-floor openings.",
        "ar": "ابدأ من الرصيف العام واقرأ لوحة المركز وقارن الشرفة بفتحات الطابق الأرضي."
      },
      {
        "en": "Continue toward the Sharq waterfront only after checking the available pedestrian crossings.",
        "ar": "ثم تابع نحو واجهة شرق البحرية عبر معابر المشاة المتاحة."
      }
    ],
    "question": {
      "en": "How should I pair the house with other stops?",
      "ar": "كيف أجمع زيارة البيت مع معالم أخرى؟"
    },
    "answer": {
      "en": "Pair it with the maritime museum or Souq Sharq. If the house is closed, keep the exterior stop brief and use the remaining time on the waterfront.",
      "ar": "اجمعه مع المتحف البحري أو سوق شرق. وإذا كان البيت مغلقًا، اختصر مشاهدة الواجهة واقضِ بقية الوقت على الساحل."
    },
    "contextSource": "https://www.kuna.net.kw/en/News?newsId=2685113"
  },
  {
    "slug": "nearby/museum-modern-art",
    "operator": {
      "ar": "المجلس الوطني للثقافة والفنون والآداب",
      "en": "National Council for Culture, Arts and Letters"
    },
    "name": {
      "en": "Museum of Modern Art",
      "ar": "متحف الفن الحديث"
    },
    "address": {
      "en": "Arabian Gulf Street, Sharq",
      "ar": "شارع الخليج العربي، شرق"
    },
    "intro": {
      "en": "The museum houses modern art in a former school building near the maritime museum.",
      "ar": "يعرض المتحف الفن الحديث داخل مبنى مدرسة سابقة قرب المتحف البحري."
    },
    "transport": {
      "en": "Use the museum entrance opposite Souq Sharq and keep time for the courtyard between galleries.",
      "ar": "استخدم مدخل المتحف المقابل لسوق شرق واترك وقتا للتوقف في الفناء بين القاعات."
    },
    "view": {
      "en": "Look at how the old school corridors shape the sequence of exhibition rooms.",
      "ar": "لاحظ كيف تحدد ممرات المدرسة القديمة ترتيب قاعات العرض."
    },
    "source": "https://www.bestofkuwait.com/places-to-visit/attractions/museum-of-modern-art-sharq",
    "credit": "Best of Kuwait",
    "info": "https://www.nccal.gov.kw/pages/monumentsandmuseums/%D9%85%D8%AA%D8%AD%D9%81-%D8%A7%D9%84%D9%81%D9%86-%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB",
    "context": {
      "en": "The National Council for Culture, Arts and Letters presents modern art in the former Sharq school. The classroom-sized spaces and repeated arches reveal the building’s earlier use.",
      "ar": "يعرض المجلس الوطني للثقافة والفنون والآداب الفن الحديث في مدرسة الشرقية السابقة. وتوضح القاعات بحجم الفصول والأقواس المتكررة وظيفة المبنى الأولى."
    },
    "walk": [
      {
        "en": "Look at the entrance from the public approach before visiting the galleries.",
        "ar": "تأمل المدخل من الطريق العام قبل زيارة صالات العرض."
      },
      {
        "en": "Then compare the scale of the rooms with the courtyard where public access is available.",
        "ar": "ثم قارن حجم الغرف بالفناء في الأجزاء المفتوحة للزوار."
      }
    ],
    "question": {
      "en": "What can I see if the gallery is closed?",
      "ar": "ماذا أشاهد إذا كانت صالات العرض مغلقة؟"
    },
    "answer": {
      "en": "Spend a few minutes on the old school frontage and continue to the maritime museum area or the public Sharq waterfront.",
      "ar": "تأمل واجهة المدرسة القديمة لدقائق وتابع إلى منطقة المتحف البحري أو واجهة شرق البحرية العامة."
    },
    "contextSource": "https://www.nccal.gov.kw/en/museums"
  },
  {
    "slug": "nearby/maritime-museum",
    "name": {
      "en": "Kuwait Maritime Museum",
      "ar": "المتحف البحري"
    },
    "address": {
      "en": "Arabian Gulf Street, Sharq",
      "ar": "شارع الخليج العربي، شرق"
    },
    "intro": {
      "en": "The maritime museum connects wooden vessels, pearl diving and Kuwait's trading history.",
      "ar": "يربط المتحف البحري بين السفن الخشبية والغوص على اللؤلؤ وتاريخ التجارة الكويتية."
    },
    "transport": {
      "en": "Find the museum opposite the Souq Sharq area and begin with the vessels near the frontage.",
      "ar": "توجه إلى المتحف في الجهة المقابلة لمنطقة سوق شرق وابدأ بالسفن عند الواجهة."
    },
    "view": {
      "en": "Compare the shape of the hulls before looking at tools and models inside.",
      "ar": "قارن أشكال هياكل السفن قبل مشاهدة الأدوات والنماذج في الداخل."
    },
    "file": "Marinetimemuseum.jpg",
    "credit": "Kuwaitsoccer",
    "info": "https://www.nccal.gov.kw/en/museums",
    "context": {
      "en": "The National Council for Culture, Arts and Letters lists this museum among Kuwait’s museums. The wooden vessels and navigation objects help explain how trade and pearling shaped the port.",
      "ar": "يدرج المجلس الوطني للثقافة والفنون والآداب المتحف ضمن متاحف الكويت. وتوضح السفن الخشبية وأدوات الملاحة أثر التجارة والغوص على اللؤلؤ في نشأة الميناء."
    },
    "walk": [
      {
        "en": "Begin with the vessels at the frontage, then look for tools connected to boatbuilding in the exhibits.",
        "ar": "ابدأ بالسفن عند الواجهة وابحث في المعروضات عن أدوات بناء السفن."
      },
      {
        "en": "Take a side-on photo of a hull to capture the sweep from bow to stern.",
        "ar": "وصوّر أحد الهياكل من الجانب لإظهار امتداده من المقدمة إلى المؤخرة."
      }
    ],
    "question": {
      "en": "What should I look at first with children?",
      "ar": "ما أول ما يستحق المشاهدة مع الأطفال؟"
    },
    "answer": {
      "en": "Start with a full-sized vessel and compare its pointed bow with the models and tools inside when the galleries are open.",
      "ar": "ابدأ بسفينة كاملة وقارن مقدمتها المدببة بالنماذج والأدوات في الداخل عندما تكون القاعات مفتوحة."
    },
    "contextSource": "https://www.nccal.gov.kw/en/museums"
  },
  {
    "slug": "nearby/souq-sharq",
    "name": {
      "en": "Souq Sharq",
      "ar": "سوق شرق"
    },
    "address": {
      "en": "Gulf Road, Sharq",
      "ar": "طريق الخليج، شرق"
    },
    "intro": {
      "en": "The modern market sits beside a marina on the Sharq waterfront.",
      "ar": "يقع السوق الحديث إلى جوار مرسى على الواجهة البحرية لمنطقة شرق."
    },
    "transport": {
      "en": "Use the mall entrance for an indoor break and continue to the public marina frontage afterward.",
      "ar": "استخدم مدخل المجمع لاستراحة داخلية ثم تابع إلى الواجهة العامة للمرسى."
    },
    "view": {
      "en": "Frame the boats from the pedestrian side of the basin with the market behind them.",
      "ar": "صوّر القوارب من ممر المشاة عند حوض المرسى واجعل السوق في الخلفية."
    },
    "file": "Souq_Sharq.jpg",
    "credit": "Rizkuwait",
    "info": "https://commons.wikimedia.org/wiki/File:Souq_Sharq.jpg",
    "context": {
      "en": "Souq Sharq opened in 1998 as a waterfront shopping development. The Ministry of Finance took over after the original concession ended and appointed Wafra under a time-limited management arrangement.",
      "ar": "افتُتح سوق شرق عام ١٩٩٨ كمجمع تجاري ساحلي. وتولت وزارة المالية شؤونه بعد انتهاء العقد الأصلي، وأسندت إدارته إلى وفرة بموجب عقد محدد المدة."
    },
    "walk": [
      {
        "en": "Enter from the city side, cross the shopping concourse and leave time to look back from the marina.",
        "ar": "ادخل من جهة المدينة واعبر ممر التسوق، ثم انظر نحو المجمع من المرسى."
      },
      {
        "en": "Photograph the low roofline and boats together from a public point on the basin.",
        "ar": "صوّر خط السقف المنخفض مع القوارب من نقطة عامة على حافة الحوض."
      }
    ],
    "question": {
      "en": "Where do I go for the waterfront view?",
      "ar": "أين أتوجه لرؤية المرسى؟"
    },
    "answer": {
      "en": "Follow the signs to the marina side of the complex. Use the public walkways around the basin for views of the boats and skyline.",
      "ar": "اتبع اللوحات إلى جهة المرسى من المجمع. استخدم الممرات العامة حول الحوض لمشاهدة القوارب وأفق المدينة."
    },
    "contextSource": "https://timeskuwait.com/wafra-real-estate-to-manage-souq-sharq-for-one-year-for-1-25-mln-dinars/"
  },
  {
    "slug": "nearby/green-island",
    "operator": {
      "ar": "شركة المشروعات السياحية",
      "en": "Touristic Enterprises Company"
    },
    "name": {
      "en": "Green Island",
      "ar": "الجزيرة الخضراء"
    },
    "address": {
      "en": "Arabian Gulf Street, Kuwait City",
      "ar": "شارع الخليج العربي، مدينة الكويت"
    },
    "intro": {
      "en": "The artificial island extends into the Gulf and gives visitors a different angle on the shoreline.",
      "ar": "تمتد الجزيرة الاصطناعية داخل الخليج وتوفر زاوية مختلفة لمشاهدة الساحل."
    },
    "transport": {
      "en": "Arrive at the mainland gate and treat the outer waterfront loop as the main outing.",
      "ar": "توجه إلى البوابة على اليابسة واجعل الجولة الساحلية الخارجية محور الزيارة."
    },
    "view": {
      "en": "Allow time for the city-facing side where the coastline opens out.",
      "ar": "خصص وقتا للجانب المواجه للمدينة حيث يمتد منظر الساحل."
    },
    "file": "Green_Island_Season_Gate_2023.jpg",
    "info": "https://tec.com.kw/news",
    "context": {
      "en": "Touristic Enterprises Company oversees the island’s visitor seasons. The artificial island projects into the Gulf, widening the view back toward Kuwait City as you walk away from the road.",
      "ar": "تشرف شركة المشروعات السياحية على مواسم الزيارة في الجزيرة. وتمتد الجزيرة الاصطناعية داخل الخليج، فتتسع إطلالة مدينة الكويت كلما ابتعدت عن الطريق."
    },
    "walk": [
      {
        "en": "Use the landward entrance, follow the outer path and save the city-facing edge for the last stop.",
        "ar": "ادخل من جهة اليابسة واتبع المسار الخارجي، واترك الحافة المواجهة للمدينة للمحطة الأخيرة."
      },
      {
        "en": "Take the skyline photo from a clear section of the railing.",
        "ar": "التقط صورة الأفق من جزء مفتوح قرب الحاجز."
      }
    ],
    "question": {
      "en": "Is the island a separate visit from the coast road?",
      "ar": "هل تحتاج الجزيرة إلى زيارة مستقلة عن الطريق الساحلي؟"
    },
    "answer": {
      "en": "Allow time for entry and the return walk. Check the season announcement before planning a full loop.",
      "ar": "خصص وقتًا للدخول والمشي ذهابًا وإيابًا، وراجع الإعلان الموسمي قبل التخطيط لدورة كاملة."
    },
    "contextSource": "https://tec.com.kw/news"
  },
  {
    "slug": "nearby/scientific-center",
    "name": {
      "en": "The Scientific Center",
      "ar": "المركز العلمي"
    },
    "address": {
      "en": "Gulf Road, Salmiya",
      "ar": "طريق الخليج، السالمية"
    },
    "intro": {
      "en": "The aquarium and science exhibits sit at the seaward end of Salmiya's waterfront.",
      "ar": "يقع الأكواريوم والمعارض العلمية عند الطرف البحري من واجهة السالمية."
    },
    "transport": {
      "en": "Use the Scientific Center drop-off and pick the aquarium or an activity before walking outside.",
      "ar": "استخدم نقطة النزول عند المركز العلمي واختر الأكواريوم أو أحد الأنشطة قبل التنزه خارج المبنى."
    },
    "view": {
      "en": "Finish on the seafront where the setting connects the visit with the Gulf itself.",
      "ar": "اختتم الزيارة على الواجهة البحرية لتربط ما شاهدته ببيئة الخليج."
    },
    "file": "Kuwait_Scientific_Center.jpg",
    "credit": "Salwa Farwaneh Dameh",
    "info": "https://www.tsck.org.kw/",
    "context": {
      "en": "The Scientific Center opened in 2000 as a Kuwait Foundation for the Advancement of Sciences project. The seaside setting links the aquarium visit to the Gulf beyond the building.",
      "ar": "افتُتح المركز العلمي عام ٢٠٠٠ كمشروع لمؤسسة الكويت للتقدم العلمي. ويربط موقعه الساحلي بين مشاهدة الأحياء المائية في الداخل والخليج خارج المبنى."
    },
    "walk": [
      {
        "en": "Start with the exhibits that match your admission, then take the public waterfront path for a wider view of the complex.",
        "ar": "ابدأ بالمعارض المشمولة في تذكرتك، ثم خذ ممشى الواجهة البحرية العامة لرؤية المجمع على نطاق أوسع."
      },
      {
        "en": "Face back toward the building from the promenade for an exterior photo.",
        "ar": "التقط صورة المبنى من الممشى وأنت تنظر إليه من الخارج."
      }
    ],
    "question": {
      "en": "How do I plan a visit with different ages?",
      "ar": "كيف أخطط لزيارة تناسب أعمارًا مختلفة؟"
    },
    "answer": {
      "en": "Choose one main attraction together, such as the aquarium, then leave time for a waterfront break before a second activity.",
      "ar": "اتفقوا على نشاط رئيسي مثل الأكواريوم، ثم خصصوا وقتًا لاستراحة على الواجهة البحرية قبل نشاط ثانٍ."
    },
    "contextSource": "https://www.gckuwait.com/designing-the-future-gulf-consult-and-cambridgeseven-celebrate-scientific-center-new-extension-opening/"
  },
  {
    "slug": "nearby/marina-mall",
    "name": {
      "en": "Marina Mall",
      "ar": "مارينا مول"
    },
    "address": {
      "en": "Salem Al Mubarak Street, Salmiya",
      "ar": "شارع سالم المبارك، السالمية"
    },
    "intro": {
      "en": "The Salmiya mall is linked to a waterfront dining and promenade area.",
      "ar": "يرتبط المجمع في السالمية بمنطقة مطاعم وممشى على الواجهة البحرية."
    },
    "transport": {
      "en": "Enter on the city side for shopping and follow the signed crossing to the waterfront.",
      "ar": "ادخل من جهة المدينة للتسوق واتبع إرشادات العبور إلى الواجهة البحرية."
    },
    "view": {
      "en": "Use the marina-side walk for a separate view of boats and the bay.",
      "ar": "استخدم ممشى المرسى لمشاهدة القوارب والخليج من زاوية أخرى."
    },
    "file": "The_Marina_Mall.jpg",
    "credit": "RADIUS26",
    "info": "https://commons.wikimedia.org/wiki/File:The_Marina_Mall.jpg",
    "context": {
      "en": "United Real Estate Company owns Marina World, which includes Marina Mall and the waterfront crescent. The mall, dining frontage and yacht basin form different parts of the same development.",
      "ar": "تملك شركة العقارات المتحدة مشروع مارينا وورلد الذي يضم مارينا مول والهلال البحري. ويجمع المشروع بين المجمع التجاري وواجهة المطاعم وحوض اليخوت."
    },
    "walk": [
      {
        "en": "Use the mall as an indoor starting point and follow the signed pedestrian connection toward the crescent.",
        "ar": "ابدأ داخل المجمع واتبع لوحات معبر المشاة نحو الهلال البحري."
      },
      {
        "en": "At the water, frame the curved frontage from the opposite side of the basin.",
        "ar": "وعند الماء التقط صورة للواجهة المنحنية من الجانب المقابل للحوض."
      }
    ],
    "question": {
      "en": "Can I visit just the waterfront?",
      "ar": "هل يمكنني زيارة الواجهة البحرية وحدها؟"
    },
    "answer": {
      "en": "Yes. Set Marina Crescent as your destination if you are meeting someone on the waterfront. Use Marina Mall for an indoor meeting point.",
      "ar": "نعم. حدد مارينا كريسنت وجهةً إذا كان موعدك على الواجهة البحرية، واختر مارينا مول إذا أردت الالتقاء داخل المجمع."
    },
    "contextSource": "https://www.marinaworld.com.kw/about"
  },
  {
    "slug": "nearby/al-hamra-tower",
    "name": {
      "en": "Al Hamra Tower",
      "ar": "برج الحمراء"
    },
    "address": {
      "en": "Al Shuhada Street, Sharq",
      "ar": "شارع الشهداء، شرق"
    },
    "intro": {
      "en": "The tower's carved silhouette and stone-clad side stand out in the city's commercial district.",
      "ar": "تبرز هيئة البرج المنحوتة وواجهته الحجرية في الحي التجاري بالمدينة."
    },
    "transport": {
      "en": "Approach from Al Shuhada Street and use the public commercial entrance if stopping indoors.",
      "ar": "اقترب من شارع الشهداء واستخدم المدخل التجاري العام إذا أردت التوقف في الداخل."
    },
    "view": {
      "en": "Walk to a corner across the street to compare the curved cut with the glass elevation.",
      "ar": "توجه إلى زاوية في الجهة المقابلة لمقارنة انحناء البرج بواجهته الزجاجية."
    },
    "file": "Al-Hamra-Tower-night-001.jpg",
    "info": "https://commons.wikimedia.org/wiki/File:Al-Hamra-Tower-night-001.jpg",
    "context": {
      "en": "Al Hamra Real Estate Company commissioned the tower designed by SOM. Its twisted mass wraps a protected stone side around the tower, with a different expression on the glazed faces.",
      "ar": "كلفت شركة الحمراء العقارية مكتب إس أو إم بتصميم البرج. ويلتف جسمه حول واجهة حجرية محمية تختلف في مظهرها عن الواجهات الزجاجية."
    },
    "walk": [
      {
        "en": "Start on Al Shuhada Street and walk to a second public corner.",
        "ar": "ابدأ من شارع الشهداء ثم انتقل إلى زاوية عامة ثانية."
      },
      {
        "en": "Comparing the two perspectives makes the rotation much easier to see than standing at the entrance.",
        "ar": "وتوضح مقارنة المنظورين التفاف البرج أكثر من الوقوف عند المدخل مباشرة."
      }
    ],
    "question": {
      "en": "Where can I see the twist most clearly?",
      "ar": "أين يظهر التفاف البرج بوضوح؟"
    },
    "answer": {
      "en": "Choose an open public corner far enough away to keep both the top and the stone edge in view.",
      "ar": "اختر زاوية عامة مفتوحة تبعد بما يكفي لإظهار قمة البرج والحافة الحجرية معًا."
    },
    "contextSource": "https://www.som.com/projects/al-hamra-tower/"
  },
  {
    "slug": "nearby/national-library",
    "operator": {
      "ar": "مكتبة الكويت الوطنية التابعة للمجلس الوطني للثقافة والفنون والآداب",
      "en": "National Library of Kuwait, affiliated with the National Council for Culture, Arts and Letters"
    },
    "name": {
      "en": "National Library of Kuwait",
      "ar": "مكتبة الكويت الوطنية"
    },
    "address": {
      "en": "Arabian Gulf Street, Kuwait City",
      "ar": "شارع الخليج العربي، مدينة الكويت"
    },
    "intro": {
      "en": "The national library preserves Kuwait's published and documentary heritage.",
      "ar": "تحفظ المكتبة الوطنية التراث الكويتي المنشور والوثائقي."
    },
    "transport": {
      "en": "Enter from Gulf Street and speak to the library desk about reading-room access before settling in.",
      "ar": "ادخل من شارع الخليج واسأل مكتب الاستقبال عن استخدام قاعة القراءة."
    },
    "view": {
      "en": "Combine a brief architectural stop here with a longer museum visit farther along the coast.",
      "ar": "اجمع بين مشاهدة مبنى المكتبة وزيارة أطول لأحد المتاحف على الساحل."
    },
    "source": "https://248am.com/mark/kuwait/inside-the-kuwait-national-library/",
    "credit": "2:48AM",
    "info": "https://nlk.gov.kw/",
    "context": {
      "en": "The National Library of Kuwait is affiliated with the National Council for Culture, Arts and Letters. Its collection and deposit responsibilities give the waterfront building a continuing role in preserving Kuwait’s publications.",
      "ar": "تتبع مكتبة الكويت الوطنية المجلس الوطني للثقافة والفنون والآداب. ويمنحها جمع المطبوعات والإيداع القانوني دورًا متواصلًا في حفظ النشر الكويتي."
    },
    "walk": [
      {
        "en": "Start at the main entrance and ask at the desk which reading spaces suit your visit.",
        "ar": "ابدأ من المدخل الرئيسي واسأل مكتب الاستقبال عن قاعات القراءة المناسبة لزيارتك."
      },
      {
        "en": "For an exterior photo, step back on the public approach and frame the entrance as a whole.",
        "ar": "وللتصوير الخارجي تراجع على الممر العام لتظهر الواجهة كاملة."
      }
    ],
    "question": {
      "en": "Can I go straight to a reading room?",
      "ar": "هل يمكنني التوجه مباشرة إلى قاعة قراءة؟"
    },
    "answer": {
      "en": "Check with the entrance desk about the collection or reading space you need and follow the library’s visitor procedures.",
      "ar": "اسأل مكتب الاستقبال عن المجموعة أو قاعة القراءة التي تقصدها واتبع إجراءات استقبال الزوار."
    },
    "contextSource": "https://www.nccal.gov.kw/en/laws-decrees-and-executive-regulations"
  },
  {
    "slug": "nearby/al-salam-palace",
    "name": {
      "en": "Al Salam Palace Museum",
      "ar": "متحف قصر السلام"
    },
    "address": {
      "en": "Shuwaikh, Kuwait City",
      "ar": "الشويخ، مدينة الكويت"
    },
    "intro": {
      "en": "The former palace is a museum of Kuwaiti history presented through its rooms and collections.",
      "ar": "يعرض القصر السابق تاريخ الكويت من خلال غرفه ومجموعاته المتحفية."
    },
    "transport": {
      "en": "Use the museum's named entrance in Shuwaikh and arrange the visit around its admission process.",
      "ar": "استخدم مدخل المتحف المحدد في الشويخ ونظم الزيارة وفق إجراءات الدخول."
    },
    "view": {
      "en": "Look at the room settings as well as the objects to see how the palace frames the chronology.",
      "ar": "تأمل ترتيب الغرف إلى جانب القطع المعروضة لفهم التسلسل التاريخي الذي يقدمه القصر."
    },
    "file": "Al_Salam_palace-museum.jpg",
    "credit": "Indian Fact Finder",
    "info": "https://commons.wikimedia.org/wiki/File:Al_Salam_palace-museum.jpg",
    "context": {
      "en": "The Amiri Diwan led the restoration of Al Salam Palace and its conversion into a museum. The restored rooms now provide the setting for a chronological account of Kuwait’s rulers and history.",
      "ar": "أشرف الديوان الأميري على ترميم قصر السلام وتحويله إلى متحف. وتحتضن قاعاته المرممة عرضًا زمنيًا لتاريخ الكويت وحكامها."
    },
    "walk": [
      {
        "en": "Follow the museum’s admission instructions, then take the exhibition in its intended order.",
        "ar": "اتبع تعليمات دخول المتحف ثم زر القاعات حسب تسلسل العرض."
      },
      {
        "en": "Pause at an allowed viewpoint on the approach to capture the palace frontage rather than photographing without permission inside.",
        "ar": "توقف عند نقطة مسموح بها على طريق الدخول لتصوير واجهة القصر، واستأذن قبل التصوير في الداخل."
      }
    ],
    "question": {
      "en": "Should I plan this as a quick walk-in stop?",
      "ar": "هل أضع القصر ضمن توقف سريع دون حجز؟"
    },
    "answer": {
      "en": "Use the museum’s own visitor information to arrange entry and allow time for the full sequence of rooms.",
      "ar": "استخدم معلومات الزيارة التي يقدمها المتحف لترتيب الدخول وخصص وقتًا لمتابعة القاعات بتسلسلها."
    },
    "contextSource": "https://aspm.com.kw/en/our-story/"
  },
  {
    "slug": "nearby/tareq-rajab-museum",
    "name": {
      "en": "Tareq Rajab Museum",
      "ar": "متحف طارق رجب"
    },
    "address": {
      "en": "Jabriya, Block 12, Street 5",
      "ar": "الجابرية، قطعة 12، شارع 5"
    },
    "intro": {
      "en": "The collection illustrates Islamic arts through objects such as manuscripts, textiles and metalwork.",
      "ar": "تعرض المجموعة الفنون الإسلامية من خلال المخطوطات والمنسوجات والمشغولات المعدنية."
    },
    "transport": {
      "en": "Use the Jabriya address and start with a single material or period rather than rushing the rooms.",
      "ar": "توجه إلى عنوان الجابرية وابدأ بنوع واحد من المواد أو بفترة تاريخية واحدة."
    },
    "view": {
      "en": "Compare inscriptions and finishes on adjacent objects so the craftsmanship stands out.",
      "ar": "قارن النقوش والتشطيبات على القطع المتجاورة لتلاحظ تفاصيل الحرفة."
    },
    "file": "Detail_of_Kashan_lustre_ware._12-13th_century._Tareq_Rajab_Museum.jpg",
    "info": "https://commons.wikimedia.org/wiki/File:Detail_of_Kashan_lustre_ware._12-13th_century._Tareq_Rajab_Museum.jpg",
    "context": {
      "en": "Tareq and Jehan Rajab founded the museum in 1980. Textiles, metalwork and calligraphy are among the objects through which the museum presents Islamic arts at close range.",
      "ar": "أسس طارق وجهان رجب المتحف عام ١٩٨٠. ويعرض المتحف الفنون الإسلامية عن قرب من خلال المنسوجات والمشغولات المعدنية والخط وغيرها."
    },
    "walk": [
      {
        "en": "Choose one material to follow through the rooms.",
        "ar": "اختر مادة واحدة لتتبعها بين القاعات."
      },
      {
        "en": "Look for differences in inscriptions and surface treatment, then ask about photography before using a camera.",
        "ar": "لاحظ اختلاف النقوش ومعالجة الأسطح، واسأل عن التصوير قبل استخدام الكاميرا."
      }
    ],
    "question": {
      "en": "Which address should I use for the collections visit?",
      "ar": "أي عنوان أستخدم لزيارة المجموعات؟"
    },
    "answer": {
      "en": "Use the Jabriya address listed for the Tareq Rajab Museum. Check the museum’s own listing if your plan is specifically to visit its calligraphy museum.",
      "ar": "استخدم عنوان متحف طارق رجب في الجابرية. وإذا كنت تقصد متحف الخط تحديدًا فراجع عنوانه في موقع المتحف."
    },
    "contextSource": "https://trmkt.org/trm/"
  },
  {
    "slug": "nearby/mirror-house",
    "name": {
      "en": "Mirror House",
      "ar": "بيت المرايا"
    },
    "address": {
      "en": "Qadsiya, Block 9, Street 94, House 17",
      "ar": "القادسية، قطعة 9، شارع 94، منزل 17"
    },
    "intro": {
      "en": "Lidia Al Qattan turned domestic rooms into immersive mosaics of cut mirror.",
      "ar": "حولت ليديا القطان غرف المنزل إلى فضاءات فنية مغطاة بفسيفساء المرايا."
    },
    "transport": {
      "en": "Arrange entry with the house before traveling to the residential street in Qadsiya.",
      "ar": "رتب موعد الدخول مع البيت قبل التوجه إلى الشارع السكني في القادسية."
    },
    "view": {
      "en": "Observe how reflected light changes between rooms and ask before taking photographs.",
      "ar": "لاحظ تغير انعكاسات الضوء من غرفة إلى أخرى واستأذن قبل التصوير."
    },
    "source": "https://kameraprojects.myportfolio.com/golden-age-circus-kuwait-march-2018-1",
    "credit": "Karen McConnachie",
    "info": "https://www.mirrorhouseq8.com/about-us/",
    "context": {
      "en": "The house was transformed by artist Lidia Al Qattan, who used mirror fragments to turn domestic rooms and exterior walls into a continuous artwork. The house’s own visit channel handles tour arrangements.",
      "ar": "حولت الفنانة ليديا القطان المنزل باستخدام قطع المرايا إلى عمل فني يمتد بين الغرف والجدران الخارجية. ويتولى بيت المرايا ترتيب الزيارات عبر قنواته الخاصة."
    },
    "walk": [
      {
        "en": "Begin at the booked meeting point in Qadsiya and follow the guided sequence through the rooms.",
        "ar": "ابدأ من نقطة اللقاء المحددة في القادسية واتبع جولة الغرف حسب ترتيبها."
      },
      {
        "en": "Compare how light shifts as you change your angle to the mirrored surfaces.",
        "ar": "وقارن انعكاس الضوء عند تغيير زاوية النظر إلى أسطح المرايا."
      }
    ],
    "question": {
      "en": "Do I need to contact the house first?",
      "ar": "هل يلزم التواصل مع البيت مسبقًا؟"
    },
    "answer": {
      "en": "Arrange your visit directly with the Mirror House before travelling to its residential street.",
      "ar": "رتب الزيارة مباشرة مع بيت المرايا قبل التوجه إلى الشارع السكني."
    },
    "contextSource": "https://www.mirrorhouseq8.com/about-us/"
  },
  {
    "slug": "nearby/bait-al-othman",
    "name": {
      "en": "Bait Al Othman Museum",
      "ar": "متحف بيت العثمان"
    },
    "address": {
      "en": "Abdullah Al Othman Street, Hawally",
      "ar": "شارع عبدالله العثمان، حولي"
    },
    "intro": {
      "en": "The museum uses a historic house to display material associated with everyday Kuwaiti life.",
      "ar": "يعرض المتحف مقتنيات من الحياة اليومية الكويتية داخل بيت تاريخي."
    },
    "transport": {
      "en": "Approach from Abdullah Al Othman Street and leave time to move between the house's exhibits.",
      "ar": "توجه من شارع عبدالله العثمان واترك وقتا للتنقل بين معروضات البيت."
    },
    "view": {
      "en": "Pay attention to doorways and domestic objects before heading into the next room.",
      "ar": "لاحظ المداخل والأدوات المنزلية قبل الانتقال إلى الغرفة التالية."
    },
    "source": "https://www.aljarida.com/articles/1518969945210490900",
    "credit": "Al Jarida",
    "info": "https://www.aljarida.com/articles/1518969945210490900",
    "context": {
      "en": "The Al-Othman estate management committee has a cultural partnership with the National Council for Culture, Arts and Letters. The museum uses the house’s rooms and courtyards to present Kuwaiti life before oil.",
      "ar": "ترتبط لجنة إدارة وتطوير تركة عبدالله عبداللطيف العثمان بشراكة ثقافية مع المجلس الوطني للثقافة والفنون والآداب. ويعرض المتحف الحياة الكويتية قبل النفط داخل غرف البيت وأفنيته."
    },
    "walk": [
      {
        "en": "Follow the circulation from the street entrance through the domestic spaces.",
        "ar": "اتبع المسار من مدخل الشارع عبر مساحات البيت."
      },
      {
        "en": "Watch for the transition from the bright courtyard to the smaller rooms, and ask before photographing exhibits.",
        "ar": "لاحظ الانتقال من الفناء المضيء إلى الغرف الأصغر، واستأذن قبل تصوير المعروضات."
      }
    ],
    "question": {
      "en": "What is a good focus for a short visit?",
      "ar": "على ماذا أركز في زيارة قصيرة؟"
    },
    "answer": {
      "en": "Pick the domestic-life displays and compare the tools with the room layouts before continuing to another gallery.",
      "ar": "ابدأ بمعروضات الحياة المنزلية وقارن الأدوات بتوزيع الغرف قبل الانتقال إلى صالة أخرى."
    },
    "contextSource": "https://www.e.gov.kw/sites/kgoEnglish/Pages/ApplicationPages/NewsDetail.aspx?nid=34655999"
  },
  {
    "slug": "nearby/the-avenues",
    "name": {
      "en": "The Avenues",
      "ar": "الأفنيوز"
    },
    "address": {
      "en": "Al Rai, Kuwait",
      "ar": "الري، الكويت"
    },
    "intro": {
      "en": "The shopping complex is organized into large themed districts, including street-like interior spaces.",
      "ar": "يتألف المجمع التجاري من أحياء داخلية واسعة بينها مساحات تشبه الشوارع."
    },
    "transport": {
      "en": "Pick an entrance close to the district you want and save its name for the return journey.",
      "ar": "اختر مدخلا قريبا من الحي الذي تقصده واحفظ اسمه عند العودة."
    },
    "view": {
      "en": "Walk through Grand Avenue to see how the overhead glazing makes the interior feel like a street.",
      "ar": "تمش في غراند أفنيو لترى كيف يضفي السقف الزجاجي طابع الشارع على المساحة الداخلية."
    },
    "file": "The_Avenues_Kuwait.jpg",
    "info": "https://www.the-avenues.com/kuwait/",
    "context": {
      "en": "Mabanee developed and manages The Avenues. Its expansion into multiple districts gives each stretch a different appearance, from the broad Grand Avenue to narrower themed passages.",
      "ar": "طورت شركة المباني الأفنيوز وتتولى إدارته. وقد أعطى توسعه إلى أحياء متعددة كل جزء طابعًا مختلفًا، من جادة غراند أفنيو الواسعة إلى الممرات ذات التصاميم المتنوعة."
    },
    "walk": [
      {
        "en": "Start in one district and decide on a second before crossing the complex.",
        "ar": "ابدأ في حي واحد وحدد حيًا ثانيًا قبل عبور المجمع."
      },
      {
        "en": "Photograph the glazing from within Grand Avenue and avoid blocking movement at stair landings.",
        "ar": "صوّر السقف الزجاجي من داخل غراند أفنيو مع ترك مساحات الحركة عند السلالم خالية."
      }
    ],
    "question": {
      "en": "What should I save on my phone before entering?",
      "ar": "ماذا أحفظ في هاتفي قبل الدخول؟"
    },
    "answer": {
      "en": "Save the name of your entrance and the district you are aiming for, especially if you parked on site.",
      "ar": "احفظ اسم المدخل والحي الذي تقصده، خصوصًا إذا أوقفت سيارتك داخل المجمع."
    },
    "contextSource": "https://www.mabanee.com/en/projects/kuwait/the-avenues---kuwait"
  },
  {
    "slug": "nearby/360-mall",
    "name": {
      "en": "360 Mall",
      "ar": "مول 360"
    },
    "address": {
      "en": "South Surra, Al Zahra",
      "ar": "جنوب السرة، الزهراء"
    },
    "intro": {
      "en": "The circular mall is an indoor shopping stop in South Surra.",
      "ar": "يشكل المجمع الدائري محطة تسوق داخلية في جنوب السرة."
    },
    "transport": {
      "en": "Choose your entrance according to whether you are heading for shopping, food or an event.",
      "ar": "اختر مدخلك بحسب وجهتك للتسوق أو الطعام أو حضور فعالية."
    },
    "view": {
      "en": "Pause at an upper-level public railing to take in the curves of the atrium.",
      "ar": "توقف عند درابزين عام في طابق علوي لمشاهدة انحناءات البهو."
    },
    "file": "360_Mall_in_Kuwait_City.jpg",
    "credit": "EnGxBaDeR",
    "info": "https://commons.wikimedia.org/wiki/File:360_Mall_in_Kuwait_City.jpg",
    "context": {
      "en": "Tamdeen Group lists 360 Kuwait in its portfolio. The mall takes its identity from a circular plan that is especially apparent at upper-level viewpoints over the atrium.",
      "ar": "تدرج مجموعة التمدين ٣٦٠ الكويت ضمن مشاريعها. ويكتسب المجمع هويته من مخطط دائري يظهر بوضوح من الطوابق العلوية المطلة على البهو."
    },
    "walk": [
      {
        "en": "Choose the entrance closest to your activity, then use the atrium as a reference point on the walk back.",
        "ar": "اختر المدخل الأقرب إلى نشاطك واستخدم البهو علامةً مرجعية عند العودة."
      },
      {
        "en": "At a public railing, frame more than one level to show the curve.",
        "ar": "ومن حاجز عام في طابق علوي صوّر أكثر من مستوى لإظهار الانحناء."
      }
    ],
    "question": {
      "en": "Where is a useful meeting point?",
      "ar": "أين أختار نقطة التقاء يسهل العثور عليها؟"
    },
    "answer": {
      "en": "Agree on the atrium and a particular level before splitting up. For an event, use the venue named on the ticket.",
      "ar": "اتفقوا على البهو وطابق محدد قبل التفرق. وإذا كنتم تقصدون فعالية فاستخدموا اسم القاعة المدون على التذكرة."
    },
    "contextSource": "https://www.tamdeen.com/portfolio/360-mall"
  },
  {
    "slug": "nearby/al-kout-mall",
    "name": {
      "en": "Al Kout Mall",
      "ar": "الكوت مول"
    },
    "address": {
      "en": "Fahaheel waterfront",
      "ar": "واجهة الفحيحيل البحرية"
    },
    "intro": {
      "en": "This Fahaheel destination pairs retail spaces with a waterfront and harbor views.",
      "ar": "تجمع هذه الوجهة في الفحيحيل بين التسوق ومشاهدة الواجهة البحرية والميناء."
    },
    "transport": {
      "en": "Allow for a separate southbound trip and finish the indoor stop with a waterfront walk.",
      "ar": "خصص رحلة مستقلة باتجاه الجنوب وأكمل زيارة المجمع بجولة على الواجهة البحرية."
    },
    "view": {
      "en": "Look out toward the harbor from the public pedestrian edge.",
      "ar": "تمتع بمنظر الميناء من حافة الممشى العام."
    },
    "file": "Al_kout_mall,_fahel,Kuwait.jpg",
    "info": "https://commons.wikimedia.org/wiki/File:Al_kout_mall%2C_fahel%2CKuwait.jpg",
    "context": {
      "en": "Tamdeen Group’s Al Kout development connects shopping in Fahaheel with the harbour setting. The water-facing part explains why the mall works as a longer stop than an indoor shopping visit alone.",
      "ar": "يربط مشروع الكوت التابع لمجموعة التمدين التسوق في الفحيحيل بالميناء. وتوضح الواجهة المائية لماذا يستحق الموقع وقتًا يتجاوز جولة التسوق داخل المجمع."
    },
    "walk": [
      {
        "en": "Start indoors, then finish on the public waterfront.",
        "ar": "ابدأ في الداخل ثم اختتم على الممشى البحري العام."
      },
      {
        "en": "Choose a point along the water where you can see the marina or harbour edge without approaching working areas.",
        "ar": "اختر نقطة تطل على المرسى أو حافة الميناء دون الاقتراب من مناطق العمل."
      }
    ],
    "question": {
      "en": "Is this on the same walking route as Mubarakiya?",
      "ar": "هل يقع الكوت ضمن مسار المشي نفسه في المباركية؟"
    },
    "answer": {
      "en": "Plan a separate trip to Fahaheel and combine the mall with the waterfront once you arrive.",
      "ar": "خصص رحلة مستقلة إلى الفحيحيل، واجمع بين المجمع والواجهة البحرية بعد الوصول."
    },
    "contextSource": "https://www.tamdeen.com/portfolio/al-kout"
  },
  {
    "slug": "nearby/red-fort",
    "name": {
      "en": "Red Fort",
      "ar": "القصر الأحمر"
    },
    "address": {
      "en": "Al Jahra, Kuwait",
      "ar": "الجهراء، الكويت"
    },
    "intro": {
      "en": "The fort's low earthen enclosure is associated with the Battle of Jahra.",
      "ar": "يرتبط السور الترابي المنخفض للقصر بمعركة الجهراء."
    },
    "transport": {
      "en": "Make this a separate trip to Jahra and start at the fort entrance rather than the market district.",
      "ar": "خصص رحلة مستقلة إلى الجهراء وابدأ عند مدخل القصر بعيدًا عن منطقة السوق."
    },
    "view": {
      "en": "Walk along the public edge for an oblique view of the walls and corner towers.",
      "ar": "تمش على الجانب العام لتحصل على منظر جانبي للأسوار وأبراج الزوايا."
    },
    "file": "Qasralahmar.jpg",
    "credit": "Kuwaitsoccer",
    "info": "https://www.nccal.gov.kw/en/museums",
    "context": {
      "en": "The National Council for Culture, Arts and Letters lists the Red Palace among its museums. The low earthen walls and corner towers recall the fort’s role in Jahra and the battle fought there in 1920.",
      "ar": "يدرج المجلس الوطني للثقافة والفنون والآداب القصر الأحمر ضمن متاحفه. وتذكر الأسوار الترابية المنخفضة وأبراج الزوايا بدور الحصن في الجهراء ومعركة عام ١٩٢٠."
    },
    "walk": [
      {
        "en": "Start at the fort entrance and look along two sides of the enclosure from a public point.",
        "ar": "ابدأ عند مدخل القصر وتأمل ضلعين من السور من نقطة عامة."
      },
      {
        "en": "A diagonal view shows the wall texture and the nearest tower together.",
        "ar": "وتجمع الزاوية المائلة بين ملمس الجدار وأقرب برج في صورة واحدة."
      }
    ],
    "question": {
      "en": "How do I fit the fort into a city itinerary?",
      "ar": "كيف أضيف القصر إلى برنامج مدينة الكويت؟"
    },
    "answer": {
      "en": "Make it a separate excursion to Jahra and leave time for the road journey in both directions.",
      "ar": "اجعلها جولة مستقلة إلى الجهراء، وخصص وقتًا للطريق ذهابًا وإيابًا."
    },
    "contextSource": "https://www.nccal.gov.kw/en/museums"
  },
  {
    "slug": "nearby/qurain-martyrs-museum",
    "name": {
      "en": "Al Qurain Martyrs Museum",
      "ar": "متحف شهداء القرين"
    },
    "address": {
      "en": "Al Qurain, Block 4, Street 3",
      "ar": "القرين، قطعة 4، شارع 3"
    },
    "intro": {
      "en": "The preserved house commemorates Kuwaiti resistance during the Iraqi occupation.",
      "ar": "يخلد المنزل المحفوظ ذكرى المقاومة الكويتية خلال الاحتلال العراقي."
    },
    "transport": {
      "en": "Take a separate car trip to the residential block and give the memorial a quiet visit.",
      "ar": "توجه بالسيارة في رحلة مستقلة إلى القطعة السكنية وخصص وقتا لزيارة الموقع بهدوء."
    },
    "view": {
      "en": "Read the memorial interpretation before studying traces left on the building.",
      "ar": "اقرأ الشرح التذكاري قبل تأمل الآثار الباقية على المبنى."
    },
    "file": "Alqurainmartyrsmuseum.jpg",
    "credit": "Alexander Cheek",
    "info": "https://commons.wikimedia.org/wiki/File:Alqurainmartyrsmuseum.jpg",
    "context": {
      "en": "The National Council for Culture, Arts and Letters commissions upkeep for this memorial. The preserved house records the Kuwaiti resistance during the Iraqi occupation, and traces on the structure form part of the exhibit.",
      "ar": "يتولى المجلس الوطني للثقافة والفنون والآداب أعمال صيانة هذا الموقع التذكاري. ويوثق المنزل المحفوظ المقاومة الكويتية أثناء الاحتلال العراقي، وتشكل الآثار الظاهرة على المبنى جزءًا من العرض."
    },
    "walk": [
      {
        "en": "Begin with the memorial interpretation before examining the house.",
        "ar": "ابدأ بقراءة الشرح التذكاري قبل تأمل المنزل."
      },
      {
        "en": "Follow the public approach and keep photographs respectful, particularly around names and commemorative displays.",
        "ar": "التزم بمسار الزوار وراع طبيعة المكان عند تصوير الأسماء والمعروضات التذكارية."
      }
    ],
    "question": {
      "en": "Can I combine it with the downtown sites on foot?",
      "ar": "هل يمكن جمعه مع معالم وسط المدينة سيرًا؟"
    },
    "answer": {
      "en": "Make a separate car trip to the Qurain address. Give the residential setting and memorial their own visit window.",
      "ar": "خصص رحلة مستقلة بالسيارة إلى عنوان القرين، واترك للموقع التذكاري في الحي السكني وقتًا مستقلًا."
    },
    "contextSource": "https://www.phdcci.in/wp-content/uploads/2025/04/Tenders-Issue-1732.pdf#page=13"
  },
  {
    "slug": "nearby/failaka-island",
    "name": {
      "en": "Failaka Island",
      "ar": "جزيرة فيلكا"
    },
    "address": {
      "en": "Kuwait Bay",
      "ar": "خليج الكويت"
    },
    "intro": {
      "en": "The island preserves archaeological sites alongside more recent settlement history.",
      "ar": "تحفظ الجزيرة مواقع أثرية إلى جانب شواهد على تاريخ الاستيطان الحديث."
    },
    "transport": {
      "en": "Confirm the outbound and return sailings together and reserve a separate day for the island.",
      "ar": "رتب رحلتي الذهاب والعودة البحريتين معا وخصص يوما مستقلا للجزيرة."
    },
    "view": {
      "en": "Choose an archaeological stop and a coastal stop to give the day two distinct viewpoints.",
      "ar": "اختر محطة أثرية وأخرى ساحلية لتشاهد وجهين مختلفين للجزيرة."
    },
    "file": "On_Failaka_Island_in_2026.jpg",
    "credit": "AUGUSTIN",
    "info": "https://commons.wikimedia.org/wiki/File:On_Failaka_Island_in_2026.jpg",
    "context": {
      "en": "The National Council for Culture, Arts and Letters oversees archaeological work at sites including Al-Qusur. Ferry services and visitor facilities have their own arrangements, so plan them separately from the archaeology.",
      "ar": "يشرف المجلس الوطني للثقافة والفنون والآداب على الأعمال الأثرية في مواقع منها القصور. وتخضع العبّارات ومرافق الزوار لترتيبات مستقلة، فخطط لها بمعزل عن زيارة المواقع الأثرية."
    },
    "walk": [
      {
        "en": "Confirm the return crossing before leaving the mainland, then plan one archaeological stop and one coastal stop.",
        "ar": "أكد رحلة العودة قبل مغادرة اليابسة ثم خطط لمحطة أثرية وأخرى ساحلية."
      },
      {
        "en": "Stay on permitted paths around ruins and frame the sea from an accessible shoreline.",
        "ar": "التزم بالمسارات المسموح بها قرب الآثار وصوّر البحر من ساحل متاح."
      }
    ],
    "question": {
      "en": "What should I arrange first?",
      "ar": "ما أول ترتيب أحتاج إليه؟"
    },
    "answer": {
      "en": "Confirm both sailings and how you will travel from the island landing to your chosen stop.",
      "ar": "أكد رحلتي الذهاب والعودة ورتب التنقل من رصيف الجزيرة إلى محطتك المختارة."
    },
    "contextSource": "https://e.gov.kw/sites/kgoenglish/Pages/ApplicationPages/NewsDetail.aspx?nid=34678822"
  },
  {
    "slug": "nearby/holy-family-cathedral",
    "name": {
      "en": "Holy Family Co-Cathedral",
      "ar": "كاتدرائية العائلة المقدسة"
    },
    "address": {
      "en": "Qibla, Kuwait City",
      "ar": "القبلة، مدينة الكويت"
    },
    "intro": {
      "en": "The Catholic co-cathedral is a place of worship in the Qibla district.",
      "ar": "تقع الكاتدرائية الكاثوليكية في حي القبلة وتستقبل المصلين."
    },
    "transport": {
      "en": "Use the parish entrance and plan around services when visiting the neighborhood.",
      "ar": "استخدم مدخل الرعية وراع مواعيد الصلوات عند زيارة الحي."
    },
    "view": {
      "en": "Observe the frontage from the public approach and keep circulation clear at service times.",
      "ar": "تأمل الواجهة من الطريق العام واترك الممرات مفتوحة أثناء دخول المصلين وخروجهم."
    },
    "file": "Holy_Family_Cathedral_(Kuwait).jpg",
    "info": "https://commons.wikimedia.org/wiki/File:Holy_Family_Cathedral_%28Kuwait%29.jpg",
    "context": {
      "en": "The Holy Family Co-Cathedral belongs to the Apostolic Vicariate of Northern Arabia. It remains an active place of worship in Qibla, with the public street providing a view of its frontage.",
      "ar": "تتبع كاتدرائية العائلة المقدسة النيابة الرسولية لشمال الجزيرة العربية. ولا تزال دار عبادة في حي القبلة، ويمكن مشاهدة واجهتها من الشارع العام."
    },
    "walk": [
      {
        "en": "View the frontage from the public approach and leave the parish entrance clear.",
        "ar": "شاهد الواجهة من الممر العام واترك مدخل الرعية خاليًا."
      },
      {
        "en": "If you wish to enter, follow notices and staff directions around services.",
        "ar": "وإذا رغبت في الدخول فاتبع اللوحات وإرشادات العاملين في أوقات الصلوات."
      }
    ],
    "question": {
      "en": "When is the best time to stop for a photo?",
      "ar": "متى أختار التوقف للتصوير؟"
    },
    "answer": {
      "en": "Choose a time when the forecourt is quiet and use a public viewpoint that keeps the entrance clear.",
      "ar": "اختر وقتًا هادئًا واستخدم نقطة عامة لا تعيق دخول المصلين وخروجهم."
    },
    "contextSource": "https://gcatholic.org/churches/asia/2272.htm"
  },
  {
    "slug": "nearby/jaber-stadium",
    "name": {
      "en": "Jaber Al-Ahmad International Stadium",
      "ar": "استاد جابر الأحمد الدولي"
    },
    "address": {
      "en": "Ardiya, Kuwait",
      "ar": "العارضية، الكويت"
    },
    "intro": {
      "en": "The stadium's large bowl makes it a landmark in Ardiya and a destination on match days.",
      "ar": "يشكل مدرج الاستاد الواسع معلما في العارضية ووجهة في أيام المباريات."
    },
    "transport": {
      "en": "Use the gate printed on your event ticket and allow extra time for traffic near the stadium.",
      "ar": "استخدم البوابة المطبوعة على تذكرتك واترك وقتا إضافيا لازدحام المرور قرب الاستاد."
    },
    "view": {
      "en": "From an open approach, look across the bowl before entering the concourse.",
      "ar": "انظر إلى المدرجات من المساحة المفتوحة قبل دخول الممر الداخلي."
    },
    "source": "https://www.aljarida.com/article/119507",
    "credit": "Al Jarida",
    "info": "https://www.aljarida.com/article/119507",
    "context": {
      "en": "The Public Authority for Sport is responsible for stadium works at this major venue. Its broad stadium bowl is easiest to understand from an open approach before arriving at the gate shown on your ticket.",
      "ar": "تتولى الهيئة العامة للرياضة أعمال الاستاد في هذه المنشأة الكبرى. ويظهر شكل المدرجات الواسعة من المساحات المفتوحة قبل الوصول إلى البوابة المحددة في التذكرة."
    },
    "walk": [
      {
        "en": "On event days, follow the organizer’s approach and leave extra time for security and traffic.",
        "ar": "في أيام الفعاليات اتبع مسار الوصول الذي يحدده المنظم واترك وقتًا إضافيًا للتفتيش وحركة المرور."
      },
      {
        "en": "Stop for a wide exterior photo only where pedestrian circulation is clear.",
        "ar": "التقط صورة خارجية واسعة من مكان لا يعيق المشاة."
      }
    ],
    "question": {
      "en": "Which gate should my driver use?",
      "ar": "أي بوابة أحددها للسائق؟"
    },
    "answer": {
      "en": "Use the drop-off and gate instructions for your event. Choose a separate meeting point for the trip back if the organizer closes roads.",
      "ar": "اعتمد تعليمات النزول والبوابة الخاصة بفعاليتك. وحدد نقطة لقاء للعودة إذا أغلق المنظم بعض الطرق."
    },
    "contextSource": "https://indembkwt.gov.in/pdf/Tenders%20Issue%201778.pdf#page=14"
  },
  {
    "slug": "nearby/kipco-tower",
    "name": {
      "en": "KIPCO Tower",
      "ar": "برج كيبكو"
    },
    "address": {
      "en": "Sharq, Kuwait City",
      "ar": "شرق، مدينة الكويت"
    },
    "intro": {
      "en": "The mixed-use high-rise is part of the modern skyline in Sharq.",
      "ar": "يشكل البرج متعدد الاستخدامات جزءا من أفق منطقة شرق الحديث."
    },
    "transport": {
      "en": "Make the stop from a public sidewalk on a walk between central Sharq blocks.",
      "ar": "توقف على رصيف عام أثناء التجول بين شوارع وسط منطقة شرق."
    },
    "view": {
      "en": "Stand back across the street to see how the upper tower meets the base.",
      "ar": "ابتعد إلى الجهة المقابلة من الشارع لترى اتصال الجزء العلوي بقاعدة البرج."
    },
    "source": "https://www.hgesch.de/project/kipco-tower-kuwait/",
    "credit": "HG Esch",
    "info": "https://www.hgesch.de/project/kipco-tower-kuwait/",
    "context": {
      "en": "KPF designed KIPCO Tower for United Real Estate Company, drawing on the sea and sand of Kuwait. The tower’s angled exterior is more legible from a distance than from the lobby doors.",
      "ar": "صمم مكتب كيه بي إف برج كيبكو لصالح شركة العقارات المتحدة مستلهمًا بحر الكويت ورمالها. وتظهر زوايا الواجهة بوضوح من مسافة أبعد من أبواب البهو."
    },
    "walk": [
      {
        "en": "Walk around the public block and compare two viewpoints.",
        "ar": "در حول الكتلة عبر الأرصفة العامة وقارن بين نقطتي مشاهدة."
      },
      {
        "en": "Favor a clear pavement corner where the upper section and base can fit into the same photograph.",
        "ar": "اختر زاوية رصيف مفتوحة تُظهر الجزء العلوي والقاعدة في صورة واحدة."
      }
    ],
    "question": {
      "en": "Can I go to the upper floors for a view?",
      "ar": "هل أصعد إلى الطوابق العليا للمشاهدة؟"
    },
    "answer": {
      "en": "Plan an exterior architecture stop. Use the building’s reception procedures if you have a specific appointment inside.",
      "ar": "خطط لمشاهدة العمارة من الخارج، واتبع إجراءات الاستقبال إذا كان لديك موعد داخل المبنى."
    },
    "contextSource": "https://www.kpf.com/project/kipco-tower"
  },
  {
    "slug": "nearby/arraya-tower",
    "name": {
      "en": "Arraya Tower",
      "ar": "برج الراية"
    },
    "address": {
      "en": "Al Shuhada Street, Kuwait City",
      "ar": "شارع الشهداء، مدينة الكويت"
    },
    "intro": {
      "en": "Arraya Tower rises over the shopping and hotel blocks along Al Shuhada Street.",
      "ar": "يرتفع برج الراية فوق مباني التسوق والفنادق على شارع الشهداء."
    },
    "transport": {
      "en": "Use the public sidewalks along Al Shuhada Street while moving between Sharq's commercial buildings.",
      "ar": "استخدم الأرصفة العامة على شارع الشهداء أثناء التنقل بين المباني التجارية في شرق."
    },
    "view": {
      "en": "Look for an open corner to see the tower and its spire within a single view.",
      "ar": "ابحث عن زاوية مفتوحة تجمع البرج وساريته في مشهد واحد."
    },
    "file": "Arayaa_and_kbt_towers_from_kuwait_by_irvin_calicut.jpg",
    "credit": "irvin calicut",
    "info": "https://commons.wikimedia.org/wiki/File:Arayaa_and_kbt_towers_from_kuwait_by_irvin_calicut.jpg",
    "context": {
      "en": "Salhia Real Estate developed Arraya Tower beside its commercial complex. The tower’s narrow upper profile and spire show especially clearly from an open corner beyond the immediate block.",
      "ar": "طورت شركة الصالحية العقارية برج الراية بجوار مجمعها التجاري. ويظهر الجزء العلوي النحيل والسارية بوضوح من زاوية مفتوحة خارج الكتلة المحيطة."
    },
    "walk": [
      {
        "en": "Use Al Shuhada Street’s public pavements and choose a crossing before moving between viewpoints.",
        "ar": "استخدم الأرصفة العامة على شارع الشهداء واختر معبرًا قبل الانتقال بين نقاط المشاهدة."
      },
      {
        "en": "Photograph the spire with the lower buildings to show the contrast in scale.",
        "ar": "وصوّر السارية مع المباني المنخفضة لإظهار اختلاف الحجم."
      }
    ],
    "question": {
      "en": "Is it easy to combine with Al Hamra Tower?",
      "ar": "هل يمكن جمعه مع برج الحمراء؟"
    },
    "answer": {
      "en": "Yes, as a street-level architecture walk. Use the crossings on Al Shuhada Street and give yourself time to step back at each tower.",
      "ar": "نعم في جولة لمشاهدة العمارة من الشارع. استخدم المعابر على شارع الشهداء واترك وقتًا للابتعاد قليلًا عن كل برج."
    },
    "contextSource": "https://www.salhia.com/kuwait/"
  },
  {
    "slug": "nearby/al-tijaria-tower",
    "operator": {
      "ar": "الشركة التجارية العقارية",
      "en": "Commercial Real Estate Company (Altijaria)"
    },
    "name": {
      "en": "Al Tijaria Tower",
      "ar": "البرج التجاري"
    },
    "address": {
      "en": "Soor Street, Kuwait City",
      "ar": "شارع السور، مدينة الكويت"
    },
    "intro": {
      "en": "The twisting profile adds a distinct silhouette to the towers near Soor Street.",
      "ar": "يضيف الشكل الملتف للبرج هيئة مميزة إلى أبراج منطقة شارع السور."
    },
    "transport": {
      "en": "Look for it from the public pavement during a walk near Al Shaheed Park.",
      "ar": "شاهده من الرصيف العام أثناء جولة قرب حديقة الشهيد."
    },
    "view": {
      "en": "Change corners to see how the rotation appears against the surrounding straight-sided towers.",
      "ar": "انتقل بين زوايا الشارع لترى الالتفاف مقارنة باستقامة الأبراج المحيطة."
    },
    "source": "https://www.altijaria.com/en/properties/kuwait/commercial/al-tijaria-tower",
    "credit": "Altijaria",
    "info": "https://www.altijaria.com/en/properties/kuwait/commercial/al-tijaria-tower",
    "context": {
      "en": "Commercial Real Estate Company lists Al Tijaria Tower among its properties. Its twisting facade stands out against the straighter forms near Soor Street and Al Shaheed Park.",
      "ar": "تدرج الشركة التجارية العقارية برجها التجاري ضمن ممتلكاتها. وتبرز واجهته الملتفة بين الكتل المستقيمة القريبة من شارع السور وحديقة الشهيد."
    },
    "walk": [
      {
        "en": "View it from the sidewalk on your approach to the park.",
        "ar": "شاهده من الرصيف في طريقك إلى الحديقة."
      },
      {
        "en": "Move to a second public corner and watch how the apparent width changes as the building turns.",
        "ar": "ثم انتقل إلى زاوية عامة ثانية ولاحظ تغير العرض الظاهر بسبب التفاف المبنى."
      }
    ],
    "question": {
      "en": "What is the most efficient way to include it?",
      "ar": "ما الطريقة الأنسب لإضافته إلى الجولة؟"
    },
    "answer": {
      "en": "Make it an exterior stop on the way to Al Shaheed Park, then continue through the park gate you selected.",
      "ar": "اجعله محطة خارجية في الطريق إلى حديقة الشهيد ثم تابع نحو بوابة الحديقة التي اخترتها."
    },
    "contextSource": "https://www.altijaria.com/en/properties/kuwait/commercial/al-tijaria-tower"
  },
  {
    "slug": "nearby/sabah-al-salem-stadium",
    "name": {
      "en": "Sabah Al Salem Stadium",
      "ar": "استاد صباح السالم"
    },
    "address": {
      "en": "Mansouriya, Kuwait City",
      "ar": "المنصورية، مدينة الكويت"
    },
    "intro": {
      "en": "The stadium is home to Al Arabi Sporting Club in Mansouriya.",
      "ar": "يضم الاستاد ملعب النادي العربي الرياضي في المنصورية."
    },
    "transport": {
      "en": "Plan the stop around a scheduled fixture and approach through the gate named on the ticket.",
      "ar": "خطط للزيارة وفق موعد المباراة وتوجه إلى البوابة المحددة على التذكرة."
    },
    "view": {
      "en": "Take in the stands from the public approach before the match-day crowd arrives.",
      "ar": "شاهد المدرجات من الطريق العام قبل وصول جمهور المباراة."
    },
    "file": "ArabiStagium.jpg",
    "info": "https://commons.wikimedia.org/wiki/File:ArabiStagium.jpg",
    "context": {
      "en": "Sabah Al Salem Stadium is the home ground of Al-Arabi Sporting Club. The compact stand layout places the match-day experience at the centre of a visit to this Mansouriya ground.",
      "ar": "استاد صباح السالم هو الملعب الرئيسي للنادي العربي الرياضي. وتضفي المدرجات المتقاربة في ملعب المنصورية طابعًا خاصًا على زيارة أيام المباريات."
    },
    "walk": [
      {
        "en": "Approach by the public streets and use the gate printed on your ticket.",
        "ar": "اقترب عبر الشوارع العامة وتوجه إلى البوابة المطبوعة على تذكرتك."
      },
      {
        "en": "Take an exterior photo from the approach before the crowds gather at the entrances.",
        "ar": "التقط صورة للواجهة من طريق الوصول قبل تجمع الجمهور عند المداخل."
      }
    ],
    "question": {
      "en": "What if there is no scheduled fixture?",
      "ar": "ماذا أفعل إذا لم تكن هناك مباراة؟"
    },
    "answer": {
      "en": "Make the stop an exterior look at the ground and reserve a longer visit for a published match.",
      "ar": "اكتف بمشاهدة الملعب من الخارج وخصص زيارة أطول لمباراة مدرجة في الجدول."
    },
    "contextSource": "https://en.wikipedia.org/wiki/Sabah_Al-Salem_Stadium"
  },
  {
    "slug": "nearby/al-sadaqua-stadium",
    "name": {
      "en": "Al Sadaqua Walsalam Stadium",
      "ar": "استاد الصداقة والسلام"
    },
    "address": {
      "en": "Adailiya, Kuwait City",
      "ar": "العديلية، مدينة الكويت"
    },
    "intro": {
      "en": "The ground belongs to the Kazma Sporting Club complex in Adailiya.",
      "ar": "يقع الملعب ضمن مجمع نادي كاظمة الرياضي في العديلية."
    },
    "transport": {
      "en": "Use the fixture details to locate the event gate and arrange your return before the crowd leaves.",
      "ar": "استخدم تفاصيل المباراة لتحديد بوابة الدخول ورتب العودة قبل خروج الجمهور."
    },
    "view": {
      "en": "Allow time to walk the public approach and find the stand assigned to your ticket.",
      "ar": "اترك وقتا للمشي في الطريق العام والوصول إلى المدرج المبين على التذكرة."
    },
    "source": "https://gzone-kw.com/project/al-sadaqua-walsalam-stadium-renovation/",
    "credit": "Gzone",
    "info": "https://gzone-kw.com/project/al-sadaqua-walsalam-stadium-renovation/",
    "context": {
      "en": "The stadium is part of Kazma Sporting Club’s complex in Adailiya. Renovation works illustrate how the ground has been adapted for organized fixtures and tournament use.",
      "ar": "يقع استاد الصداقة والسلام ضمن مجمع نادي كاظمة الرياضي في العديلية. وتوضح أعمال تجديده تهيئة الملعب للمباريات المنظمة والبطولات."
    },
    "walk": [
      {
        "en": "Use the event gate and agreed pickup point.",
        "ar": "استخدم بوابة الفعالية ونقطة الالتقاء المتفق عليها."
      },
      {
        "en": "For an exterior picture, stand on a public approach far enough from the entrance queues to see the stand frontage.",
        "ar": "ولتصوير الواجهة قف على ممر عام بعيدًا عن طوابير الدخول بما يكفي لرؤية واجهة المدرجات."
      }
    ],
    "question": {
      "en": "Can I use the main club entrance for a match?",
      "ar": "هل أستخدم مدخل النادي الرئيسي لحضور المباراة؟"
    },
    "answer": {
      "en": "Check the event’s published gate instead of relying on the general club entrance.",
      "ar": "تحقق من البوابة التي يحددها منظم المباراة قبل التوجه إلى مدخل النادي العام."
    },
    "contextSource": "https://gzone-kw.com/project/al-sadaqua-walsalam-stadium-renovation/"
  },
  {
    "slug": "nearby/international-fair",
    "operator": {
      "ar": "شركة معرض الكويت الدولي",
      "en": "Kuwait International Fair Company"
    },
    "name": {
      "en": "Kuwait International Fair",
      "ar": "أرض المعارض الدولية"
    },
    "address": {
      "en": "Mishref, Kuwait",
      "ar": "مشرف، الكويت"
    },
    "intro": {
      "en": "The exhibition grounds host fairs in separate halls in Mishref.",
      "ar": "تستضيف أرض المعارض فعاليات موزعة على قاعات مستقلة في مشرف."
    },
    "transport": {
      "en": "Use the hall number from the organizer to choose a drop-off and an entrance.",
      "ar": "استخدم رقم القاعة الذي يحدده المنظم لاختيار نقطة النزول والمدخل."
    },
    "view": {
      "en": "On short visits, go straight to the hall for your event before exploring the rest of the grounds.",
      "ar": "في الزيارة القصيرة توجه مباشرة إلى القاعة التي تستضيف فعاليتك قبل التجول في بقية الموقع."
    },
    "source": "https://kif.net/en/halls/fetch/83",
    "credit": "Kuwait International Fair",
    "info": "https://www.kif.net/contactus.html",
    "context": {
      "en": "Kuwait International Fair Company operates the Mishref exhibition grounds. Separate halls and outdoor approaches make the hall number the most useful clue when arriving for an event.",
      "ar": "تدير شركة معرض الكويت الدولي أرض المعارض في مشرف. وتوزع الفعاليات على قاعات مستقلة وممرات خارجية يجعل رقم القاعة أهم معلومة عند الوصول."
    },
    "walk": [
      {
        "en": "Go to the correct hall first, using its listed entrance.",
        "ar": "توجه أولًا إلى القاعة الصحيحة عبر مدخلها المحدد."
      },
      {
        "en": "Photograph the public frontage or hall signage from the approach, then leave time to walk back to your pickup point.",
        "ar": "التقط صورة للواجهة العامة أو لوحة القاعة من طريق الوصول، ثم اترك وقتًا للعودة سيرًا إلى نقطة الالتقاء."
      }
    ],
    "question": {
      "en": "What should I tell a taxi driver?",
      "ar": "ما المعلومة التي أعطيها لسائق الأجرة؟"
    },
    "answer": {
      "en": "Give the exhibition grounds in Mishref and your event’s hall number or named entrance.",
      "ar": "اذكر أرض المعارض في مشرف ورقم القاعة أو اسم المدخل المحدد للفعالية."
    },
    "contextSource": "https://www.kif.net/contactus.html"
  }
];

export const landmarkBySlug = new Map(landmarks.map((landmark) => [landmark.slug, landmark]));

export const nearbyGuides: GuidePage[] = landmarks.map((landmark, index) => ({
  slug: landmark.slug,
  category: { ar: 'المعالم القريبة', en: 'Nearby landmarks' },
  title: landmark.name,
  seoTitle: {
    ar: `${landmark.name.ar} | الموقع ودليل الزيارة`,
    en: `${landmark.name.en} | Location and visitor guide`
  },
  description: landmark.intro,
  hero: landmark.intro,
  intro: landmark.transport,
  highlights: [{ label: { ar: 'الموقع', en: 'Location' }, value: landmark.address }],
  sections: [
    { title: { ar: 'عن المعلم', en: 'About this landmark' }, body: landmark.intro },
    { title: { ar: 'كيف تصل', en: 'How to get there' }, body: landmark.transport },
    { title: { ar: 'نقطة المشاهدة والتصوير', en: 'Viewpoint and photography' }, body: landmark.view }
  ],
  verify: landmark.transport,
  related: [
    landmarks[(index + 1) % landmarks.length].slug,
    'nearby/sadu-house',
    'routes/half-day-heritage'
  ]
}));
