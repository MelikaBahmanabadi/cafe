/* Shared translations for the original static cafe UI. */
(() => {
  const rows = [
['Skip to content','رفتن به محتوا','الانتقال إلى المحتوى'],
['Our Story','داستان ما','حكايتنا'],['The Menu','منو','القائمة'],['Gallery','گالری','المعرض'],['Visit','دیدار با ما','زيارتنا'],['Reserve a Table','رزرو میز','احجز طاولة'],
['Specialty Coffee House · Portland','کافهٔ تخصصی · پورتلند','مقهى مختص · بورتلاند'],['A moment of calm,','لحظه‌ای آرامش،','لحظة من الهدوء،'],['in every','در هر','في كل'],['cup.','فنجان.','فنجان.'],
['Slow mornings, honest espresso and pastry pulled warm from the oven — crafted with ceremony, served without fuss.','صبح‌های آرام، اسپرسوی اصیل و شیرینی تازه از فر؛ با دقت آماده و با صمیمیت سرو می‌شوند.','صباحات هادئة، وإسبريسو أصيل، ومعجنات دافئة من الفرن؛ تُحضّر بعناية وتُقدّم ببساطة.'],
['Explore the Menu','دیدن منو','استكشف القائمة'],['Est. 2016','از سال ۲۰۱۶','منذ ٢٠١٦'],['Single Origin','تک‌خاستگاه','منشأ واحد'],['Baked Daily','پخت روزانه','تُخبز يومياً'],['Scroll','بیشتر ببینید','اكتشف المزيد'],['Slow Pour','دم‌آوری آرام','تحضير على مهل'],['Latte Art','هنر لاته','فن اللاتيه'],['Fresh Pastry','شیرینی تازه','معجنات طازجة'],['Warm Light','نور گرم','ضوء دافئ'],
['01 — Our Story','۰۱ — داستان ما','٠١ — حكايتنا'],['From a two-seat counter','از پیشخوانی دو نفره','من ركن بمقعدين'],['to','تا','إلى'],['a home for ritual.','خانه‌ای برای لحظه‌های دلنشین.','بيتٍ لطقوس القهوة.'],['Since 2014','از سال ۲۰۱۴','منذ ٢٠١٤'],['Portland, OR','پورتلند، اورگن','بورتلاند، أوريغون'],
["Ember & Oak began behind a friend's woodshop — one grinder, one lever machine, and a stubborn belief that coffee deserves time.",'امبر اند اوک پشت کارگاه نجاری یک دوست آغاز شد؛ یک آسیاب، یک دستگاه اهرمی و باوری راسخ که قهوه سزاوار وقت گذاشتن است.','بدأ إمبير آند أوك خلف ورشة نجارة لصديق؛ مطحنة واحدة، وآلة يدوية واحدة، وإيمان بأن القهوة تستحق الوقت.'],
['We roast every Tuesday, cup every batch blind and pull every shot by hand.','هر سه‌شنبه برشته‌کاری می‌کنیم، هر سری را بی‌نام می‌چشیم و هر شات را با دست می‌گیریم.','نحمّص كل ثلاثاء، ونتذوق كل دفعة دون معرفة مصدرها، ونحضّر كل جرعة يدوياً.'],
['farm partners','مزارع همکار','مزارع شريكة'],['origin countries','کشورهای خاستگاه','بلدان المنشأ'],['training hours','ساعت آموزش','ساعات التدريب'],['Two seats, one lever machine','دو صندلی، یک دستگاه اهرمی','مقعدان وآلة يدوية واحدة'],['Our own roastery opens','افتتاح کارگاه برشته‌کاری ما','افتتاح محمصتنا الخاصة'],['The big house — bar, lounge & terrace','خانهٔ بزرگ؛ بار، نشیمن و تراس','البيت الكبير؛ البار والاستراحة والشرفة'],
['02 — The Menu','۰۲ — منو','٠٢ — القائمة'],['Featured','طعم‌های','إبداعات'],['craft.','دست‌ساز.','مختارة.'],['Twenty-four reasons to linger. Every drink pulled by hand, every pastry baked before sunrise.','بیست‌وچهار دلیل برای ماندن؛ هر نوشیدنی دست‌ساز و هر شیرینی، پخته‌شده پیش از طلوع.','أربعة وعشرون سبباً للبقاء؛ كل مشروب يُحضّر يدوياً وكل معجنات تُخبز قبل الشروق.'],
['03 — Gallery','۰۳ — گالری','٠٣ — المعرض'],['Inside the','درون','داخل'],['house.','کافه.','المقهى.'],['The main hall, 8 AM','سالن اصلی، ۸ صبح','القاعة الرئيسية، الثامنة صباحاً'],['Reserved — a birthday table','رزروشده؛ میز جشن تولد','محجوزة؛ طاولة عيد ميلاد'],['The espresso bar','بار اسپرسو','بار الإسبريسو'],['Reserved — anniversary for two','رزروشده؛ سالگردی دو نفره','محجوزة؛ ذكرى سنوية لشخصين'],['The reading lounge','نشیمن مطالعه','استراحة القراءة'],['The garden terrace, golden hour','تراس باغ، ساعت طلایی','شرفة الحديقة عند الغروب'],
['04 — Kind Words','۰۴ — حرف‌های شما','٠٤ — كلماتكم'],['What our','مهمانان','ماذا يقول'],['regulars','همیشگی','روّادنا'],['say.','می‌گویند.','الدائمون.'],
['“The flat white here ruined every other café for me. The microfoam is unreal — velvet, not foam. I plan my mornings around this counter.”','«فلت‌وایت اینجا با همه‌جا فرق دارد. بافت شیر مثل مخمل است؛ صبح‌هایم را با این پیشخوان شروع می‌کنم.»','«الفلات وايت هنا لا يُقارن. قوام الحليب مخملي حقاً؛ أرتّب صباحي حول هذا المكان.»'],
["“I came for the coffee and stayed for the room. Warm wood, low light, no laptops after five. It's the only place in Portland that actually feels like a pause.”",'«برای قهوه آمدم و برای فضا ماندم؛ چوب گرم و نور ملایم. اینجا واقعاً فرصتی برای مکث است.»','«جئت للقهوة وبقيت للمكان؛ خشب دافئ وضوء خافت. هنا أشعر فعلاً بلحظة راحة.»'],
['“Their tiramisu is made with their espresso and you can taste it. The pastry case alone is worth the walk. Baked at 5 AM, gone by two.”','«طعم اسپرسوی خودشان در تیرامیسو پیداست. فقط برای شیرینی‌های تازه هم ارزش آمدن دارد.»','«يمكنك تذوق إسبريسو المقهى في التيراميسو. المعجنات الطازجة وحدها تستحق الزيارة.»'],
['“As a barista myself, I notice everything. Timing, dose, temperature — these people are obsessive. The best extraction in the city, quietly.”','«خودم باریستا هستم و به زمان، مقدار و دما توجه می‌کنم. اینجا همه‌چیز دقیق است؛ عصاره‌گیری فوق‌العاده.»','«بصفتي باريستا أنتبه للوقت والجرعة والحرارة. هنا كل شيء دقيق؛ استخلاص رائع حقاً.»'],
['Maya R.','مایا ر.','مايا ر.'],['Daniel K.','دنیل ک.','دانيال ك.'],['Sofia L.','سوفیا ل.','صوفيا ل.'],['James W.','جیمز و.','جيمس و.'],['Regular since 2018','مهمان همیشگی از ۲۰۱۸','زبونة دائمة منذ ٢٠١٨'],['Neighbour','همسایه','جارنا'],['Food writer','نویسندهٔ غذا','كاتبة طعام'],['Barista, SE Portland','باریستا، پورتلند','باريستا، بورتلاند'],
['05 — Visit Us','۰۵ — به ما سر بزنید','٠٥ — زورونا'],['Find your','گوشهٔ','اعثر على'],['quiet','آرام','ركنك'],['corner.','خودتان.','الهادئ.'],['Address','نشانی','العنوان'],['Hours','ساعات کاری','ساعات العمل'],['Open','باز','مفتوح'],['Contact','تماس','التواصل'],['Reservations & private events','رزرو و مراسم خصوصی','الحجوزات والمناسبات الخاصة'],
['218 Birchwood Lane, Suite 4','۲۱۸ خیابان برچ‌وود، واحد ۴','٢١٨ شارع بيرتشوود، جناح ٤'],['Portland, OR 97204','پورتلند، اورگن ۹۷۲۰۴','بورتلاند، أوريغون ٩٧٢٠٤'],['Mon–Fri · 7AM–9PM','دوشنبه تا جمعه · ۷ تا ۲۱','الاثنين–الجمعة · ٧–٢١'],['Sat–Sun · 8AM–10PM','شنبه و یکشنبه · ۸ تا ۲۲','السبت–الأحد · ٨–٢٢'],['Mon – Fri · 7:00 AM – 9:00 PM','دوشنبه تا جمعه · ۷:۰۰ تا ۲۱:۰۰','الاثنين–الجمعة · ٧:٠٠–٢١:٠٠'],['Sat – Sun · 8:00 AM – 10:00 PM','شنبه و یکشنبه · ۸:۰۰ تا ۲۲:۰۰','السبت–الأحد · ٨:٠٠–٢٢:٠٠'],
['Getting here','مسیر دسترسی','الوصول إلينا'],['Two blocks north of Oak Park. Street parking on Birchwood, bike racks at the door, #15 bus stops across the lane.','دو خیابان شمال پارک اوک؛ پارک خودرو در خیابان برچ‌وود، جای دوچرخه کنار در و ایستگاه اتوبوس ۱۵ روبه‌رو.','على بُعد شارعين شمال حديقة أوك؛ مواقف في بيرتشوود، وحوامل دراجات عند الباب، ومحطة الحافلة ١٥ مقابلنا.'],['OAK PARK','پارک اوک','حديقة أوك'],['218 BIRCHWOOD LANE','۲۱۸ خیابان برچ‌وود','٢١٨ شارع بيرتشوود'],['N','شمال','شمال'],
['Specialty coffee, roasted in-house and pulled by hand in Portland, Oregon since 2016.','قهوهٔ تخصصی با برشته‌کاری در کافه و عصاره‌گیری دستی؛ پورتلند، اورگن، از سال ۲۰۱۶.','قهوة مختصة تُحمّص في المقهى وتُحضّر يدوياً في بورتلاند، أوريغون، منذ ٢٠١٦.'],['Explore','کشف کنید','استكشف'],['Find Us','ما را پیدا کنید','موقعنا'],['Reservations','رزروها','الحجوزات'],['Reviews','دیدگاه‌ها','الآراء'],['Mon – Fri','دوشنبه تا جمعه','الاثنين–الجمعة'],['Saturday','شنبه','السبت'],['Sunday','یکشنبه','الأحد'],['Holidays','تعطیلات','العطلات'],['7AM – 9PM','۷ تا ۲۱','٧–٢١'],['8AM – 10PM','۸ تا ۲۲','٨–٢٢'],['9AM – 6PM','۹ تا ۱۸','٩–١٨'],
['Stay in the loop','باخبر بمانید','ابقَ على اطلاع'],['New roasts, secret menu drops and small events — monthly, no spam.','قهوه‌های تازه، منوی ویژه و رویدادهای کوچک؛ ماهی یک‌بار، بدون پیام مزاحم.','تحميصات جديدة وقائمة خاصة ومناسبات صغيرة؛ شهرياً دون رسائل مزعجة.'],['Join','عضویت','اشترك'],["Thanks — you're on the list. ☕",'ممنون؛ به خبرنامه پیوستید. ☕','شكراً؛ انضممت إلى قائمتنا. ☕'],['Ember & Oak Coffee Co. · Crafted with care in Portland.','امبر اند اوک · با عشق در پورتلند.','إمبير آند أوك · صُنع بعناية في بورتلاند.'],['Privacy','حریم خصوصی','الخصوصية'],['Terms','شرایط','الشروط'],
['1 · Table','۱ · میز','١ · الطاولة'],['2 · Details','۲ · اطلاعات','٢ · التفاصيل'],['3 · Done','۳ · پایان','٣ · تم'],['Reserve your table','میزتان را رزرو کنید','احجز طاولتك'],['Pick a day, a time and how many of you are coming.','روز، ساعت و تعداد مهمان‌ها را انتخاب کنید.','اختر اليوم والوقت وعدد الضيوف.'],['Guests','مهمان‌ها','الضيوف'],['Date','تاریخ','التاريخ'],['Time','ساعت','الوقت'],['Where would you like to sit?','کجا دوست دارید بنشینید؟','أين تفضل الجلوس؟'],['Main hall','سالن اصلی','القاعة الرئيسية'],['Lounge','نشیمن','الاستراحة'],['Terrace','تراس','الشرفة'],['Private room','اتاق خصوصی','الغرفة الخاصة'],['Continue','ادامه','متابعة'],['Your details','اطلاعات شما','بياناتك'],['Full name','نام و نام خانوادگی','الاسم الكامل'],['Phone','شماره تماس','رقم الهاتف'],['Email (optional)','ایمیل (اختیاری)','البريد الإلكتروني (اختياري)'],['Occasion','مناسبت','المناسبة'],['None','بدون مناسبت','بدون مناسبة'],['Birthday','تولد','عيد ميلاد'],['Anniversary','سالگرد','ذكرى سنوية'],['Business','کاری','عمل'],['Date night','قرار عاشقانه','موعد رومانسي'],['Other','سایر','أخرى'],['Notes (optional)','یادداشت (اختیاری)','ملاحظات (اختيارية)'],['Allergies, high chair, cake…','حساسیت غذایی، صندلی کودک، کیک…','حساسية غذائية، كرسي طفل، كعكة…'],['Back','بازگشت','رجوع'],['Confirm reservation','ثبت درخواست رزرو','إرسال طلب الحجز'],['Your table is requested','درخواست میز ثبت شد','تم إرسال طلب طاولتك'],['Done','تمام','تم'],
['All','همه','الكل'],['Espresso','اسپرسو','إسبريسو'],['Cappuccino','کاپوچینو','كابتشينو'],['Latte','لاته','لاتيه'],['Flat White','فلت‌وایت','فلات وايت'],['Matcha','ماچا','ماتشا'],['Signature','ویژهٔ کافه','توقيع المقهى'],['Desserts','دسرها','الحلويات'],["What's inside",'مواد تشکیل‌دهنده','المكونات'],['Hide','بستن','إخفاء'],
['Strong','قوی','قوي'],['Bold','غلیظ','مكثف'],['Smooth','ملایم','ناعم'],['Classic','کلاسیک','كلاسيكي'],['House Classic','کلاسیک کافه','كلاسيكي المقهى'],['Cold','خنک','بارد'],['Sweet','شیرین','حلو'],['Popular','محبوب','الأكثر طلباً'],['Nutty','آجیلی','بنكهة المكسرات'],['Spiced','ادویه‌ای','متبّل'],['Balanced','متعادل','متوازن'],['Ceremonial','تشریفاتی','فاخر'],["Barista's Choice",'انتخاب باریستا','اختيار الباريستا'],['Hand-Shaken','تکان‌داده‌شده با دست','مخفوق يدوياً'],['Rich','پرطعم','غني'],['Slow Brew','دم‌آوری آرام','تحضير بطيء'],['Two Bars','دو تکه شکلات','قطعتا شوكولاتة'],['Frangipane','کرم بادام','كريمة اللوز'],['House-Made','تهیه‌شده در کافه','صنع المقهى'],
['Crema','کرما','كريما'],['Espresso ×2','اسپرسو ×۲','إسبريسو ×٢'],['Hot water','آب داغ','ماء ساخن'],['Milk foam','فوم شیر','رغوة الحليب'],['Steamed milk','شیر بخارداده','حليب مبخّر'],['Foam & cocoa','فوم و کاکائو','رغوة وكاكاو'],['Ice','یخ','ثلج'],['Cold foam','فوم سرد','رغوة باردة'],['Caramel','کارامل','كراميل'],['Foam & sea salt','فوم و نمک دریایی','رغوة وملح بحري'],['Vanilla syrup','سیروپ وانیل','شراب الفانيليا'],['Cold milk','شیر سرد','حليب بارد'],['Hazelnut praline','پرالین فندق','برالين البندق'],['Cream','خامه','كريمة'],['Spiced black tea','چای سیاه ادویه‌ای','شاي أسود متبّل'],['Cinnamon','دارچین','قرفة'],['Ristretto ×2','ریسترتو ×۲','ريستريتو ×٢'],['Microfoam','میکروفوم','رغوة دقيقة'],['Warm milk','شیر گرم','حليب دافئ'],['Ceremonial matcha','ماچای تشریفاتی','ماتشا فاخرة'],['Milk','شیر','حليب'],['Milk & ice','شیر و یخ','حليب وثلج'],['Brown sugar','شکر قهوه‌ای','سكر بني'],['Wildflower honey','عسل گل‌های وحشی','عسل الأزهار البرية'],['Lavender','اسطوخودوس','لافندر'],['Oat milk','شیر جو دوسر','حليب الشوفان'],['Brown sugar syrup','سیروپ شکر قهوه‌ای','شراب السكر البني'],['Froth & cinnamon','فوم و دارچین','رغوة وقرفة'],['Dark chocolate','شکلات تلخ','شوكولاتة داكنة'],['Chili','فلفل تند','فلفل حار'],['Hand-poured coffee','قهوهٔ دمی دستی','قهوة مقطّرة يدوياً'],['Laminated dough','خمیر لایه‌ای','عجين مورّق'],['French butter','کرهٔ فرانسوی','زبدة فرنسية'],['Croissant dough','خمیر کروسان','عجين كرواسون'],['Butter','کره','زبدة'],['70% chocolate','شکلات ۷۰٪','شوكولاتة ٧٠٪'],['Danish dough','خمیر دانمارکی','عجين دنماركي'],['Toasted almonds','بادام برشته','لوز محمّص'],['Espresso ladyfingers','بیسکویت آغشته به اسپرسو','بسكويت مغموس بالإسبريسو'],['Mascarpone','ماسکارپونه','ماسكاربوني'],['Cocoa dust','پودر کاکائو','مسحوق الكاكاو'],
['Please add your name and phone number.','لطفاً نام و شماره تماس را وارد کنید.','يرجى إدخال اسمك ورقم هاتفك.'],['Booking…','در حال ثبت…','جارٍ الإرسال…'],['Something went wrong.','مشکلی پیش آمد.','حدث خطأ.'],['Could not send. Please try again.','ارسال نشد؛ دوباره تلاش کنید.','تعذر الإرسال؛ حاول مجدداً.'],['Could not subscribe. Please try again.','عضویت انجام نشد؛ دوباره تلاش کنید.','تعذر الاشتراك؛ حاول مجدداً.'],['Thanks — you are on the list.','ممنون؛ عضویت شما ثبت شد.','شكراً؛ تم تسجيل اشتراكك.'],['Please enter a valid email.','ایمیل معتبر وارد کنید.','أدخل بريداً إلكترونياً صالحاً.'],['Please check the highlighted fields.','اطلاعات فرم را بررسی کنید.','راجع الحقول المحددة.'],['Please pick a date within the next 60 days.','تاریخی از امروز تا ۶۰ روز آینده انتخاب کنید.','اختر تاريخاً من اليوم وحتى ٦٠ يوماً.'],['Could not save your reservation. Please try again.','رزرو ذخیره نشد؛ دوباره تلاش کنید.','تعذر حفظ حجزك؛ حاول مجدداً.'],['Invalid request','درخواست نامعتبر','طلب غير صالح'],
['Close','بستن','إغلاق'],['Open menu','باز کردن منو','فتح القائمة'],['Back to top','بازگشت به بالا','العودة للأعلى'],['Email address','نشانی ایمیل','البريد الإلكتروني'],['Gallery image','تصویر گالری','صورة المعرض'],['Menu categories','دسته‌بندی منو','فئات القائمة'],['Previous testimonial','دیدگاه قبلی','الرأي السابق'],['Next testimonial','دیدگاه بعدی','الرأي التالي'],['Primary','پیمایش اصلی','التنقل الرئيسي'],['Mobile','پیمایش موبایل','التنقل المحمول'],['Footer explore','پیوندهای سایت','روابط الموقع'],['Footer visit','اطلاعات بازدید','معلومات الزيارة'],['5 out of 5','۵ از ۵','٥ من ٥'],['Ember & Oak home','صفحهٔ اصلی امبر اند اوک','الرئيسية إمبير آند أوك'],['Scroll to Our Story','رفتن به داستان ما','الانتقال إلى حكايتنا']
  ];
  const products = [
['Classic Espresso','اسپرسوی کلاسیک','إسبريسو كلاسيكي','شات تک‌خاستگاه با کرمای غلیظ و رایحهٔ کاکائو و فندق.','جرعة من منشأ واحد بكريما كثيفة ونكهات الكاكاو والبندق.'],
['Double Espresso','اسپرسوی دوبل','إسبريسو مزدوج','دو شات کوتاه و قوی برای دوستداران قهوهٔ غلیظ.','جرعتان قصيرتان ومكثفتان لمحبي القهوة القوية.'],
['Americano','آمریکانو','أمريكانو','اسپرسو با آب داغ؛ شفاف، متعادل و خوش‌نوش.','إسبريسو مع ماء ساخن؛ صافٍ ومتوازن وسهل الشرب.'],
['Macchiato','ماکیاتو','ماكياتو','اسپرسو با کمی فوم شیر؛ کوچک و پرقدرت.','إسبريسو مع لمسة رغوة حليب؛ صغير ومكثف.'],
['Cappuccino','کاپوچینو','كابتشينو','اسپرسو، شیر بخارداده و فوم به نسبت برابر با پودر کاکائو.','إسبريسو وحليب مبخّر ورغوة بنسب متساوية مع الكاكاو.'],
['Iced Cappuccino','کاپوچینوی سرد','كابتشينو مثلج','اسپرسوی خنک روی یخ با فوم سرد و کاکائو.','إسبريسو بارد فوق الثلج مع رغوة باردة وكاكاو.'],
['Caramel Cappuccino','کاپوچینوی کارامل','كابتشينو بالكراميل','کارامل خانگی در فوم شیر با نمک دریایی.','كراميل المقهى مع رغوة الحليب ولمسة ملح بحري.'],
['Vanilla Latte','لاتهٔ وانیل','لاتيه بالفانيليا','وانیل ماداگاسکار، اسپرسوی دوبل و شیر لطیف.','فانيليا مدغشقر وإسبريسو مزدوج وحليب ناعم.'],
['Iced Latte','لاتهٔ سرد','لاتيه مثلج','اسپرسو، شیر سرد و یخ؛ ساده و طراوت‌بخش.','إسبريسو وحليب بارد وثلج؛ بسيط ومنعش.'],
['Hazelnut Latte','لاتهٔ فندق','لاتيه بالبندق','پرالین فندق برشته، اسپرسو و خامه روی لاته‌آرت.','برالين البندق المحمّص وإسبريسو وكريمة فوق فن اللاتيه.'],
['Chai Latte','چای لاته','تشاي لاتيه','چای سیاه با هل، دارچین، میخک و شیر بخارداده.','شاي أسود مع الهيل والقرفة والقرنفل والحليب المبخّر.'],
['Flat White','فلت‌وایت','فلات وايت','ریسترتوی دوبل زیر لایه‌ای نازک از میکروفوم.','ريستريتو مزدوج تحت طبقة رقيقة من الرغوة الدقيقة.'],
['Cortado','کورتادو','كورتادو','اسپرسو و شیر گرم به نسبت برابر؛ کوچک و متعادل.','إسبريسو وحليب دافئ بنسب متساوية؛ صغير ومتوازن.'],
['Matcha Latte','ماچا لاته','ماتشا لاتيه','ماچای تشریفاتی آسیاب‌سنگی با شیر بخارداده.','ماتشا فاخرة مطحونة بالحجر مع حليب مبخّر.'],
['Iced Matcha','ماچای سرد','ماتشا مثلجة','ماچا با یخ و شیر؛ سبز و ملایم.','ماتشا مع الثلج والحليب؛ خضراء وناعمة.'],
['Matcha Cloud','ابر ماچا','سحابة الماتشا','ماچا، اسپرسو، شکر قهوه‌ای و فوم سرد در لایه‌های جذاب.','ماتشا وإسبريسو وسكر بني ورغوة باردة بطبقات جميلة.'],
['Honey Lavender Latte','لاتهٔ عسل و اسطوخودوس','لاتيه بالعسل واللافندر','عسل گل‌های وحشی، اسطوخودوس، اسپرسوی دوبل و شیر جو دوسر.','عسل الأزهار البرية ولافندر وإسبريسو مزدوج وحليب الشوفان.'],
['Brown Sugar Shaken','اسپرسوی شکر قهوه‌ای','إسبريسو مخفوق بالسكر البني','سیروپ شکر قهوه‌ای با اسپرسو و دارچین؛ خنک و کف‌دار.','شراب السكر البني مخفوق مع الإسبريسو والقرفة؛ بارد ورغوي.'],
['Spiced Mocha','موکای ادویه‌ای','موكا متبّلة','شکلات تلخ ۷۰٪، اسپرسو، کمی فلفل و شیر بخارداده.','شوكولاتة داكنة ٧٠٪ وإسبريسو ولمسة فلفل وحليب مبخّر.'],
['House Blend Pour Over','قهوهٔ دمی ویژه','قهوة المقهى المقطّرة','قهوهٔ تک‌خاستگاه با دم‌آوری دستی؛ سه دقیقه صبر دلنشین.','قهوة من منشأ واحد تُقطّر يدوياً؛ ثلاث دقائق من الصبر.'],
['Butter Croissant','کروسان کره‌ای','كرواسون بالزبدة','خمیر لایه‌ای ۷۲ ساعته با پوسته‌ای ترد.','عجين مورّق لمدة ٧٢ ساعة يُخبز بقشرة هشة.'],
['Pain au Chocolat','کروسان شکلاتی','بان أو شوكولا','خمیر کروسان با دو تکه شکلات تلخ ۷۰٪.','عجين كرواسون مع قطعتين من الشوكولاتة الداكنة ٧٠٪.'],
['Almond Danish','دانمارکی بادام','معجنات دنماركية باللوز','کرم بادام، بادام برشته و روکش لطیف به سبک فرانسوی.','كريمة لوز ولوز محمّص وطبقة تزيين خفيفة على الطريقة الفرنسية.'],
['Tiramisu','تیرامیسو','تيراميسو','بیسکویت آغشته به اسپرسو، ماسکارپونه و پودر کاکائو.','بسكويت مغموس بالإسبريسو وماسكاربوني ومسحوق كاكاو.']
  ];
  const dictionary = new Map(rows.map(r => [r[0], r]));
  products.forEach(p => dictionary.set(p[0], p));
  let lang = 'en';
  const t = text => { const r = dictionary.get(text); return r ? r[lang === 'fa' ? 1 : lang === 'ar' ? 2 : 0] : text; };
  const originals = new WeakMap();
  const reverse = new Map();
  [...dictionary.values()].forEach(r => {reverse.set(r[1], r[0]); reverse.set(r[2], r[0]);});
  function translateNode(node) {
    const value = node.nodeValue, trimmed = value.trim(); if (!trimmed) return;
    let record = originals.get(node);
    if (!record || value !== record.last) record = {original: reverse.get(trimmed) || trimmed};
    const translated = t(record.original);
    const next = value.replace(trimmed, translated);
    if (next !== value) node.nodeValue = next;
    record.last = next; originals.set(node, record);
  }
  const attributes = new WeakMap();
  function apply(root = document.body) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n; while ((n = walker.nextNode())) {
      if (!n.parentElement?.closest('script,style,.language-switch,.logo,.preloader,svg,.menu-card-desc')) translateNode(n);
    }
    root.querySelectorAll?.('[aria-label],[placeholder],img[alt]').forEach(el => {
      let original = attributes.get(el); if (!original) { original = {}; attributes.set(el,original); }
      ['aria-label','placeholder','alt'].forEach(a => {const v = el.getAttribute(a); if (v) { original[a] ??= reverse.get(v) || v; const next = t(original[a]); if (v !== next) el.setAttribute(a,next); }});
    });
    root.querySelectorAll?.('.menu-card').forEach(card => {
      const p = products[Number(card.dataset.product) - 1]; if (!p) return;
      const desc = card.querySelector('.menu-card-desc'); if (!desc) return;
      desc.dataset.en ??= desc.textContent;
      const next = lang === 'en' ? desc.dataset.en : p[lang === 'fa' ? 3 : 4];
      if (desc.textContent !== next) desc.textContent = next;
    });
  }
  function setLanguage(next) {
    lang = ['fa','ar'].includes(next) ? next : 'en';
    document.documentElement.lang = lang; document.documentElement.dir = lang === 'en' ? 'ltr' : 'rtl';
    try {localStorage.setItem('cafe-language',lang);} catch {}
    document.querySelectorAll('[data-language]').forEach(b => b.setAttribute('aria-pressed',String(b.dataset.language === lang)));
    apply(); window.dispatchEvent(new Event('cafe:language'));
    const titles = {en:'Ember & Oak — Specialty Coffee House',fa:'امبر اند اوک — کافهٔ تخصصی',ar:'إمبير آند أوك — مقهى مختص'};
    document.title = titles[lang];
  }
  window.CafeI18n = {t, get language(){return lang;}, setLanguage};
  document.querySelectorAll('[data-language]').forEach(b => b.addEventListener('click',()=>setLanguage(b.dataset.language)));
  new MutationObserver(records => {
    for (const r of records) {
      if (r.type === 'characterData' && !r.target.parentElement?.closest('script,style,.language-switch,.logo,svg,.menu-card-desc')) translateNode(r.target);
      else if (r.type === 'childList') r.addedNodes.forEach(n => {if(n.nodeType === 1) apply(n); else if(n.nodeType === 3) translateNode(n);});
    }
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
  let saved; try {saved = localStorage.getItem('cafe-language');} catch {}
  setLanguage(saved || 'en');
})();
