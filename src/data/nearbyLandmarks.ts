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
  photo?: string;
  source?: string;
  credit?: string;
  info: string;
  operator?: Localized;
  timing?: Localized;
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
    "info": "https://www.kuwait-towers.com/"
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
    "operator": { "ar": "شركة إدارة المرافق العمومية للمرحلتين الأولى والثانية", "en": "United Facilities Management for phases I and II" },
    "timing": { "ar": "٥ صباحًا إلى منتصف الليل بحسب موقع الحديقة.", "en": "5 am to midnight according to the park website." }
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
    "info": "https://commons.wikimedia.org/wiki/File:Liberationtower_kuwait.jpg"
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
    "info": "https://arab-architecture.org/db/building/kuwait-national-assembly-building"
  },
  {
    "slug": "nearby/jaber-cultural-centre",
    "operator": { "ar": "مركز الشيخ جابر الأحمد الثقافي", "en": "Sheikh Jaber Al-Ahmad Cultural Centre" },
    "timing": { "ar": "اختر العرض والقاعة وتحقق من موعد الدخول في صفحة الفعالية.", "en": "Choose a performance and venue, then check the event listing for admission time." },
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
    "info": "https://www.jacc-kw.com/plan-your-visit/"
  },
  {
    "slug": "nearby/abdullah-al-salem-cultural-centre",
    "name": {
      "en": "Sheikh Abdullah Al Salem Cultural Centre",
      "ar": "مركز الشيخ عبدالله السالم الثقافي"
    },
    "address": {
      "en": "Gulf Road, Al Shaab",
      "ar": "طريق الخليج، الشعب"
    },
    "intro": {
      "en": "The campus brings natural history, science, space and cultural exhibitions together.",
      "ar": "يجمع المجمع معارض التاريخ الطبيعي والعلوم والفضاء والثقافة."
    },
    "transport": {
      "en": "Travel to the Al Shaab campus and choose your museum at the entrance before starting the visit.",
      "ar": "توجه إلى مجمع الشعب واختر المتحف الذي تريد زيارته عند المدخل."
    },
    "view": {
      "en": "Choose one collection for a short visit and use the courtyard to regroup before moving on.",
      "ar": "اختر مجموعة واحدة للزيارة القصيرة واجعل الفناء نقطة تجمع قبل المتابعة."
    },
    "file": "ASCC_Cultural_Centre_Kw.webp",
    "info": "https://www.ascckw.com/"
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
    "photo": "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/64/af/f3/on-arabian-gulf-street.jpg?h=1400&s=1&w=1400",
    "source": "https://www.tripadvisor.com/Attraction_Review-g294003-d7218545-Reviews-Dickson_House_Cultural_Centre-Kuwait_City.html",
    "credit": "Tripadvisor",
    "info": "https://www.tripadvisor.com/Attraction_Review-g294003-d7218545-Reviews-Dickson_House_Cultural_Centre-Kuwait_City.html"
  },
  {
    "slug": "nearby/museum-modern-art",
    "operator": { "ar": "المجلس الوطني للثقافة والفنون والآداب", "en": "National Council for Culture, Arts and Letters" },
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
    "photo": "https://www.nccal.gov.kw/Themes/NccalUnify/Content/images/MonumentsAndMuseums/%D9%85%D8%AA%D8%AD%D9%81-%D8%A7%D9%84%D9%81%D9%86-%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB/original/DSC_0103.jpg",
    "source": "https://www.nccal.gov.kw/pages/monumentsandmuseums/%D9%85%D8%AA%D8%AD%D9%81-%D8%A7%D9%84%D9%81%D9%86-%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB",
    "credit": "NCCAL",
    "info": "https://www.nccal.gov.kw/pages/monumentsandmuseums/%D9%85%D8%AA%D8%AD%D9%81-%D8%A7%D9%84%D9%81%D9%86-%D8%A7%D9%84%D8%AD%D8%AF%D9%8A%D8%AB"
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
    "info": "https://www.nccal.gov.kw/en/museums"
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
    "info": "https://commons.wikimedia.org/wiki/File:Souq_Sharq.jpg"
  },
  {
    "slug": "nearby/green-island",
    "operator": { "ar": "شركة المشروعات السياحية", "en": "Touristic Enterprises Company" },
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
    "info": "https://tec.com.kw/news"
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
    "info": "https://www.tsck.org.kw/"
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
    "info": "https://commons.wikimedia.org/wiki/File:The_Marina_Mall.jpg"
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
    "info": "https://commons.wikimedia.org/wiki/File:Al-Hamra-Tower-night-001.jpg"
  },
  {
    "slug": "nearby/national-library",
    "operator": { "ar": "مكتبة الكويت الوطنية التابعة للمجلس الوطني للثقافة والفنون والآداب", "en": "National Library of Kuwait, affiliated with the National Council for Culture, Arts and Letters" },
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
    "photo": "https://248am.com/images/2019/03/kuwaitnationallibrary1.jpg",
    "source": "https://248am.com/mark/kuwait/inside-the-kuwait-national-library/",
    "credit": "2:48AM",
    "info": "https://nlk.gov.kw/"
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
    "info": "https://commons.wikimedia.org/wiki/File:Al_Salam_palace-museum.jpg"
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
    "info": "https://commons.wikimedia.org/wiki/File:Detail_of_Kashan_lustre_ware._12-13th_century._Tareq_Rajab_Museum.jpg"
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
    "photo": "https://pro2-bar-s3-cdn-cf1.myportfolio.com/a30011afdd993dd68b862e6d30dad246/93917bea-4c17-4049-b227-cb4e5478581c_rw_3840.jpg?h=5769e648242eb44072cf9146a9ffe763",
    "source": "https://kameraprojects.myportfolio.com/golden-age-circus-kuwait-march-2018-1",
    "credit": "Karen McConnachie",
    "info": "https://www.mirrorhouseq8.com/about-us/"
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
    "photo": "https://www.aljarida.com/uploads/imported_images/images/1518969939260490400/1518969984000/1280x960.jpg",
    "source": "https://www.aljarida.com/articles/1518969945210490900",
    "credit": "Al Jarida",
    "info": "https://www.aljarida.com/articles/1518969945210490900"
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
    "info": "https://www.the-avenues.com/kuwait/"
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
    "info": "https://commons.wikimedia.org/wiki/File:360_Mall_in_Kuwait_City.jpg"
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
    "info": "https://commons.wikimedia.org/wiki/File:Al_kout_mall%2C_fahel%2CKuwait.jpg"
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
    "info": "https://www.nccal.gov.kw/en/museums"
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
    "info": "https://commons.wikimedia.org/wiki/File:Alqurainmartyrsmuseum.jpg"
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
    "info": "https://commons.wikimedia.org/wiki/File:On_Failaka_Island_in_2026.jpg"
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
    "info": "https://commons.wikimedia.org/wiki/File:Holy_Family_Cathedral_%28Kuwait%29.jpg"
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
    "photo": "https://www.aljarida.com/jarida/uploads/images/2026/01/06/494882.jpg",
    "source": "https://www.aljarida.com/article/119507",
    "credit": "Al Jarida",
    "info": "https://www.aljarida.com/article/119507"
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
    "photo": "https://www.hgesch.de/app/uploads/2020/09/KIPCO_Tower_KPF_05_EP02816-021_hgesch-1893x1500.jpg",
    "source": "https://www.hgesch.de/project/kipco-tower-kuwait/",
    "credit": "HG Esch",
    "info": "https://www.hgesch.de/project/kipco-tower-kuwait/"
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
    "info": "https://commons.wikimedia.org/wiki/File:Arayaa_and_kbt_towers_from_kuwait_by_irvin_calicut.jpg"
  },
  {
    "slug": "nearby/al-tijaria-tower",
    "operator": { "ar": "الشركة التجارية العقارية", "en": "Commercial Real Estate Company (Altijaria)" },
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
    "photo": "https://www.altijaria.com/uploads/photos/gallery/properties/7/dff9031284e4fcea4e527b295a650cde.jpg",
    "source": "https://www.altijaria.com/en/properties/kuwait/commercial/al-tijaria-tower",
    "credit": "Altijaria",
    "info": "https://www.altijaria.com/en/properties/kuwait/commercial/al-tijaria-tower"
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
    "info": "https://commons.wikimedia.org/wiki/File:ArabiStagium.jpg"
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
    "photo": "https://gzone-kw.com/wp-content/uploads/2024/04/10-scaled.jpg",
    "source": "https://gzone-kw.com/project/al-sadaqua-walsalam-stadium-renovation/",
    "credit": "Gzone",
    "info": "https://gzone-kw.com/project/al-sadaqua-walsalam-stadium-renovation/"
  },
  {
    "slug": "nearby/international-fair",
    "operator": { "ar": "شركة معرض الكويت الدولي", "en": "Kuwait International Fair Company" },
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
    "photo": "https://venuewise.com/upload/venue/gallery/2025/11/09/screenhunter_4701_69105dda44543.jpg",
    "source": "https://venuewise.com/venue/kuwait-international-fairground",
    "credit": "Venuewise",
    "info": "https://www.kif.net/contactus.html"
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
    { title: { ar: 'ما يستحق المشاهدة', en: 'What to look for' }, body: landmark.view }
  ],
  verify: landmark.transport,
  related: [
    landmarks[(index + 1) % landmarks.length].slug,
    'nearby/sadu-house',
    'routes/half-day-heritage'
  ]
}));
