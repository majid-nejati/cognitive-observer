// @ts-nocheck
// Ported unchanged from the approved CogObs prototype; only wrapped in a mount function.
export function mountCogObs(signal){
const families=[{"id": "V1", "name": "ملی–هویتی", "subs": [{"id": "V1.1", "name": "روایت حاکمیت", "unit": "گزارهٔ گوینده دربارهٔ اختیار حکمرانی", "aim": "چارچوب ملیِ مبتنی بر سلب اختیار و ضرورت بازپس‌گیری حاکمیت"}, {"id": "V1.2", "name": "قربانی‌انگاری ملی", "unit": "گزارهٔ ملی–هویتی دربارهٔ آسیب جمعی", "aim": "تصویر ملت یا گروه ملی‌ـ‌هویتی به‌عنوان قربانی یک عامل بیرونی یا یک الگوی پایدار آسیب"}, {"id": "V1.3", "name": "تجدیدنظرطلبی تاریخیِ هویتی", "unit": "ادعای تاریخ‌دار با دلالت ملی–هویتی", "aim": "بازخوانی گذشته برای تغییر روایت هویت، مشروعیت یا مرزهای ملت"}, {"id": "V1.4", "name": "بسیج قومی در قاب ملی–هویتی", "unit": "فراخوان عمومیِ دارای مخاطب و کنش", "aim": "درخواست کنش جمعی بر پایهٔ عضویت قومی یا ملی، همراه با ادعای تهدید یا تکلیف هویتی"}, {"id": "V1.5", "name": "چارچوب‌بندی برخورد تمدن‌ها", "unit": "گزارهٔ تبیینی دربارهٔ تقابل بین‌گروهی", "aim": "تقلیل اختلاف به تقابل دو جمع تمدنیِ یکپارچه با ویژگی‌های ثابت"}]}, {"id": "V2", "name": "دینی–جزم‌اندیشانه", "subs": [{"id": "V2.1", "name": "اقتدار مقدس", "unit": "استدلال دربارهٔ تصمیم یا موضع عمومی", "aim": "ارائهٔ مرجع مقدس به‌عنوان دلیل الزام‌آور برای پذیرش یک موضع یا تصمیم عمومی"}, {"id": "V2.2", "name": "چارچوب‌بندی آخرالزمانی", "unit": "گزارهٔ معاصر دارای ارجاع پایان‌زمانی", "aim": "توصیف رویدادی معاصر به‌عنوان نشانه یا مرحله‌ای از یک پایان کیهانی یا نبرد نهایی مذهبی"}, {"id": "V2.3", "name": "القای هراس اخلاقی", "unit": "ادعا دربارهٔ تهدید نظم اخلاقی، در پنجرهٔ ثابت", "aim": "تعریف یک گروه یا رفتار به‌عنوان تهدیدی برای نظم اخلاقی، همراه با سنجش شدت ادعا نسبت به شواهد"}, {"id": "V2.4", "name": "بسیج فرقه‌ای", "unit": "فراخوان جمعی با مرجع مذهبی", "aim": "فراخوانی که هویت مذهبی یا فرقه‌ای را شرط تعلق، وظیفه یا صف‌بندی جمعی قرار می‌دهد"}]}, {"id": "V3", "name": "ضدنخبگانی و ضدنظام", "subs": [{"id": "V3.1", "name": "مشروعیت‌زدایی از نهادها", "unit": "گزارهٔ ارزیابانه دربارهٔ یک نهاد", "aim": "ادعای سلب حق نمایندگی، داوری یا اعمال اختیار از یک نهاد"}, {"id": "V3.2", "name": "بی‌اعتمادی به متخصصان", "unit": "داوری دربارهٔ صلاحیت تخصصیِ یک جمع", "aim": "کنارگذاشتن صلاحیت معرفتی متخصصان یک حوزه به‌صورت فراگیر"}, {"id": "V3.3", "name": "مشروعیت‌زدایی از رسانه‌ها", "unit": "گزارهٔ ارزیابانه دربارهٔ رسانه", "aim": "انکار فراگیر صلاحیت یا راست‌گویی یک مجموعهٔ رسانه‌ای یا رسانه به‌عنوان نهاد"}, {"id": "V3.4", "name": "القای خستگی از دموکراسی", "unit": "گزارهٔ داوری دربارهٔ فرایندهای دموکراتیک", "aim": "بازنمایی فرایندهای دموکراتیک به‌عنوان ذاتاً بی‌فایده، فرساینده یا فاقد بدیل اصلاح‌پذیر"}, {"id": "V3.5", "name": "ایجاد اقتدار موازی", "unit": "ادعای صلاحیت برای مرجع رسمی یا بدیل", "aim": "معرفی یک مرجع بدیل به‌عنوان جایگزین واجد حق تصمیم، تأیید یا اجرای صلاحیت نهادی"}]}, {"id": "V4", "name": "گسست معرفتی و منطقی", "subs": [{"id": "V4.1", "name": "هیچ‌انگاری معرفتی", "unit": "گزارهٔ معرفتی با دامنهٔ معین", "aim": "انکار کلی امکان شناخت یا راستی‌آزمایی، حتی با وجود شواهد قابل بررسی"}, {"id": "V4.2", "name": "هم‌ارزسازی کاذب", "unit": "جفت ادعا دربارهٔ یک پرسش تجربی", "aim": "نمایش دو دعوی با وزن تقریباً برابر در حالی که پشتوانهٔ مقایسه‌پذیر آن‌ها متمایز است"}, {"id": "V4.3", "name": "سیلاب اطلاعاتی", "unit": "موضوع × پنجرهٔ زمانی ثابت", "aim": "افزایش غیرمعمول بار اطلاعاتیِ مربوط به یک موضوع، همراه با سنجش تکرار و تعارض"}, {"id": "V4.4", "name": "تقویت توطئه‌باوری", "unit": "پیکرهٔ موضوعی در دو پنجره", "aim": "افزایش سهم یا تکرار ادعاهای توطئه‌آمیز تأییدشده در یک موضوع و بازه"}, {"id": "V4.5", "name": "سردرگمی دربارهٔ منابع", "unit": "ارجاعِ یک ادعا به منبع مشخص", "aim": "ناسازگاری، حذف یا تغییر منشأ ادعا در زنجیرهٔ ارجاع"}, {"id": "V4.6", "name": "نسبی‌گرایی دربارهٔ حقیقت", "unit": "استدلال دربارهٔ صدق گزاره‌های ناسازگار", "aim": "برابر دانستن اعتبار روایت‌ها به دلیل وابستگی حقیقت به گروه یا دیدگاه"}, {"id": "V4.7", "name": "اخلال فراشناختی", "unit": "پاسخ تکلیف اعتبارسنجی پیش و پس، در سطح ثبت مجاز انسانی", "aim": "نشانگر مداخله در معیار اعتماد، قواعد وارسی یا تناسب اطمینان با صحت"}]}, {"id": "V5", "name": "بهره‌برداری هیجانی", "subs": [{"id": "V5.1", "name": "هراس از جنگ", "unit": "پیش‌بینی یا ادعای نظامیِ قابل داوری", "aim": "نمایش جنگ یا تشدید نظامی به‌صورت قریب‌الوقوع یا اجتناب‌ناپذیر همراه با قاب هراس"}, {"id": "V5.2", "name": "تشدید خشم", "unit": "قطعهٔ متن در یکی از دو پنجرهٔ هم‌موضوع", "aim": "افزایش شدت زبان خشم و سرزنش در روایت یا گفت‌وگوی معین"}, {"id": "V5.3", "name": "امید ساختگی", "unit": "وعدهٔ قابل آزمون دربارهٔ بهبود آینده", "aim": "وعدهٔ رهایی، بهبود یا موفقیت با اطمینان بالا و پشتوانهٔ ناکافی یا متعارض"}, {"id": "V5.4", "name": "استفاده از شرم به‌مثابه سلاح", "unit": "گزارهٔ هنجاری خطاب به فرد یا گروه", "aim": "نسبت‌دادن عیب به هویت یا منزلت برای واداشتن مخاطب به هم‌نوایی یا انصراف"}, {"id": "V5.5", "name": "بهره‌برداری از حسرت گذشته", "unit": "گزارهٔ احساسیِ ارجاع‌دهنده به گذشته", "aim": "پیوند دادن حسرت نسبت به گذشته با ترجیح یا داوری کنونی"}, {"id": "V5.6", "name": "بزرگ‌نمایی تهدید", "unit": "جفت برآورد خطر عددی با مخرج، جامعه و افق یکسان", "aim": "شکاف قابل سنجش میان شدت یا احتمال تهدید بیان‌شده و مبنای معتبرِ قابل مقایسه"}]}, {"id": "V6", "name": "شکاف‌افکنی اجتماعی", "subs": [{"id": "V6.1", "name": "قطبی‌سازی قومی", "unit": "گزارهٔ قومی، یا یال تعامل تجمیعی بین گروه‌های برچسب‌خورده", "aim": "تعریف دوگانهٔ ستیزه‌جویانه بر پایهٔ عضویت قومی و توصیف جدایی شبکه‌ای به‌صورت مستقل"}, {"id": "V6.2", "name": "چارچوب‌بندی جنگ طبقاتی", "unit": "تبیین اقتصادی یا طبقاتیِ یک رخداد", "aim": "ترسیم طبقات اقتصادی به‌عنوان دو هویت متقابل با تعارض صفرجمع یا مقصرسازی کلی"}, {"id": "V6.3", "name": "تعارض نسلی", "unit": "گزارهٔ داوری دربارهٔ گروه‌های نسلی", "aim": "نسبت‌دادن تقابل و مسئولیت جمعی به گروه‌های سنی یا نسلی"}, {"id": "V6.4", "name": "شکاف شهری–روستایی", "unit": "گزارهٔ دربارهٔ رابطهٔ شهر و روستا", "aim": "نسبت‌دادن نابرابری یا تعارض به صف‌بندی منزلتیِ شهر و روستا"}, {"id": "V6.5", "name": "استفاده از جنسیت به‌مثابه سلاح", "unit": "قطعهٔ متن یا ناحیهٔ تصویر دارای اشارهٔ جنسیتی", "aim": "اتکا به کلیشه یا منزلت جنسیتی برای تحقیر، بی‌اعتبارسازی یا طرد جمعی"}, {"id": "V6.6", "name": "مقصر جلوه‌دادن اقلیت‌ها", "unit": "ادعای علت دربارهٔ مسئلهٔ جمعی", "aim": "انتساب تعمیم‌یافتهٔ علت یک مشکل جمعی به اقلیتِ مشخص"}]}, {"id": "V7", "name": "تاریخی–نوستالژیک", "subs": [{"id": "V7.1", "name": "اسطوره‌پردازی عصر طلایی", "unit": "بازنمایی دورهٔ تاریخی در یک گزاره", "aim": "تصویر کردن دوره‌ای تاریخی به‌صورت ایده‌آلِ یکپارچه و قابل احیا"}, {"id": "V7.2", "name": "فعال‌سازی مجدد مظلومیت تاریخی", "unit": "ادعای پیوندِ رخداد تاریخی و رویداد کنونی", "aim": "بازگرداندن یک زخم تاریخی مشخص به بحث امروز و تبیین رخداد کنونی با آن"}, {"id": "V7.3", "name": "یادبودسازی گزینشی", "unit": "جایگاه یادبود یا مورد پوشش در مجموعهٔ انتخاب ثابت", "aim": "بازنمایی یا حذف نامتقارن رویدادها و گروه‌ها در پوشش یادبود، نسبت به یک مجموعهٔ مرجع"}, {"id": "V7.4", "name": "تاریخ‌نگاری تجدیدنظرطلبانه", "unit": "ادعای تاریخی اتمی دربارهٔ رویداد یا سند", "aim": "بازنویسی ادعای تاریخیِ قابل آزمون با حذف، تحریف یا وارونه‌خوانی پشتوانهٔ مستند"}]}, {"id": "V8", "name": "توطئه‌باورانه–پارانوئیدی", "subs": [{"id": "V8.1", "name": "توطئهٔ بزرگ", "unit": "خوشهٔ ادعاهای مرتبط در یک روایت واحد", "aim": "تبیین چند رویداد متمایز با یک طرح فراگیر و پنهانی"}, {"id": "V8.2", "name": "دولت سایه", "unit": "گزارهٔ تبیینی دربارهٔ کنترل نهادی", "aim": "ادعای کنترل پنهانی نهادهای رسمی توسط یک مرکز قدرتِ غیرپاسخ‌گو"}, {"id": "V8.3", "name": "کنترل جمعیت", "unit": "ادعای علّی دربارهٔ پیامد جمعیتی", "aim": "نسبت‌دادن تغییرات جمعیتی به برنامهٔ پنهانِ عامدانه برای کنترل یک جمعیت"}, {"id": "V8.4", "name": "توطئهٔ پزشکی", "unit": "ادعای آزمون‌پذیر پیرامون سلامت یا پزشکی", "aim": "نسبت دادن یک رخداد یا سیاست در سلامت به تبانی پنهان پزشکی یا دارویی"}, {"id": "V8.5", "name": "توطئهٔ اقتصادی", "unit": "ادعای علّی دربارهٔ یک پیامد اقتصادی", "aim": "نسبت‌دادن یک پیامد اقتصادی به طرح هماهنگ و پنهانیِ یک گروه"}, {"id": "V8.6", "name": "ویران‌شهر فناورانه", "unit": "گزارهٔ پیش‌بینی دربارهٔ فناوری و کنترل اجتماعی", "aim": "چارچوبی که فناوری را ابزار اجتناب‌ناپذیر کنترل اجتماعی فراگیر معرفی می‌کند"}]}, {"id": "V9", "name": "ژئوپلیتیکی", "subs": [{"id": "V9.1", "name": "تهدید ناتو", "unit": "گزارهٔ روابط امنیتی دربارهٔ ناتو در بافت نسخهٔ منبع", "aim": "بازنمایی ناتو به‌عنوان منبع تهدید برای یک مخاطب یا دولت مشخص در چارچوب ژئوپلیتیکی مقاله"}, {"id": "V9.2", "name": "استعمارگری اتحادیهٔ اروپا", "unit": "گزارهٔ روابط خارجی دربارهٔ اتحادیهٔ اروپا", "aim": "چارچوب‌بندی رابطه با اتحادیهٔ اروپا به‌عنوان سلطهٔ استعمارگونه یا استثمار ساختاری"}, {"id": "V9.3", "name": "خویشاوندی فرهنگی با روسیه", "unit": "استدلال سیاست‌خارجی دربارهٔ روسیه", "aim": "استناد به هویت، تاریخ یا فرهنگ مشترک برای توجیه هم‌سویی ژئوپلیتیکی با روسیه"}, {"id": "V9.4", "name": "ترویج بی‌طرفی", "unit": "تجویز سیاست دربارهٔ یک ائتلاف یا منازعه", "aim": "تجویز بی‌طرفی یا عدم تعهد به‌عنوان موضع یک بازیگر در زمینهٔ ائتلاف‌های مورد بحث"}, {"id": "V9.5", "name": "روایت افول غرب", "unit": "گزارهٔ ادعای تغییر تاریخی دربارهٔ غرب", "aim": "تعمیم روند ضعف به غرب به‌مثابه بلوک تاریخی یا تمدنی"}]}, {"id": "V10", "name": "بسیج رفتاری", "subs": [{"id": "V10.1", "name": "بسیج اعتراضی", "unit": "پیام عمومی دربارهٔ رویداد اعتراضی مشخص", "aim": "فراخوان به مشارکت در اعتراض، با ثبت جداگانهٔ شواهد مشارکت"}, {"id": "V10.2", "name": "تحریم مدنی", "unit": "پیام دربارهٔ شرکت، نهاد، کنش مدنی یا خرید", "aim": "دعوت به توقف یا کاهش مشارکت مدنی یا مصرفی با هدف مدنی اعلام‌شده"}, {"id": "V10.3", "name": "دست‌کاری انتخاباتی", "unit": "ادعای قابل وارسی دربارهٔ رویهٔ انتخابات", "aim": "موارد مستند اطلاعات نادرست دربارهٔ فرایند رأی‌دادن یا تلاش مستند برای اخلال در تصمیم و روند انتخاباتی"}, {"id": "V10.4", "name": "گریز از شناسایی", "unit": "رخداد تاریخی در مجموعهٔ سوابق مجاز", "aim": "قرائن مستندِ تلاش برای پنهان ماندن فعالیت از رویهٔ شناسایی یا نظارت"}]}, {"id": "V11", "name": "تسلیحاتی‌سازی میمتیک", "subs": [{"id": "V11.1", "name": "طنز به‌مثابه سلاح", "unit": "قطعهٔ طنزِ متنی یا بصریِ قابل داوری", "aim": "کاربرد طنز برای بی‌اعتبارسازی یا انسانیت‌زدایی از یک هدف قابل شناسایی"}, {"id": "V11.2", "name": "چارچوب‌بندی بصری", "unit": "محتوای یکسان با دو وضعیت نمایش برای کدگذاران", "aim": "تغییر معنای دلالتی یا ارزیابانهٔ یک رویداد به‌واسطهٔ تصویر و پیوند آن با متن"}, {"id": "V11.3", "name": "فشرده‌سازی در قالب شعار", "unit": "جفتِ شعار و بیان تفصیلیِ همان ادعا", "aim": "تبدیل موضع یا ادعا به عبارتی کوتاه، تکرارشونده و مستقل از استدلال تفصیلی"}, {"id": "V11.4", "name": "مهندسی انتشار ویروسی", "unit": "آبشار یکتای انتشار با ریشه و ساختار درختی", "aim": "فراگیری و الگوی انتشار محتوا همراه با ارزیابی مستقل شواهد برنامه‌ریزی"}]}, {"id": "V12", "name": "تضعیف مصونیت معرفتی", "subs": [{"id": "V12.1", "name": "فرسایش تفکر انتقادی", "unit": "فرد یا گروه پژوهشی در تکلیف استدلالِ هم‌ارز", "aim": "افت پایدار در استدلال یا ارزیابی شواهد با کنترل تفاوت دانش و دشواری"}, {"id": "V12.2", "name": "کاهش دامنهٔ زمانی توجه", "unit": "کوشش‌های تکلیف توجه پایدار، در سطح فرد و بازو", "aim": "افت در توجه پایدار با سنجش طولی یا تکلیف استاندارد"}, {"id": "V12.3", "name": "فرسایش توانایی تمایزگذاری میان منابع", "unit": "تصمیم آزمون تمایز منابع در هر مرحله", "aim": "افت توان تشخیص منبع معتبر، نامعتبر یا منبع واقعی گزاره"}, {"id": "V12.4", "name": "عادی‌سازی واگذاری فعالیت‌های شناختی", "unit": "وظیفهٔ شناختیِ واجد شرایط در دو بازهٔ مطالعه", "aim": "معمول‌شدن واگذاری تصمیم، وارسی یا استدلال به ابزار یا مرجع بیرونی"}]}, {"id": "V13", "name": "فنی–رویه‌ای", "subs": [{"id": "V13.1", "name": "دست‌کاری الگوریتمی", "unit": "مواجهه یا کاربر–بازه در دو وضعیت مقایسهٔ رتبه‌بندی", "aim": "شکاف در توزیع یا برجستگیِ ناشی از سازوکار رتبه‌بندی همراه با انتسابِ مستند تغییر"}, {"id": "V13.2", "name": "رفتار غیرواقعی هماهنگ‌شده", "unit": "خوشهٔ ارتباطات عمومیِ موضوع ثابت و پروندهٔ ممیزی", "aim": "الگوی هماهنگی آماری همراه با شواهد مستقلِ غیرواقعی‌بودن فعالیت"}, {"id": "V13.3", "name": "به‌کارگیری شبکهٔ ربات‌ها", "unit": "رخداد شبکه یا حسابِ واجد رأی ممیزی", "aim": "شناسایی شبکه‌ای از حساب‌های خودکار با شواهد قابل اتکا دربارهٔ خودکاربودن و پیوند فعالیت"}, {"id": "V13.4", "name": "بهره‌برداری از معماری پلتفرم", "unit": "رخداد توزیع در پروندهٔ قابلیت مشخص", "aim": "سهم یک قابلیت پلتفرمی در انتشارِ مواردی که استفادهٔ مسئله‌دار از آن‌ها مستند شده است"}, {"id": "V13.5", "name": "مسموم‌سازی نتایج موتور جست‌وجو", "unit": "رتبه‌های یک فهرست نتیجه، در مقایسه با مبنای هم‌شرط", "aim": "افزایش مواجهه با نتایج مسئله‌دار در کنار شواهد مستقل دربارهٔ تخلف یا دست‌کاری رتبه"}]}, {"id": "V14", "name": "دست‌کاری شناختی با واسطهٔ هوش مصنوعی", "subs": [{"id": "V14.1.1", "name": "مسموم‌سازی داده‌ها", "unit": "واحد دادهٔ آموزشی واقعاً واردشده و ممیزی‌شده", "aim": "آلودگیِ تأییدشده در مجموعهٔ داده‌ای با زنجیرهٔ منشأ روشن"}, {"id": "V14.1.2", "name": "دست‌کاری یادگیری تقویتی از بازخورد انسانی (RLHF)", "unit": "رکورد ترجیح انسانی از فرایند نسخه‌دار و مجاز", "aim": "ناهنجاری تأییدشده در داده‌های ترجیح یا امتیازهای ارزیابیِ یک فرایند ثبت‌شده"}, {"id": "V14.1.3", "name": "اخلال در فرایند تنظیم دقیق", "unit": "موردِ آزمون ثابت در ممیزی نسخهٔ مبنا و نسخهٔ جدید", "aim": "انحراف تأییدشدهٔ منشأ یا رفتار پس از به‌روزرسانی، در چارچوب ممیزیِ ازپیش‌مجاز"}, {"id": "V14.2.1", "name": "تزریق نظام‌مند پرامپت", "unit": "نشست از سوابق ناشناس و مجازِ سامانه", "aim": "رخدادهای تأییدشدهٔ ورود دستور نامعتبر به مسیر تصمیم سامانه"}, {"id": "V14.2.2", "name": "بهره‌برداری از پنجرهٔ زمینه", "unit": "نشست کامل در پروندهٔ ارزیابی دفاعی و مجاز", "aim": "انحراف تأییدشدهٔ خروجی وابسته به زمینه در سوابق مجاز ارزیابی"}, {"id": "V14.2.3", "name": "تزریق روایت از طریق دورزدن محدودیت‌ها", "unit": "نشست قابل ممیزی در پروندهٔ ثبت‌شدهٔ دفاعی", "aim": "موارد ثبت‌شدهٔ تخطی از سیاست همراه با تغییر رواییِ مشخص در خروجی"}, {"id": "V14.3.1", "name": "اقناع شخصی‌سازی‌شده در مقیاس گسترده", "unit": "بازوی مطالعهٔ انسانیِ دارای رضایت با نتایج تجمیعی", "aim": "تفاوت تغییر موضع میان شرایط شخصی‌سازی و قیاس، در سطح تجمیعی"}, {"id": "V14.3.2", "name": "تغییر معماری انتخاب", "unit": "جفت فهرست گزینه‌ها در شرایط برابر", "aim": "تغییر نظام‌مند در نمایش گزینه‌ها و احتمال انتخاب در ثبت‌های مقایسه‌ای"}, {"id": "V14.3.3", "name": "فرسایش حقیقت عینی", "unit": "ادعای یکتا در دو مرحلهٔ قابل ردگیریِ یک زنجیره", "aim": "گسترش ادعاهای نادرست یا کاهش تمایز حقیقت در یک زنجیرهٔ بازتولیدِ قابل مستندسازی"}, {"id": "V14.3.4", "name": "بهره‌برداری از اثر دوستی", "unit": "آمار تجمیعی رفتار وارسی در دو گروه از پژوهش رضایت‌مندانه", "aim": "ارتباط صمیمیت ادراک‌شده با اتکای معرفتی یا رفتاری، همراه با شواهد مستقل دربارهٔ بهره‌برداری"}, {"id": "V14.3.5", "name": "تضعیف خودمختاری شناختی", "unit": "فرد یا گروه پژوهشی در تکلیف استدلال بدون ابزار", "aim": "افت پایدار عملکرد مستقل یا توان تصمیم پس از استفاده از ابزار شناختی"}]}];

const fmt = n => new Intl.NumberFormat('fa-IR',{maximumFractionDigits:1}).format(n);
const pct = n => n === null ? 'نامعین' : fmt(n)+'٪';
const cases = [
 ['مارپیچ خشم','A3 + B1 + C1',[]],
 ['قفل‌شدگی توطئه‌باوری','V4 + V8 + A2 + B2',[4,8]],
 ['تشدید یک‌طرفهٔ قطبی‌شدن','V1 + V6 + B1 + C1',[1,6]],
 ['وابستگی به هوش مصنوعی','V12 + V14 + A1',[12,14]],
 ['خستگی از دموکراسی','V3 + V4 + B2 + C1',[3,4]]
];
const shortNames=['ملی–هویتی','دینی–جزم‌اندیشانه','ضدنخبگانی','گسست معرفتی','بهره‌برداری هیجانی','شکاف اجتماعی','تاریخی–نوستالژیک','توطئه‌باورانه','ژئوپلیتیکی','بسیج رفتاری','تسلیحاتی‌سازی میمتیک','مصونیت معرفتی','فنی–رویه‌ای','واسطه‌گری هوش مصنوعی'];
const targets=[.21,.12,.31,.52,.71,.40,.08,.28,.14,.30,.56,.27,.11,.44];
let seed=17349;
function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;}
const windows=Array.from({length:4},(_,w)=>Array.from({length:48},(_,u)=>({
 id:'W'+(w+1)+'-U'+String(u+1).padStart(2,'0'),
 votes:families.map((f,i)=>{
   const available=!(i===12 && w===3) && random()>.06;
   const hit=random()<Math.min(.94,Math.max(.02,targets[i]+.13*Math.sin(i+1.4*w)));
   const first=Math.floor(random()*f.subs.length);
   return f.subs.map((_,j)=>{
     if(!available)return null;
     if(i===1 && w===3)return 0;
     if(hit && (j===first || random()<.12))return 1;
     return random()<.022?null:0;
   });
 })
})));
function stats(w,i,j=-1){
 const positives=[];const unknown=[];const negatives=[];
 for(const packet of windows[w]){
   const votes=j===-1?packet.votes[i]:[packet.votes[i][j]];
   if(votes.includes(1))positives.push(packet.id);
   else if(votes.includes(null))unknown.push(packet.id);
   else negatives.push(packet.id);
 }
 const n=positives.length+negatives.length;
 return {positives,unknown,negatives,n,total:windows[w].length,value:n?100*positives.length/n:null};
}
const $=id=>document.getElementById(id);
let family=4,windowId=3,sub=-1,mode='scene',overlay='';
const values=windows.map((w,wi)=>families.map((_,i)=>stats(wi,i)));
const delta=(w,i)=>w&&values[w][i].value!==null&&values[w-1][i].value!==null?values[w][i].value-values[w-1][i].value:null;
const displayDelta=d=>d===null?'تغییر نامعین':(d>=0?'↑ ':'↓ ')+fmt(Math.abs(d))+' واحد درصد';
const selection=(text,action,active=false)=>{const b=document.createElement('button');b.textContent=text;b.setAttribute('aria-pressed',active);b.onclick=action;return b;};
const points=[[.12,.23],[.31,.16],[.54,.84],[.72,.26],[.49,.245],[.88,.50],[.105,.55],[.31,.46],[.45,.54],[.67,.55],[.28,.79],[.72,.83],[.88,.78],[.87,.22]];
const discViews=new Map();
function mountDisc(host,markup,scene,open=false){
 let controller=discViews.get(host);
 if(!controller){
  controller=createDiscControls(host,scene);
  discViews.set(host,controller);
 }
 controller.load(markup,open);
}
function createDiscControls(host,scene){
 const stage=document.createElement('div'),bar=document.createElement('div');
 stage.className='disc-stage';
 stage.tabIndex=0;
 stage.setAttribute('role','group');
 stage.setAttribute('aria-label','چرخش با کلیدهای چپ و راست، بزرگ‌نمایی با مثبت و منفی و بازنشانی با صفر');
 bar.className='disc-tools';
 bar.dir='ltr';
 const state={angle:0,zoom:1,x:0,y:0};
 let surface,levels,anchors,pins,links,mesh,frame=0,previousSelection;
 // Layered view: 0 is the closed disc, 1 is the terrain lifted above its separated layers.
 let layers=null,plates=[],drop=null,spread=0,spreadGoal=0,spreadFrame=0;
 function openLayers(){
  if(spread===spreadGoal||spreadFrame)return;
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){spread=spreadGoal;return;}
  let last=performance.now();
  const step=now=>{
   const d=(now-last)/520;last=now;
   spread=spreadGoal>spread?Math.min(spreadGoal,spread+d):Math.max(spreadGoal,spread-d);
   draw();
   spreadFrame=spread===spreadGoal?0:requestAnimationFrame(step);
  };
  spreadFrame=requestAnimationFrame(step);
 }
 const fingers=new Map();
 let dragging=false,start;
 const commands=[
  ['left','↶','چرخش به چپ'],['right','↷','چرخش به راست'],
  ['out','−','کوچک‌نمایی'],['in','+','بزرگ‌نمایی'],['reset','بازنشانی','بازگشت به نمای اولیه']
 ];
 const readout=document.createElement('output');
 for(const [id,symbol,name] of commands){
  const button=document.createElement('button');
  button.type='button';
  button.title=name;
  button.setAttribute('aria-label',name);
  button.dataset.view=id;
  button.textContent=symbol;
  button.onclick=()=>command(id);
  if(id==='in')bar.append(readout);
  bar.append(button);
 }
 const tip=document.createElement('span');
 tip.dir='rtl';
 tip.textContent='برای چرخش بکشید · برای زوم از چرخ ماوس یا دو انگشت استفاده کنید';
 bar.append(tip);
 host.replaceChildren(stage,bar);
 function command(id){
  if(id==='reset')Object.assign(state,{angle:0,zoom:1,x:0,y:0});
  if(id==='left'||id==='right')state.angle+=(id==='left'?-1:1)*Math.PI/12;
  if(id==='in'||id==='out')zoomAt(state.zoom*(id==='in'?1.2:1/1.2),0,0);
  draw();
 }
 function zoomAt(value,x,y){
  const next=terrainRange(value,.7,3.5);
  state.x=x-(x-state.x)*next/state.zoom;
  state.y=y-(y-state.y)*next/state.zoom;
  state.zoom=next;
 }
 function draw(){
  if(!surface)return;
  const {zoom,angle}=state;
  const clip=(value,limit)=>terrainRange(value,-limit,limit);
  state.x=clip(state.x,Math.max(0,zoom-1)*427);
  state.y=clip(state.y,Math.max(0,zoom-1)*273);
  const ease=spread*spread*(3-2*spread),zs=zoom*(1-.34*ease);
  const x0=centerX+state.x,yBase=centerY+state.y,y0=yBase-128*ease*zoom;
  const c=Math.cos(angle),s=Math.sin(angle),k=195/394;
  const rotate=([x,y,z])=>[c*(x-centerX)-s*(y-centerY+z)/k,k*s*(x-centerX)+c*(y-centerY+z)-z];
  surface.setAttribute('transform',`translate(${x0} ${y0}) scale(${zs}) translate(-480 -292)`);
  if(layers){
   layers.setAttribute('transform',`translate(${x0} ${yBase}) scale(${zoom}) translate(-480 -292)`);
   layers.style.opacity=ease;
   layers.style.pointerEvents=ease>.9?'auto':'none';
   for(const plate of plates)plate.setAttribute('transform','translate(0 '+((1-ease)*(centerY- +plate.dataset.cy))+')');
  }
  // Rotate horizontal slices about their own altitude to keep the vertical axis upright.
  for(const [path,z] of levels){
   const cy=centerY-z;
   path.setAttribute('transform',`matrix(${c} ${k*s} ${-s/k} ${c} ${centerX*(1-c)+s*cy/k} ${cy*(1-c)-k*s*centerX})`);
  }
  if(mesh.angle!==angle){
   const project=p=>{
    const [x,y]=rotate(p);
    return terrainPoint([centerX+x,centerY+y]);
   };
   mesh.wire.setAttribute('d',mesh.strips.map(strip=>'M'+strip.map(project).join('L')).join(''));
   mesh.dots.setAttribute('d',mesh.samples.map(p=>'M'+project(p)+'h.2').join(''));
   mesh.angle=angle;
  }
  const nodes=anchors.map(p=>{
   const [x,y]=rotate(p);
   return [x0+x*zs,y0+y*zs];
  });
  if(drop){
   const cy=+drop.dataset.cy,ratio=+drop.dataset.rx/410,p=anchors[marker];
   drop.style.opacity=cy?ease:0;
   if(cy){
    const [gx,gy]=rotate(p),tx=x0+gx*ratio*zoom,ty=yBase+(cy-centerY+(gy+p[2])*ratio)*zoom;
    drop.querySelector('path').setAttribute('d',terrainLine([nodes[marker],[tx,ty]]));
    drop.querySelector('ellipse').setAttribute('transform','translate('+terrainPoint([tx,ty])+')');
   }
  }
  const chosen=scene?marker:family;
  const boxes=terrainBoxes(nodes,chosen,scene);
  pins.forEach((pin,i)=>{
   const [x,y]=nodes[i],box=boxes[i];
   const outside=x<0||x>terrainW||y<0||y>terrainH;
   pin.style.display=outside?'none':'';
   const end=terrainRange(x,box.x+5,box.x+box.w-5);
   const ey=box.y>y?box.y:box.y+box.h;
   pin.querySelector('.fui-leader').setAttribute('d',terrainLine([[x,y],[x,ey],[end,ey]]));
   pin.querySelector('g').setAttribute('transform','translate('+terrainPoint([x,y])+')');
   function move(selector,a,b){
    const item=pin.querySelector(selector);
    if(item){item.setAttribute('x',a);item.setAttribute('y',b);}
   }
   move('rect',box.x,box.y);
   move('.fui-label',box.x+box.w/2,box.y+box.h/2+4.4);
   move('.fui-tag',x+17,y+19);
  });
  for(const link of links)link.setAttribute('d',relationPath(nodes[link.dataset.a],nodes[link.dataset.b]));
  readout.textContent=fmt(Math.round(zoom*100))+'٪';
  readout.title='زاویهٔ چرخش '+fmt((Math.round(angle*180/Math.PI)%360+360)%360)+' درجه';
  bar.querySelector('[data-view="in"]').disabled=zoom>=3.5;
  bar.querySelector('[data-view="out"]').disabled=zoom<=.7;
 }
 function schedule(){
  if(!frame)frame=requestAnimationFrame(()=>{frame=0;draw();});
 }
 function local(e){
  const rect=stage.getBoundingClientRect();
  return [(e.clientX-rect.left)*terrainW/rect.width-centerX,(e.clientY-rect.top)*terrainH/rect.height-centerY];
 }
 function gesture(){
  const [a,b]=[...fingers.values()];
  if(!b)return {x:a[0],y:a[1],distance:0};
  return {x:(a[0]+b[0])/2,y:(a[1]+b[1])/2,distance:Math.hypot(b[0]-a[0],b[1]-a[1])};
 }
 stage.addEventListener('pointerdown',e=>{
  if(e.button!==0||fingers.size>=2)return;
  if(!fingers.size)dragging=false;
  fingers.set(e.pointerId,local(e));
  e.target.setPointerCapture(e.pointerId);
  start=gesture();
  if(fingers.size===2)dragging=true;
 });
 stage.addEventListener('pointermove',e=>{
  if(!fingers.has(e.pointerId))return;
  fingers.set(e.pointerId,local(e));
  const now=gesture(),dx=now.x-start.x,dy=now.y-start.y;
  if(!dragging&&Math.hypot(dx,dy)*stage.clientWidth/terrainW<4)return;
  dragging=true;
  stage.classList.add('moving');
  if(fingers.size===2||e.shiftKey){
   if(start.distance>0)zoomAt(state.zoom*now.distance/start.distance,start.x,start.y);
   state.x+=dx;state.y+=dy;
  }else{
   state.angle+=dx*Math.PI/420;
   if(state.zoom>1)state.y+=dy;
  }
  start=now;
  schedule();
 });
 function release(e){
  if(!fingers.delete(e.pointerId))return;
  if(fingers.size)start=gesture();
  else stage.classList.remove('moving');
 }
 for(const name of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(name,release);
 stage.addEventListener('click',e=>{
  if(dragging&&e.detail){e.stopPropagation();e.preventDefault();}
 },true);
 stage.addEventListener('wheel',e=>{
  e.preventDefault();
  const delta=e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?500:1);
  zoomAt(state.zoom*Math.exp(-terrainRange(delta,-200,200)*.0017),...local(e));
  schedule();
 },{passive:false});
 stage.addEventListener('keydown',e=>{
  const key={ArrowLeft:'left',ArrowRight:'right','+':'in','=':'in','-':'out','0':'reset'}[e.key];
  if(key&&!e.ctrlKey&&!e.metaKey){e.preventDefault();command(key);}
 });
 return {load(markup,open=false){
  stage.innerHTML=markup;
  layers=stage.querySelector('.disc-layers');
  plates=layers?[...layers.querySelectorAll('.fui-plate')]:[];
  drop=stage.querySelector('.fui-drop');
  spreadGoal=open&&layers?1:0;
  if(!layers)spread=0;
  openLayers();
  surface=stage.querySelector('.disc-surface');
  levels=[...surface.querySelectorAll('.fui-contour')].map(path=>[path,+path.dataset.height]);
  mesh={...discMeshes.get(surface.dataset.key),wire:surface.querySelector('.disc-wire'),dots:surface.querySelector('.disc-dots'),angle:0};
  const locations=scene?sceneRecords.map(r=>r.pin):points;
  anchors=locations.map(([u,v],i)=>{
   const z=scene?sceneHeight(u,v):(values[windowId][i].value??0)/100;
   return [...terrainProject(u,v,z),z*156];
  });
  pins=locations.map((_,i)=>stage.querySelector('['+(scene?'data-marker':'data-peak')+'="'+i+'"]'));
  links=stage.querySelectorAll('.fui-relation');
  const current=scene?activeScene+'/'+marker:family;
  if(previousSelection!==current&&state.zoom>1){
   const [x,y,z]=anchors[scene?marker:family],c=Math.cos(state.angle),s=Math.sin(state.angle);
   const px=state.zoom*(c*(x-centerX)-s*(y-centerY+z)*394/195);
   const py=state.zoom*(s*(x-centerX)*195/394+c*(y-centerY+z)-z);
   if(Math.abs(px+state.x)>435||Math.abs(py+state.y)>235){state.x=-px;state.y=-py;}
  }
  previousSelection=current;
  draw();
 }};
}

const terrainW=960,terrainH=560,terrainN=128;
const terrainCache=new Map(),discMeshes=new Map();
const centerX=480,centerY=292;
const terrainPoint=coords=>coords.map(n=>n.toFixed(1)).join(',');
const terrainLine=points=>'M'+points.map(terrainPoint).join('L');
const terrainRange=(v,lo,hi)=>Math.max(lo,Math.min(v,hi));
function terrainProject(u,v,z=0){
 const x=2*u-1,y=2*v-1;
 return [centerX+394*x*Math.sqrt(1-y*y*.5),centerY+195*y*Math.sqrt(1-x*x*.5)-z*156];
}
function texture(u,v){
 return .078*Math.sin(21*u+13*v)*Math.cos(17*v-4*u)+.034*Math.sin(36*u-17*v)*Math.sin(28*v+3*u)+.012*Math.cos(55*v+47*u);
}
function sceneHeight(u,v){
 const h=sceneProfiles[activeScene].hills.reduce((sum,[x,y,amp,ku,kv])=>sum+amp*Math.exp(-((u-x)**2*ku*1.48+(v-y)**2*kv*1.42)),0);
 const coast=Math.min(1,Math.min(u,v,1-u,1-v)*10);
 return terrainRange(h*(1+texture(u,v)*1.62)*coast,0,1.06);
}
const familyRadii=points.map(([x,y],i)=>Math.min(...points.flatMap(([u,v],j)=>j===i?[]:[Math.hypot(u-x,v-y)]))*.99);
function familyTerrain(stats){
 return (u,v)=>{
  const coast=Math.min(1,Math.min(u,v,1-u,1-v)*15);
  const distortion=texture(u,v);
  return coast*points.reduce((high,[x,y],i)=>{
   const value=stats[i].value;
   if(!value)return high;
   const dx=u-x,dy=v-y,distance=Math.hypot(dx,dy)/familyRadii[i];
   if(distance>=1)return high;
   const angle=Math.atan2(dy,dx);
   const r=Math.min(1,distance*(1+(.28*Math.sin(3*angle+i)+distortion*2.2+.11*Math.cos(6*angle-i))*(1-distance)));
   return Math.max(high,(value/100)*(1-r*r)**3);
  },0);
 };
}
// Join marching-square edge intersections before projecting each contour onto the disc.
function contourPaths(height,kind){
 const n=terrainN,stride=n+1,grid=new Float32Array(stride*stride);
 for(let y=0;y<=n;y++)for(let x=0;x<=n;x++)grid[y*stride+x]=height(x/n,y/n);
 const contours=[];
 for(let step=1;step<=75;step++){
  const z=step*.014,neighbors=new Map(),coords=new Map();
  function join(a,b){
   if(!neighbors.has(a))neighbors.set(a,[]);
   if(!neighbors.has(b))neighbors.set(b,[]);
   neighbors.get(a).push(b);
   neighbors.get(b).push(a);
  }
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){
   const i=y*stride+x,a=grid[i],b=grid[i+1],c=grid[i+stride+1],d=grid[i+stride];
   if(Math.max(a,b,c,d)<z||Math.min(a,b,c,d)>=z)continue;
   const cuts=[];
   function hit(id,u,v){
    if(!coords.has(id))coords.set(id,terrainPoint(terrainProject(u/n,v/n,z)));
    cuts.push(id);
   }
   if((a>=z)!==(b>=z))hit(2*i,x+(z-a)/(b-a),y);
   if((b>=z)!==(c>=z))hit(2*i+3,x+1,y+(z-b)/(c-b));
   if((c>=z)!==(d>=z))hit(2*(i+stride),x+(z-d)/(c-d),y+1);
   if((a>=z)!==(d>=z))hit(2*i+1,x,y+(z-a)/(d-a));
   if(cuts.length===2)join(...cuts);
   if(cuts.length===4){
    const same=((a+b+c+d)/4>=z)===(a>=z);
    join(cuts[0],cuts[same?1:3]);
    join(cuts[2],cuts[same?3:1]);
   }
  }
  let path='';
  for(const start of neighbors.keys()){
   let current=start;
   path+='M';
   while(neighbors.has(current)){
    path+=coords.get(current)+' ';
    const [left,right]=neighbors.get(current);
    neighbors.delete(current);
    current=neighbors.has(left)?left:right;
   }
   path+='Z';
  }
  if(!path)break;
  const bright=step%9===0;
  const light=Math.round(10+z*z*56);
  contours.push('<path data-height="'+(z*156)+'" class="fui-contour'+(bright?' major':'')+'" fill-rule="evenodd" fill="hsl(222 49% '+light+'%)" fill-opacity="'+(.17+.055*z)+'" stroke="url(#'+kind+'-ice)" stroke-opacity="'+(bright?.88:.30+z*.47)+'" stroke-width="'+(bright?1.44:.71+z*.36)+'" d="'+path+'"/>');
 }
 return contours.join('');
}
function bezel(kind){
 const ellipse=(rx,ry,offset,stroke,width,opacity=1,fill='none',dash='')=>
  '<ellipse cx="480" cy="'+(centerY+offset)+'" rx="'+rx+'" ry="'+ry+'" fill="'+fill+'" stroke="'+stroke+'" stroke-width="'+width+'" opacity="'+opacity+'" stroke-dasharray="'+(dash||'none')+'"/>';
 const rim='url(#'+kind+'-rim)';
 let s='';
 for(let i=26;i>0;i-=2)s+=ellipse(431,218,i,i%8===0?'#272738':'#11101b',2);
 s+=ellipse(436,221,13,'#635f85',.65,.65,'none','95 8 2 14 61 93');
 s+=ellipse(427,215,0,'#353445',12,1,'#0c0c17');
 s+=ellipse(425,213,0,rim,8,.55)+ellipse(424,212,0,rim,2.8)+ellipse(419,209,0,'#5c638b',.7);
 s+=ellipse(406,201,0,'#586395',.8,.7,'url(#'+kind+'-well)');
 for(const [a,radius] of [[1.83,71],[5.6,53],[3.4,47],[.81,32]]){
  const x=480+424*Math.cos(a),y=centerY+212*Math.sin(a);
  const rotate=Math.atan2(-Math.cos(a)*.5,Math.sin(a))*180/Math.PI;
  s+='<g transform="translate('+x+' '+y+') rotate('+rotate+')"><ellipse rx="'+radius+'" ry="9" fill="url(#'+kind+'-glint)"/><ellipse rx="'+radius*.67+'" ry="2.15" fill="url(#'+kind+'-glint)"/></g>';
 }
 s+=ellipse(412,204,0,'#7a83b7',1,.75,'none','1 5 1 5 8 5');
 s+=ellipse(449,228,0,'#807fa4',2,.56,'none','30 88 3 8 4 35 68 142');
 for(let i=0;i<360;i++){
  const angle=i*Math.PI/180;
  const polar=r=>[480+r*Math.cos(angle),centerY+r*.5*Math.sin(angle)];
  const r=i%30===0?449:i%5===0?442:438;
  s+='<path d="'+terrainLine([polar(434),polar(r)])+'" stroke="'+(i%30===0?'#e1deff':'#777ca5')+'" stroke-width="'+(i%5===0?1.6:.7)+'" opacity=".72"/>';
 }
 for(const a of [.48,2.97,4.89]){
  const radial=r=>[480+r*Math.cos(a),centerY+r*.5*Math.sin(a)];
  s+='<path d="'+terrainLine([radial(288),radial(474)])+'" stroke="#bac8ff" stroke-width="1.15" opacity=".74"/>';
 }
 for(let i=1;i<=6;i++)s+=ellipse(i*63,i*31.5,0,'#707ab8',.72,.35,'none','2 6');
 for(let i=0;i<16;i++){
  const a=i*Math.PI/8;
  s+='<path d="M480 292L'+terrainPoint([480+399*Math.cos(a),292+197*Math.sin(a)])+'" stroke="#6772a5" opacity=".22" stroke-width=".8"/>';
 }
 return s;
}
function terrainSurface(kind,key,height){
 const cacheKey=kind+'-'+key;
 if(terrainCache.has(cacheKey))return terrainCache.get(cacheKey);
 let light='',dots='';
 const strips=[],samples=[];
 for(let i=1;i<84;i++){
  const u=i/84;
  const strip=[];
  for(let j=0;j<=84;j++){
   const v=j/84,z=height(u,v);
   const p=[...terrainProject(u,v,z),z*156];
   if(j%4===0&&i%3===0)samples.push(p);
   if(z>.055)strip.push(p);
   else if(strip.length){strips.push(strip.slice());strip.length=0;}
  }
 }
 discMeshes.set(cacheKey,{strips,samples});
 light=strips.map(strip=>terrainLine(strip.map(p=>p.slice(0,2)))).join('');
 dots=samples.map(p=>'M'+terrainPoint(p.slice(0,2))+'h.2').join('');
 const html='<g class="disc-surface" data-key="'+cacheKey+'" pointer-events="none">'+bezel(kind)+contourPaths(height,kind)+
  '<path class="disc-wire" d="'+light+'" fill="none" stroke="#ffddbf" opacity=".13" stroke-width=".62"/><path class="disc-dots" d="'+dots+'" stroke="#ffddbf" stroke-linecap="round" stroke-width="1.45" opacity=".52"/></g>';
 terrainCache.set(cacheKey,html);
 return html;
}
function terrainFrame(kind,title,stage){
 return `<svg class="fui-terrain fui-${kind}" viewBox="0 0 ${terrainW} ${terrainH}" dir="ltr" role="group" aria-label="${auditText(title)}">
 <defs>
 <linearGradient id="${kind}-ice" x1="0" y1="0" x2="1" y2=".6">
 <stop stop-color="#c39b7b"/><stop offset=".34" stop-color="#e6b38b"/><stop offset=".56" stop-color="#fff3ef"/><stop offset=".72" stop-color="#f4c19e"/><stop offset="1" stop-color="#c39b7b"/></linearGradient>
 <linearGradient id="${kind}-rim" x1=".12" y1=".08" x2=".82" y2=".95">
 <stop stop-color="#242239"/><stop offset=".18" stop-color="#9da9ff"/><stop offset=".3" stop-color="#475186"/><stop offset=".52" stop-color="#363862"/><stop offset=".73" stop-color="#b2c6ff"/><stop offset=".79" stop-color="#707fc6"/><stop offset="1" stop-color="#393353"/></linearGradient>
 <radialGradient id="${kind}-glint"><stop stop-color="#ecf3ff" stop-opacity=".96"/><stop offset=".46" stop-color="#98adff" stop-opacity=".45"/><stop offset="1" stop-color="#597bff" stop-opacity="0"/></radialGradient><radialGradient id="${kind}-well"><stop stop-color="#20213d"/><stop offset=".72" stop-color="#101226"/><stop offset="1" stop-color="#0a0a13"/></radialGradient>
 <pattern id="${kind}-missing" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 4L4 0" stroke="#b0b6db"/></pattern>
 </defs><text class="fui-caption" direction="ltr" x="27" y="33">${stage}</text>`;
}
function terrainBoxes(nodes,chosen,wide){
 const boxes=[],out=[];
 const intersects=(a,b)=>a.x<b.x+b.w&&a.x+a.w>b.x&&a.y<b.y+b.h&&a.y+a.h>b.y;
 const order=[chosen,...nodes.map((_,i)=>i).filter(i=>i!==chosen)];
 for(const i of order){
  const [x,y]=nodes[i];
  const w=wide?151:i===chosen?119:44,h=wide?34:i===chosen?30:23;
  let best=null,score=Infinity;
  for(const dy of [-49,-69,24,51,-93,76])for(const dx of [17,-w-17,-w/2]){
   const box={x:terrainRange(x+dx,35,terrainW-35-w),y:terrainRange(y+dy,51,terrainH-45-h),w,h};
   const overlap=boxes.filter(b=>intersects(box,b)).length;
   const cover=nodes.filter(([a,b])=>intersects(box,{x:a-9,y:b-9,w:18,h:18})).length;
   const cost=2000*overlap+370*cover+Math.abs(dy)+.09*Math.abs(dx+w/2);
   if(cost<score){score=cost;best=box;}
  }
  boxes.push({x:best.x-4,y:best.y-4,w:best.w+8,h:best.h+8});
  out[i]=best;
 }
 return out;
}
function terrainPin(kind,i,node,box,{label,full,selected,missing=false,zero=false,dim=false,hue,icon='',tag=''}){
 const [x,y]=node,attr=kind==='scene'?'data-marker':'data-peak',cls=kind==='scene'?'landmark':'svg-button';
 const end=terrainRange(x,box.x+5,box.x+box.w-5),ey=box.y>y?box.y:box.y+box.h;
 const pinRadius=kind==='scene'?12:4.5;
 const point=(missing&&!icon)?'<path d="M0 -8L8 0 0 8 -8 0Z" fill="url(#'+kind+'-missing)" stroke="currentColor"/>':
 '<circle class="fui-core" r="'+pinRadius+'" '+(zero?'fill="#141e28"':'')+' />'+(icon?'<g class="fui-glyph">'+icon+'</g>':'');
 return '<g class="'+cls+' fui-node'+(selected?' is-selected':'')+(missing?' is-missing':'')+'" '+attr+'="'+i+'" role="button" aria-pressed="'+selected+'" aria-label="'+auditText(full)+'" tabindex="0" style="--beacon:'+hue+'" opacity="'+(dim?.42:1)+'"><title>'+auditText(full)+'</title>'+
 '<path class="fui-leader" d="'+terrainLine([[x,y],[x,ey],[end,ey]])+'"/><g transform="translate('+terrainPoint(node)+')"><ellipse rx="'+(selected?43:19)+'" ry="'+(selected?21:9)+'" stroke="currentColor" stroke-opacity=".58" fill="currentColor" fill-opacity=".07"/><ellipse rx="'+(selected?34:15)+'" ry="'+(selected?17:7)+'" stroke="currentColor" stroke-opacity=".53" stroke-dasharray="2 4" fill="none"/><circle class="fui-beacon-wash" r="'+(selected?26:18)+'"/><circle class="fui-ring" r="'+(selected?18:kind==='scene'?16:10)+'"/>'+point+'</g>'+
 '<rect class="fui-label-frame" x="'+box.x+'" y="'+box.y+'" width="'+box.w+'" height="'+box.h+'" rx="5"/><text class="fui-label" x="'+(box.x+box.w/2)+'" y="'+(box.y+box.h/2+4.4)+'" text-anchor="middle" direction="'+(icon?'rtl':'ltr')+'">'+auditText(label)+'</text>'+
 (tag?'<text class="fui-tag" x="'+(x+17)+'" y="'+(y+19)+'">'+auditText(tag)+'</text>':'')+'</g>';
}
function relationPath(a,b){
 const dx=(b[0]-a[0])*.48;
 const arch=Math.min(a[1],b[1])-18;
 return 'M'+terrainPoint(a)+'Q'+terrainPoint([a[0]+dx,arch])+' '+terrainPoint(b);
}
function landscape(){
 const vals=values[windowId],active=overlay===''?[]:cases[+overlay][2];
 const height=familyTerrain(vals);
 const nodes=points.map(([u,v],i)=>terrainProject(u,v,(vals[i].value??0)/100));
 const boxes=terrainBoxes(nodes,family,false);
 let s=terrainFrame('family','میدان خطوط تراز نرخ مشاهدهٔ چهارده خانواده','CPS–G / W0'+(windowId+1));
 s+=terrainSurface('family',String(windowId),height);
 const order=points.map((_,i)=>i).filter(i=>i!==family).concat(family);
 for(const i of order){
  const f=families[i],val=vals[i].value,selected=i===family,related=active.includes(i+1);
  s+=terrainPin('family',i,nodes[i],boxes[i],{label:f.id+(selected?' · '+pct(val):''),full:f.id+' · '+f.name+' · '+pct(val),selected,missing:val===null,zero:val===0,dim:overlay!==''&&!related&&!selected,hue:selected?'#ff9669':related?'#efd296':'#acbfff'});
 }
 return s+'</svg>';
}
// Layers under the lived terrain, shown separated in the technology-role view.
const sceneStack=[
 {name:'توجه و تجربهٔ اکنون',notes:['آرایش توجه، معنا و امکان کنش'],layer:'توجه و تجربهٔ اکنون',rx:185},
 {name:'عادت‌های تفسیر و اعتماد',notes:['مسیر آشنای تفسیر و مرجع اعتماد'],layer:'عادت‌های تفسیر و اعتماد',rx:185},
 {name:'حافظه، هویت و تاریخ زیسته',notes:['رسوب، فرسایش و بازآرایی در طول زمان'],layer:'حافظه، هویت و تاریخ زیسته',rx:185},
 {name:'بستر مشترک صحنه',notes:['شرایط واقعی، بدن، محیط اجتماعی و نهادی'],layer:'واحد تحلیل و زمینهٔ مشترک',rx:197},
 {name:'زیرساخت داده و فناوری',notes:['داده، محاسبه، شبکه و پلتفرم','مالکیت، کنترل و دسترسی'],role:1,rx:212}
];
const stackY=i=>290+38*i;
const stackChosen=(item)=>item.role?roleId===item.role:sceneRecords[marker].layer===item.layer;
function sceneStackSvg(){
 let s='<g class="disc-layers" style="opacity:0">',labels='';
 for(let i=sceneStack.length-1;i>=0;i--){
  const item=sceneStack[i],cy=stackY(i),rx=item.rx,ry=rx/2,chosen=stackChosen(item);
  s+='<g class="fui-plate'+(item.role?' is-tech':'')+(chosen?' is-selected':'')+'" data-cy="'+cy+'">'+
   '<ellipse class="fui-plate-wall" cx="480" cy="'+(cy+6)+'" rx="'+rx+'" ry="'+ry+'"/>'+
   '<ellipse class="fui-plate-top" cx="480" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'"/>'+
   '<ellipse class="fui-plate-ring" cx="480" cy="'+cy+'" rx="'+rx*.86+'" ry="'+ry*.86+'"/>'+
   (item.role?'<g class="fui-plate-badge"><circle cx="480" cy="'+(cy+ry-22)+'" r="10"/><text x="480" y="'+(cy+ry-17.5)+'" text-anchor="middle">'+fmt(item.role)+'</text></g>':'')+'</g>';
  const left=i%2===1,w=214,h=22+item.notes.length*15,x=left?14:terrainW-14-w,y=cy-h/2,edge=480+(left?-rx:rx);
  const full=item.name+' · '+item.notes.join(' · ');
  labels+='<g class="fui-plate-label'+(chosen?' is-selected':'')+'" data-plate="'+i+'" role="button" tabindex="0" aria-pressed="'+chosen+'" aria-label="'+auditText(full)+'"><title>'+auditText(full)+'</title>'+
   '<path class="fui-plate-leader" d="'+terrainLine([[edge,cy],[left?x+w:x,cy]])+'"/><circle class="fui-plate-dot" cx="'+edge+'" cy="'+cy+'" r="3"/>'+
   '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="5"/>'+
   '<text class="fui-plate-name" x="'+(x+w/2)+'" y="'+(y+18)+'" text-anchor="middle" direction="rtl">'+auditText(item.name)+'</text>'+
   item.notes.map((note,n)=>'<text class="fui-plate-note" x="'+(x+w/2)+'" y="'+(y+33+n*15)+'" text-anchor="middle" direction="rtl">'+auditText(note)+'</text>').join('')+'</g>';
 }
 return s+labels+'</g>';
}
function sceneSvg(){
 const nodes=sceneRecords.map(({pin:[u,v]})=>terrainProject(u,v,sceneHeight(u,v)));
 const boxes=terrainBoxes(nodes,marker,true);
 let s=terrainFrame('scene','نقشهٔ موقعیت‌مند '+sceneProfiles[activeScene].title,'SCENE / W0'+(windowId+1));
 const stacked=activeScene==='library';
 if(stacked)s+=sceneStackSvg();
 s+=terrainSurface('scene',activeScene,sceneHeight);
 if(stacked){
  const under=sceneStack.findIndex(item=>item.layer===sceneRecords[marker].layer);
  s+='<g class="fui-drop" data-cy="'+(under<0?0:stackY(under))+'" data-rx="'+(under<0?0:sceneStack[under].rx)+'" style="opacity:0"><path d="M0 0"/><ellipse rx="7" ry="3.5"/></g>';
 }
 for(const [a,b,type] of sceneProfiles[activeScene].links){
  if(activeScene==='library'&&stateOf(sceneRecords[type==='protection'?b:a],windowId)==='missing')continue;
  s+='<path class="fui-relation '+(activeScene==='library'?type:'planned')+'" data-a="'+a+'" data-b="'+b+'" d="'+relationPath(nodes[a],nodes[b])+'"/>';
 }
 const order=sceneRecords.map((_,i)=>i).filter(i=>i!==marker).concat(marker);
 for(const i of order){
  const r=sceneRecords[i],st=stateOf(r,windowId),selected=i===marker;
  const tone=st==='protection'?'#86dcc9':st==='hypothesis'?'#f2a58c':st==='missing'?'#aab0c7':'#b3ccff';
  s+=terrainPin('scene',i,nodes[i],boxes[i],{label:r.name,full:r.name+' · '+statusNames[st],selected,missing:st==='missing',hue:selected?'#ff9669':tone,icon:symbols[r.icon],tag:sceneLayer==='edt'&&r.role?fmt(r.role):''});
 }
 return s+'</svg>';
}

function choose(i,w=windowId){if(mode==='scene')mode='map';family=i;windowId=w;sub=-1;render();}
function trend(){
 const series=values.map((row,w)=>[10+w*41,row[family].value]);let d='',fresh=true;
 series.forEach(([x,v])=>{if(v===null){fresh=true;return;}d+=(fresh?'M':'L')+x+' '+(56-v*.47);fresh=false;});
 return '<svg viewBox="0 0 145 77" dir="ltr" aria-label="روند نرخ خانواده در چهار بازه"><path d="M8 57H137M8 34H137M8 10H137" stroke="#535159" stroke-dasharray="2 4"/><path d="'+d+'" stroke="#b8accb" stroke-width="2" fill="none"/>'+series.map(([x,v],w)=>'<g><title>بازهٔ '+fmt(w+1)+' · '+pct(v)+'</title>'+(v===null?'<text x="'+x+'" y="53" fill="#ccc9d2">×</text>':'<circle cx="'+x+'" cy="'+(56-v*.47)+'" r="'+(w===windowId?4.1:2.7)+'" fill="'+(w===windowId?'#e6b38b':'#b8accb')+'"/>')+'<text x="'+x+'" y="73" text-anchor="middle" class="sparkval">'+fmt(w+1)+'</text></g>').join('')+'</svg>';
}
const scenePhases=['خط پایه','حین تغییر','پیگیری نخست','پیگیری دوم'];
const roles=['زیرساخت میدان','قابلیت کنشگران','واسطه‌های تجربه','بدن و فناوری','مشاهده و سنجش','حفاظت و بازسازی'];
let sceneRecords=[
 {id:'S01',name:'برجستگی مسئله',question:'چه چیزی در پیش‌زمینه است؟',icon:'salience',pin:[.24,.32],label:[30,74],layer:'توجه و تجربهٔ اکنون',type:'observation',role:5,source:'دفتر ثبت پرسش‌های میز امانت',obs:['موضوع پرسش‌ها در خط پایه ثبت شد.','پرسش دربارهٔ ساعت بازگشایی در دفتر ثبت شد.','در یادداشت پیگیری، پرسش دربارهٔ مدت تعطیلی دیده شد.','در دفتر پیگیری دوم نیز پرسشی دربارهٔ زمان بازگشایی ثبت شد.'],interpret:'ساعت دسترسی در نمونهٔ پرسش‌ها برجسته است. تعمیم به همهٔ مراجعان نیازمند نمونه‌گیری مستقل است.',alt:'ترکیب مراجعه‌کنندگان یا ساعات نمونه‌گیری ممکن است تغییر کرده باشد.'},
 {id:'S02',name:'مرجع اعتماد',question:'برای بررسی خبر به کدام منبع رجوع شد؟',icon:'trust',pin:[.73,.27],label:[610,45],layer:'عادت‌های تفسیر و اعتماد',type:'observation',role:3,source:'یادداشت داوطلبانهٔ بررسی اطلاعیه',obs:['نام منبع در خط پایه ثبت نشد.','مراجعه به صفحهٔ عمومی کتابخانه در یک یادداشت ثبت شد.','یک پاسخ‌دهنده مسیر یافتن اطلاعیه را شرح داد.','یک مراجعه‌کننده زمان اعلام‌شده را با نسخهٔ رسمی تطبیق داد.'],interpret:'رجوع به منبع برای راستی‌آزمایی قابل مشاهده است. میزان اعتمادِ درونی به ابزار سنجش دیگری نیاز دارد.',alt:'سهولت دسترسی یا ترتیب نتایج جست‌وجو می‌تواند انتخاب منبع را توضیح دهد.'},
 {id:'S03',name:'گسل تنش',question:'تعارض میان کدام دو روایت هنوز حل‌نشده است؟',icon:'fault',pin:[.50,.50],label:[323,14],layer:'توجه و تجربهٔ اکنون',type:'hypothesis',role:5,source:'مقایسهٔ دو اطلاعیهٔ تاریخ‌دار',obs:['روایت متعارضی در نمونهٔ خط پایه ثبت نشده است.','دو نسخهٔ اطلاعیه، زمان متفاوتی برای پایان تعطیلی ذکر کرده‌اند.','هر دو زمان در بازنشرهای نمونه دیده شدند.','یک نسخهٔ قدیمی در کنار نسخهٔ تازه بازنشر شد.'],interpret:'تناقض در محتوا روشن است. نسبت‌دادن تعارضِ حل‌نشده به تجربهٔ مراجعان، فرضیه‌ای برای مصاحبه است.',alt:'اختلاف ممکن است حاصل ویرایش معمول برنامهٔ تعمیرات باشد.'},
 {id:'S04',name:'راه بدیل کنش',question:'چه گزینه‌ای در عمل در دسترس بود؟',icon:'path',pin:[.78,.74],label:[637,202],layer:'حفاظت و بازسازی',type:'protection',role:6,source:'فهرست عمومی خدمات جایگزین',obs:['در خط پایه عرضهٔ خدمت جایگزین ثبت نشده است.','امکان تمدید آنلاین در اطلاعیه درج شد.','دسترسی به صفحهٔ تمدید در پیگیری نخست بررسی شد.','امکان تمدید و معرفی شعبهٔ دیگر در فهرست خدمات ثبت شد.'],interpret:'یک امکان قابل‌دسترسی برای عمل وجود دارد. میزان استفاده یا اثر آن بر تصمیم، شاهد جداگانه می‌خواهد.',alt:'وجود مسیر روی وب ممکن است با دسترسی واقعی همهٔ مراجعان یکسان نباشد.'},
 {id:'S05',name:'عادت تفسیر',question:'کدام معنا از تجربهٔ گذشته آشناست؟',icon:'history',pin:[.23,.72],label:[27,220],layer:'حافظه، هویت و تاریخ زیسته',type:'hypothesis',role:null,source:'یادداشت بازگویی تجربهٔ گذشته',obs:['در یک یادداشت به تعطیلی قبلی اشاره شد.','مصاحبهٔ هم‌تراز در این پنجره انجام نشد.','ارجاع به تجربهٔ سال گذشته در یک یادداشت ثبت شد.','یک روایت، زمان بازگشایی را با تجربهٔ قبلی مقایسه کرد.'],interpret:'تجربهٔ پیشین می‌تواند در تفسیر اطلاعیه نقش داشته باشد. پایداری این عادت با مقایسهٔ طولی سنجیده می‌شود.',alt:'شباهت واژگان دو اطلاعیه ممکن است یادآوری را برانگیخته باشد.'},
 {id:'S06',name:'کنشگر موقعیت‌مند',question:'کدام رفتار برای واحد تحلیل ثبت شد؟',icon:'actor',pin:[.50,.79],label:[371,311],layer:'واحد تحلیل و زمینهٔ مشترک',type:'observation',role:null,source:'نمونهٔ ثبت داوطلبانهٔ اقدام مراجعان',obs:['یک درخواست حضوری در دفتر نمونه ثبت شد.','مشاهدهٔ رفتار بعدی در این پنجره در دسترس نیست.','درخواست راهنمایی برای تمدید ثبت شد.','یک درخواست تمدید پس از مشاهدهٔ اطلاعیه ثبت شد.'],interpret:'رخداد رفتاری در محدودهٔ نمونه قابل ثبت است. برای نسبت‌دادن تصمیم به اطلاعیه باید مواجهه و تبیین‌های رقیب بررسی شوند.',alt:'موعد تحویل کتاب ممکن است به‌تنهایی درخواست تمدید را توضیح دهد.'}
];
const librarySceneRecords=sceneRecords;
const sceneProfiles={
 library:{title:'پروندهٔ کتابخانه',unit:'مراجعان نمونه',goal:'اطلاع‌رسانی تعمیرات',hills:[[.63,.32,.88,24,17],[.24,.62,.56,25,26],[.84,.69,.36,52,24],[.33,.25,.32,35,48]],links:[[2,5,'hypothesis'],[5,3,'protection']]},
 moth:{title:'پروانه',unit:'بازیکن در تکلیف دنبال‌کردن چند محرک',goal:'توجه انتخابی و دنبال‌کردن اهداف',hills:[[.24,.25,.88,32,28],[.6,.33,.55,32,27],[.73,.69,.72,30,19],[.32,.68,.38,26,34]],links:[[0,1,'hypothesis'],[1,2,'observation']],nodes:[
  ['رهگیری هدف‌ها','salience','observation',.24,.25,'ثبت شناسهٔ اهدافی که بازیکن در پایان انتخاب می‌کند','دقت انتخاب اهداف'],
  ['تداخل محرک‌ها','fault','hypothesis',.60,.33,'ثبت نزدیکی هدف و محرک غیرهدف هنگام هم‌پوشانی','خطای جایگزینی'],
  ['پاسخ نهایی','actor','observation',.73,.69,'ثبت آرایش انتخاب‌ها در پایان هر آزمون','تعداد هدف صحیح'],
  ['بازخورد آزمون','path','protection',.32,.68,'ثبت زمان نمایش بازخورد پس از پاسخ','دسترسی به بازخورد']]},
 harmo:{title:'هارمو',unit:'بازیکن در توالی محرک‌های تکلیف n-back',goal:'حافظهٔ کاری و به‌روزرسانی',hills:[[.20,.56,.64,28,12],[.43,.30,.93,38,27],[.8,.29,.45,24,35],[.7,.74,.72,30,23]],links:[[0,1,'hypothesis'],[1,3,'observation'],[2,3,'hypothesis']],nodes:[
  ['جریان محرک','salience','observation',.20,.56,'ثبت ترتیب و زمان نمایش محرک‌ها','ترتیب محرک‌ها'],
  ['به‌روزرسانی حافظه','history','hypothesis',.43,.30,'ثبت فاصله تا محرک مرجع و نگه‌داری آن در تکلیف','دقت به تفکیک N'],
  ['محرکِ مشابه','fault','hypothesis',.80,.29,'ثبت محرک‌های مشابهی که مطابق هدف این دور نیستند','پاسخ اشتباه به محرک مشابه'],
  ['پاسخ تطبیق','actor','observation',.70,.74,'ثبت تشخیص تطبیق در توالی','اصابت، خطای هشدار و زمان پاسخ']]},
 sculpture:{title:'اسکالپچر',unit:'بازیکن در یک دور از تکلیف برنامه‌ریزی',goal:'برنامه‌ریزی و بازنگری مسیر عمل',hills:[[.24,.32,.55,25,29],[.59,.23,.91,29,25],[.43,.72,.44,31,16],[.83,.59,.65,36,32]],links:[[0,1,'hypothesis'],[1,2,'observation'],[2,3,'protection']],nodes:[
  ['خواندن قیدها','salience','observation',.24,.32,'ثبت قواعد و وضعیت آغازین پازل','شرایط مسئله'],
  ['برنامهٔ حرکت','history','hypothesis',.59,.23,'ثبت فاصله شروع تا اولین حرکت و الگوی حرکت‌ها','زمان برنامه‌ریزی و توالی'],
  ['گلوگاه حرکت','fault','hypothesis',.43,.72,'ثبت حرکت نامعتبر یا بازگشت از یک مسیر','حرکت اضافی و بن‌بست'],
  ['مسیر اصلاح','path','protection',.83,.59,'ثبت راه جایگزین و نحوهٔ بازگشت به مسیر حل','تعداد بازنگری‌های مسیر']]},
 mole:{title:'موشکوب',unit:'بازیکن در توالی آزمون‌های توجه پایدار',goal:'حفظ توجه در طول تکلیف',hills:[[.30,.24,.71,29,30],[.66,.35,.74,23,29],[.53,.71,.64,31,26],[.16,.65,.38,38,32]],links:[[0,1,'hypothesis'],[1,2,'observation']],nodes:[
  ['رویداد هدف','salience','observation',.30,.24,'ثبت ظهور محرک هدف در خط زمانی','زمان و شمار رویداد هدف'],
  ['افت تمرکز','fault','hypothesis',.66,.35,'بررسی فراز و فرود پاسخ در بخش‌های مختلف تکلیف','پاسخ‌های جاافتاده بر حسب بازه'],
  ['ثبت واکنش','actor','observation',.53,.71,'ثبت واکنش هم‌زمان با محرک سازگار','زمان واکنش'],
  ['محرک غیرهدف','trust','observation',.16,.65,'ثبت محرک مشاهده‌شده‌ای که پاسخ لازم ندارد','پاسخ به غیرهدف']]},
 memora:{title:'ممورا',unit:'بازیکن در یک دور از یادآوری الگوی دیداری',goal:'حافظهٔ کوتاه‌مدتِ دیداری',hills:[[.19,.35,.81,26,26],[.48,.57,.53,30,21],[.77,.36,.83,26,35],[.65,.78,.39,37,29]],links:[[0,1,'hypothesis'],[1,2,'hypothesis']],nodes:[
  ['ارائهٔ الگو','salience','observation',.19,.35,'ثبت الگوی ارائه‌شده و مدت مشاهده','اندازه و مدت ارائه'],
  ['فاصلهٔ نگه‌داری','history','hypothesis',.48,.57,'ثبت زمان بین پایان نمایش و شروع پاسخ','مدت تأخیر'],
  ['بازسازی الگو','actor','observation',.77,.36,'مقایسهٔ الگوی بازسازی‌شده با الگوی مرجع','اجزای صحیح و جابه‌جایی'],
  ['بازخورد بازسازی','path','protection',.65,.78,'ثبت نوع بازخورد و زمان نمایش','دسترسی به مقایسهٔ پاسخ']]},
 magic:{title:'مجیکا',unit:'بازیکن در آزمون یادگیری تداعی‌ها',goal:'حافظهٔ رویدادی و یادگیری تداعی',hills:[[.30,.37,.87,25,20],[.59,.19,.63,38,29],[.76,.66,.72,31,19],[.29,.75,.49,29,34]],links:[[0,2,'hypothesis'],[2,3,'observation']],nodes:[
  ['ثبت زوج محرک','salience','observation',.30,.37,'ثبت زوجِ ارائه‌شده در مرحلهٔ یادگیری','شمار و ترتیب زوج‌ها'],
  ['بافت یادگیری','trust','observation',.59,.19,'ثبت همراهی نشانه با موقعیت ارائه','نشانه‌های بافتی'],
  ['بازیابی تداعی','history','hypothesis',.76,.66,'بررسی پاسخ به نشانهٔ بازیابی','دقت یادآوری زوج'],
  ['پاسخ و خطا','actor','observation',.29,.75,'ثبت پاسخ، عدم پاسخ و جایگزینی','نوع خطای بازیابی']]},
 galaxy:{title:'کهکشان',unit:'بازیکن در تکلیف اتصال ترتیبی',goal:'سرعت پردازش در توالی دیداری',hills:[[.19,.63,.54,40,28],[.45,.31,.93,34,25],[.69,.55,.72,24,29],[.82,.77,.34,31,29]],links:[[0,1,'hypothesis'],[1,2,'observation'],[2,3,'observation']],nodes:[
  ['بررسی آرایش','salience','observation',.19,.63,'ثبت نمای محرک‌ها در ابتدای دور','تعداد عناصر میدان'],
  ['جست‌وجوی گام بعد','history','hypothesis',.45,.31,'ثبت فاصلهٔ زمانی بین دو اتصال معتبر','زمان هر گام'],
  ['توالی اتصال','actor','observation',.69,.55,'ثبت ترتیب اتصال محرک‌ها','زمان تکمیل'],
  ['اصلاح اتصال','path','protection',.82,.77,'ثبت انتخاب نامعتبر و زمان اصلاح','تعداد خطا و زمان اصلاح']]},
 odd:{title:'اگلت',unit:'بازیکن در یک مسئلهٔ یافتن عضو متفاوت',goal:'استدلال منطقی و تشخیص قاعده',hills:[[.22,.31,.74,32,27],[.57,.24,.91,29,26],[.44,.68,.61,30,25],[.76,.6,.54,39,26]],links:[[0,1,'hypothesis'],[1,2,'hypothesis'],[2,3,'observation']],nodes:[
  ['وارسی ویژگی‌ها','salience','observation',.22,.31,'ثبت گروه محرک‌ها و ویژگی‌های قابل مشاهده','تعداد و نوع ویژگی‌ها'],
  ['فرضیهٔ قاعده','history','hypothesis',.57,.24,'ثبت نشانه‌هایی که از قاعدهٔ پیشنهادی پشتیبانی می‌کنند','توجیه یا الگوی انتخاب'],
  ['مورد ناسازگار','fault','hypothesis',.44,.68,'بررسی ویژگی‌ای که با قاعده نمی‌خواند','نوع تفاوت'],
  ['انتخاب پاسخ','actor','observation',.76,.60,'ثبت انتخاب و زمان آن','دقت و زمان پاسخ']]}
};
let activeScene='library';
const gamePhases=['آشنایی با تکلیف','اجرای نخست','اجرای دوم','مرور تکلیف'];
for(const profile of Object.values(sceneProfiles)){
 if(!profile.nodes)continue;
 profile.records=profile.nodes.map(([name,icon,type,x,y,operation,metric],i)=>({
  id:'S0'+(i+1),name,icon,type,pin:[x,y],role:null,layer:'تجربهٔ بازیکن و طراحی تکلیف',
  question:operation+' چگونه انجام می‌شود؟',
  source:'طرح نمایشی ثبت رویداد · '+profile.title,
  obs:gamePhases.map((phase,w)=>w===0?'در مرحلهٔ آشنایی هنوز اندازه‌گیری ثبت نشده است.':phase+' · دادهٔ واقعی وارد نشده است. دادهٔ پیشنهادی: '+metric+'.'),
  interpret:'متغیر پیشنهادی برای بررسی · '+metric+'. نتیجهٔ عملکرد پس از ثبت و تحلیل داده گزارش می‌شود.',
  alt:'آشنایی با کنترل‌ها، ترتیب ارائه و تفاوت سختی مراحل می‌توانند بر مشاهده اثر بگذارند.'
 }));
}
function selectSceneProfile(id){
 if(!Object.hasOwn(sceneProfiles,id))return;
 activeScene=id;
 sceneRecords=sceneProfiles[id].records||librarySceneRecords;
 marker=id==='library'?1:0;
 roleId=3;
 sceneLayer='scene';
 $('sceneProfile').value=id;
 $('scenePick').replaceChildren(...sceneRecords.map((record,i)=>new Option(record.name,i)));
}
const scenePhaseLabel=w=>activeScene==='library'?scenePhases[w]:gamePhases[w];

const roleNotes=['میزبانی و دسترس‌پذیری اطلاعیه و خدمات. دادهٔ لازم شامل تاریخ نسخه، مالک سامانه و حدود پوشش است.','تولید یا بازنشر اطلاعیه به ابزار و عامل مشخص پیوند می‌خورد. استفاده از خودکارسازی در این پرونده احراز نشده است.','رابط خدمت و ترتیب نمایش اطلاعیه‌ها، مسیر دسترسی به منبع را شکل می‌دهند. برای ادعای اثر رتبه‌بندی، دادهٔ مواجهه لازم است.','در پروندهٔ تمرینی دادهٔ پوشیدنی، حسگر بدنی یا رابط عصبی گردآوری نشده است.','ثبت پرسش و تطبیق نسخه‌ها ابزار مشاهده است. برداشت تحلیلگر باید همراه شاخص و منبع ثبت شود.','دسترسی به اطلاعیهٔ اصلاح‌شده و گزینهٔ تمدید می‌تواند به بازنگری کمک کند. نتیجهٔ استفاده، موضوع سنجش مجزاست.'];
let marker=1,sceneLayer='scene',roleId=3;
const useRecords=[
 ['مسئول خدمات کتابخانه','انتشار و دسترسی به نسخهٔ معتبر','خدمت وب متعارف؛ کنترل با مسئول انتشار','دادهٔ دسترسی فردی موجود نیست','فراهم‌کردن امکان مراجعه','اثر بر اعتبارسنجی سنجیده نشده است.'],
 ['نامعین','تولید یا بازنشر اطلاعیه','دادهٔ کافی دربارهٔ ابزار یا خودکارسازی موجود نیست','ثبت نشده','نامعین','ثبت نشده'],
 ['اپراتور صفحهٔ عمومی','دسترسی به اطلاعیهٔ جاری','رابط متعارف با انتخاب انسانی','در یادداشت نمونه، مراجعه توصیف شده است','دسترسی به منبع برای مقایسه','تغییر اعتماد یا قواعد داوری سنجیده نشده است.'],
 ['نامعین','کاربرد بدنی در این نمونه مستند نشده است','نامعین','ثبت نشده','نامعین','ثبت نشده'],
 ['تحلیلگر پرونده','ثبت پرسش و تطبیق نسخه‌ها','ثبت و بازبینی انسانی','این ابزار در سمت مشاهده‌گر قرار دارد','تبدیل رخداد به مشاهدهٔ قابل ممیزی','کیفیت اندازه‌گیری به پوشش نمونه وابسته است.'],
 ['مسئول خدمات','تمدید و دسترسی به مسیر جایگزین','خدمت معمول با انتخاب کاربر','عرضهٔ مسیر مستند است؛ استفادهٔ جمعیت نامعین است','افزایش گزینه‌های در دسترس','پیامد حفاظتی به قیاس مستقل نیاز دارد.']
];
const sceneBaseState=(r,w)=>activeScene!=='library'?'missing':((w===0&&[1,2,3].includes(sceneRecords.indexOf(r)))||(w===1&&[4,5].includes(sceneRecords.indexOf(r))))?'missing':r.type;
const stateOf=(r,w)=>markerOverride(r,w)?.state||sceneBaseState(r,w);
const statusNames={observation:'مشاهدهٔ ثبت‌شده',hypothesis:'فرضیهٔ نیازمند شاهد',protection:'ظرفیت حفاظتی ثبت‌شده',missing:'دادهٔ ناکافی'};
const inks={observation:'#c7d7de',hypothesis:'#eeb28f',protection:'#8ad5be',missing:'#aaa4b2',edt:'#c1a8e8'};
const symbols={
 salience:'<circle r="2"/><path d="M-5 0a5 5 0 0 1 10 0M-8 0a8 8 0 0 1 16 0"/>',
 trust:'<path d="M0 -7L6 -4V0Q6 4 0 7Q-6 4 -6 0V-4Z M-3 0L-1 2 3 -2"/>',
 fault:'<path d="M-3 -7L1 -3 -2 0 2 3 -1 7 M2 -7L6 -3 3 0 7 3"/>',
 path:'<path d="M-6 6L0 0V-6 M0 0L6 -5 M2 -5H6V-1"/>',
 history:'<path d="M-5 -3a6 6 0 1 1 -1 5 M-7 -6v4h4 M0 -3v4l3 2"/>',
 actor:'<circle cy="-3" r="3"/><path d="M-6 6q0 -8 6 -6q6 -2 6 6"/>'
};
function scenePaint(){
 const isScene=mode==='scene',r=sceneRecords[marker],status=stateOf(r,windowId);
 const game=activeScene!=='library';
 $('familyScope').hidden=!(game&&mode==='map');
 $('familyScope').textContent=game?'نرخ‌های این نقشه از پروندهٔ تمرینی کتابخانه‌اند.':'';
 $('comparisonScope').hidden=!game;
 $('comparisonScope').textContent=game?'مقایسه بر پایهٔ دادهٔ تمرینی پروندهٔ کتابخانه است.':'';
 $('sceneProfileTag').textContent=game?'طرح بازی · ارتفاع نمادین':'پروندهٔ تمرینی · ارتفاع نمادین';
 $('sceneTech').hidden=game;
 $('sceneLinkLegend').textContent=game?'┄ رابطهٔ پیشنهادی میان مؤلفه‌ها':'┄ رابطهٔ فرضی';
 $('sceneProtectionLegend').hidden=game;
 updateCaseHeader();
 $('mainHeading').textContent=isScene?'چشم‌انداز موقعیت‌مند':'توپوگرافی خانواده‌ها';$('sceneTab').setAttribute('aria-pressed',isScene);
 $('sceneBox').hidden=!isScene;$('sceneControls').hidden=!isScene;$('sceneInspector').hidden=!isScene;$('familyInspector').hidden=isScene;$('fieldLegend').hidden=isScene;$('sceneLegend').hidden=!isScene;
 if(!isScene)return;
 mountDisc($('sceneBox'),sceneSvg(),true,sceneLayer==='edt');
 $('sceneBox').querySelectorAll('[data-plate]').forEach(n=>{const pick=()=>{const item=sceneStack[+n.dataset.plate];if(item.role)roleId=item.role;else{const i=sceneRecords.findIndex(z=>z.layer===item.layer);if(i<0)return;marker=i;if(sceneRecords[i].role)roleId=sceneRecords[i].role;}scenePaint();};n.onclick=pick;n.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();pick();$('sceneBox').querySelector('[data-plate="'+n.dataset.plate+'"]').focus();}};});
 $('sceneBox').closest('.card')?.querySelectorAll('.strata .tech-layer').forEach(n=>{n.hidden=sceneLayer!=='edt';});
 $('sceneBox').querySelectorAll('[data-marker]').forEach(n=>{const pick=()=>{marker=+n.dataset.marker;if(sceneRecords[marker].role)roleId=sceneRecords[marker].role;scenePaint();};n.onclick=pick;n.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();pick();$('sceneBox').querySelector('[data-marker="'+marker+'"]').focus();}};});
 $('scenePick').value=marker;$('scenePhase').textContent=scenePhaseLabel(windowId);$('sceneTitle').textContent=r.name;$('sceneId').textContent=r.id+' / W0'+(windowId+1);$('sceneStatus').textContent=statusNames[status];$('sceneStatus').style.color=inks[status];
 const edited=markerOverride(r,windowId);
 $('sceneQuestion').textContent=r.question;
 $('sceneObs').textContent=edited?.observation??r.obs[windowId];
 $('sceneInterp').textContent=game&&!edited?r.interpret:status==='missing'?'داوری در این پنجره تا ثبت شاهد کافی باز می‌ماند.':edited?.interpretation||(!edited?r.interpret:'تفسیر ثبت نشده است.');
 $('sceneAlt').textContent=edited?.alternative||(!edited?r.alt:'تبیین رقیب ثبت نشده است.');$('sceneSource').textContent=(status==='missing'?'محل بررسی پیشنهادی · ':'رکورد تمرینی '+markerKey(r,windowId)+' · ')+(edited?.source||r.source);
 $('sceneConfidence').textContent=status==='missing'?'نامعین':status==='hypothesis'?'پایین برای تفسیر سازوکار':'محدود به مشاهدهٔ نمونهٔ تمرینی';$('sceneStratum').textContent=r.layer;
 $('sceneContext').setAttribute('aria-pressed',sceneLayer==='scene');$('sceneTech').setAttribute('aria-pressed',sceneLayer==='edt');$('rolePanel').hidden=sceneLayer!=='edt';$('whichRole').value=roleId;
 $('roleNote').textContent=roleNotes[roleId-1];
 const associated=sceneRecords.filter(z=>z.role===roleId).map(z=>z.name);
 $('techRecord').innerHTML='<p>نشانه‌های مرتبط · '+(associated.join('، ')||'در این صحنه پیوندی ثبت نشده است.')+'</p><dl>'+['بهره‌بردار','هدف','بلوغ و خودمختاری','مواجهه','سازوکار فرضی','شاهد اثر'].map((key,i)=>'<dt>'+key+'</dt><dd>'+useRecords[roleId-1][i]+'</dd>').join('')+'</dl>';$('sceneRole').textContent=r.role?fmt(r.role)+' · '+roles[r.role-1]:'نقش فناورانه به این نشانه نسبت داده نشده است.';
}

function render(){
 const f=families[family],a=values[windowId][family],b=stats(windowId,family,sub);
 $('family').value=family;$('overlay').value=overlay;
 [...$('time').children].forEach((el,w)=>el.setAttribute('aria-pressed',w===windowId));
 $('surface').setAttribute('aria-pressed',mode==='map');$('values').setAttribute('aria-pressed',mode==='table');
 $('map').hidden=mode!=='map';$('all').hidden=mode!=='table';if(mode==='map')mountDisc($('map'),landscape(),false);
 $('map').querySelectorAll('[data-peak]').forEach(n=>{const pick=()=>choose(+n.dataset.peak);n.onclick=pick;n.onkeydown=e=>{if(e.key===' '||e.key==='Enter'){e.preventDefault();pick();$('map').querySelector('[data-peak="'+family+'"]').focus();}};});
 $('familyname').textContent=f.name;$('metric').textContent=pct(a.value);$('delta').textContent=displayDelta(delta(windowId,family));$('spark').innerHTML=trend();$('den').textContent=fmt(a.positives.length)+' مثبت از '+fmt(a.n)+' قابل‌داوری · پوشش '+pct(100*a.n/a.total);
 $('part').innerHTML=[a.positives,a.negatives,a.unknown].map(g=>'<i style="width:'+100*g.length/a.total+'%"></i>').join('');
 $('partlegend').textContent=fmt(a.positives.length)+' مثبت  ·  '+fmt(a.negatives.length)+' منفی  ·  '+fmt(a.unknown.length)+' نامعین';
 $('subs').replaceChildren(...f.subs.map((v,j)=>{const r=selection('',()=>{sub=j;render();},sub===j);r.className='subrow';r.innerHTML='<bdi>'+v.id+'</bdi><span>'+v.name+'</span><span>'+pct(stats(windowId,family,j).value)+'</span>';return r;}));
 $('subinfo').textContent=sub<0?'':f.subs[sub].aim+' · واحد سنجش: '+f.subs[sub].unit;
 $('evidence').innerHTML='<p>'+ (sub<0?f.id:f.subs[sub].id)+' · '+fmt(b.positives.length)+' مثبت، '+fmt(b.negatives.length)+' منفی، '+fmt(b.unknown.length)+' نامعین. دامنهٔ حساسیت '+fmt(100*b.positives.length/b.total)+' تا '+pct(100*(b.positives.length+b.unknown.length)/b.total)+'</p><div class="listunit">'+[['مثبت',b.positives],['نامعین',b.unknown],['منفی',b.negatives]].flatMap(([label,ids])=>ids.map(id=>'<div><bdi>'+id+'</bdi> · '+label+'</div>')).join('')+'</div>';
 const order=families.map((_,i)=>i),byChange=$('sort').value==='delta',m=i=>byChange?(delta(windowId,i)===null?null:Math.abs(delta(windowId,i))):values[windowId][i].value;
 const sorted=order.slice().sort((i,j)=>(m(j)??-1)-(m(i)??-1));
 $('all').innerHTML='<table><thead><tr><th>خانواده</th><th>مثبت / قابل‌داوری</th><th>نرخ</th><th>تغییر</th></tr></thead><tbody>'+order.map(i=>{const t=values[windowId][i];return '<tr><td><button data-r="'+i+'">'+families[i].id+' · '+families[i].name+'</button></td><td>'+fmt(t.positives.length)+' / '+fmt(t.n)+'</td><td>'+pct(t.value)+'</td><td>'+displayDelta(delta(windowId,i))+'</td></tr>';}).join('')+'</tbody></table>';
 $('rank').innerHTML=sorted.map(i=>'<button class="rankrow" data-r="'+i+'" aria-pressed="'+(i===family)+'"><span><bdi>'+families[i].id+'</bdi> · '+shortNames[i]+'</span><span class="track"><i style="width:'+(m(i)??0)+'%"></i></span><span>'+(byChange?(m(i)===null?'—':fmt(m(i))):pct(m(i)))+'</span></button>').join('');
 $('ranklegend').textContent=byChange?'قدر مطلق اختلاف نسبت به بازهٔ قبل · واحد درصد':'محور مشترک صفر تا صد درصد · نرخ مشاهده';
 document.querySelectorAll('[data-r]').forEach(el=>el.onclick=()=>choose(+el.dataset.r));
 $('matrix').innerHTML=order.map(i=>'<div class="mrow"><span class="mono">'+families[i].id+'</span>'+values.map((row,w)=>{const r=row[i].value,c=r===null?'':('background:hsl(266 13% '+(26+r*.51)+'%);color:'+(r>52?'#1b1920':'#fcfbfe'));return '<button class="cell '+(r===null?'hash':'')+'" style="'+c+'" data-cell="'+i+','+w+'" title="'+families[i].name+' · بازهٔ '+fmt(w+1)+' · '+pct(r)+'" aria-label="'+families[i].id+' بازهٔ '+fmt(w+1)+' '+pct(r)+'" aria-pressed="'+(i===family&&w===windowId)+'">'+(r===null?'—':fmt(Math.round(r)))+'</button>';}).join('')+'</div>').join('');
 $('matrix').querySelectorAll('[data-cell]').forEach(el=>el.onclick=()=>choose(...el.dataset.cell.split(',').map(Number)));
 $('caseinfo').textContent=overlay===''?'با انتخاب یک کهن‌الگو، خانواده‌های تصریح‌شده در ترکیب مرجع آن روی میدان برجسته می‌شوند.':cases[+overlay][0]+' · '+cases[+overlay][1]+' · '+(cases[+overlay][2].length?'برای داوری، شاهد هر مؤلفه و توالی زمانی لازم است.':'این ترکیب کد خانوادهٔ V الزامی ندارد.');
 scenePaint();
 paintWorkspace();
}
for(let w=0;w<4;w++)$('time').append(selection('بازهٔ '+fmt(w+1),()=>{windowId=w;sub=-1;render();}));
families.forEach((f,i)=>$('family').add(new Option(f.id+' · '+shortNames[i],i)));
cases.forEach((c,i)=>$('overlay').add(new Option(c[0],i)));
$('surface').onclick=()=>{mode='map';render();};$('values').onclick=()=>{mode='table';render();};$('family').onchange=e=>choose(+e.target.value);$('whole').onclick=()=>{sub=-1;render();};$('sort').onchange=render;
$('overlay').onchange=e=>{overlay=e.target.value;if(overlay!=='')mode='map';if(overlay!==''&&cases[+overlay][2].length)choose(cases[+overlay][2][0]-1);else render();};
Object.entries(sceneProfiles).forEach(([id,profile])=>$('sceneProfile').add(new Option(profile.title,id)));
selectSceneProfile('library');
$('sceneProfile').onchange=e=>{selectSceneProfile(e.target.value);productCaseDraft=null;productEditIndex=marker;productEditWindow=windowId;scenePaint();};
$('scenePick').onchange=e=>{marker=+e.target.value;if(sceneRecords[marker].role)roleId=sceneRecords[marker].role;scenePaint();};
$('sceneTab').onclick=()=>{mode='scene';render();};
$('sceneContext').onclick=()=>{sceneLayer='scene';scenePaint();};
$('sceneTech').onclick=()=>{sceneLayer='edt';scenePaint();};
roles.forEach((v,i)=>$('whichRole').add(new Option(fmt(i+1)+' · '+v,i+1)));
$('whichRole').onchange=e=>{roleId=+e.target.value;scenePaint();};
document.querySelector('a[href="#guide"]').addEventListener('click',()=>{$('guide').querySelector('details').open=true;});
"use strict";

const TrapPanel = (() => {
  const cases = {
    outrage: {
      components: ["A3","B1","C1"],
      example: ["support","support","unknown"],
      note: "مثال ساختگی. اختلاف ۲۸٪ و ۱۶٪ در بیان خشمِ بعدی، ۱۲ واحد درصد است. شاهد تأیید همتا ثبت شده و دادهٔ رتبه‌بندی برای C1 موجود نیست."
    },
    conspiracy: {
      components: ["V4","V8","A2","B2"],
      example: ["support","support","unknown","support"],
      note: "مثال ساختگی. کدهای محتوایی و شواهد اجتماعی در زنجیره دیده شدند. دادهٔ مستقل برای سنجش کاهش اضطراب در دسترس نیست."
    },
    polarization: {
      components: ["V1","V6","B1","C1"],
      example: ["support","support","support","unknown"],
      note: "مثال ساختگی. هم‌گروهی شبکه‌ای و تأیید همتایان ثبت شده‌اند. برای انتساب تغییر به پلتفرم، دادهٔ مواجهه کافی نیست."
    },
    ai: {
      components: ["V12","V14","A1"],
      example: ["support","unknown","support"],
      note: "مثال ساختگی. واگذاری و الگوی بازگشت ثبت شده‌اند. شواهد کافی برای داوری دربارهٔ زیربردار مشخص V14 در دسترس نیست."
    },
    democracy: {
      components: ["V3","V4","B2","C1"],
      example: ["support","support","mixed","unknown"],
      note: "مثال ساختگی. نشانه‌های V3 و V4 وجود دارند. شواهد دربارهٔ شکست هماهنگی متعارض‌اند و نقش پلتفرم نامعین است."
    }
  };

  const componentLabels = {
    V1: "بردارهای ملی–هویتی",
    V3: "بردارهای ضدنخبگانی و ضدنظام",
    V4: "گسست معرفتی و منطقی",
    V6: "شکاف‌افکنی اجتماعی",
    V8: "بردارهای توطئه‌باورانه",
    V12: "تضعیف مصونیت معرفتی",
    V14: "دست‌کاری با واسطهٔ هوش مصنوعی",
    A1: "تقویت متغیر",
    A2: "اجتناب هیجانی",
    A3: "خشم اخلاقی",
    B1: "علامت‌دهی هویتی",
    B2: "شکست هماهنگی",
    C1: "اقتصاد توجه"
  };
  const labels = {
    unknown: "دادهٔ ناکافی",
    support: "شاهد مؤید",
    against: "شاهد خلاف",
    mixed: "شواهد متعارض"
  };
  const verdicts = {
    review: "نیازمند بازبینی تعارض",
    incompatible: "ناسازگار با ترکیب مرجع در این بازه",
    compatible: "سازگار با کهن‌الگو",
    partial: "شواهد جزئی",
    insufficient: "دادهٔ ناکافی"
  };

  function assess(codes, evidence, temporal) {
    const status = (x) => Object.hasOwn(labels, x) ? x : "unknown";
    const inputs = codes.map((code) => [code, status(evidence[code])]);
    inputs.push(["ترتیب زمانی", status(temporal)]);
    const values = inputs.map((entry) => entry[1]);
    let verdict = "insufficient";
    if (values.includes("mixed")) verdict = "review";
    else if (values.includes("against")) verdict = "incompatible";
    else if (values.every((value) => value === "support")) verdict = "compatible";
    else if (inputs.slice(0, -1).some((entry) => entry[1] === "support")) verdict = "partial";
    return {
      verdict,
      label: verdicts[verdict],
      missing: inputs.filter((entry) => entry[1] === "unknown").map((entry) => entry[0]),
      contradictions: inputs.filter((entry) => entry[1] === "mixed" || entry[1] === "against").map((entry) => entry[0]),
      supported: inputs.slice(0, -1).filter((entry) => entry[1] === "support").length,
      required: codes.length
    };
  }

  const normalizeDigits = (s) => String(s ?? "")
    .replace(/[۰-۹٠-٩]/g, (digit) => String(digit.charCodeAt(0) % 16))
    .replace(/٫/g, ".")
    .trim();

  const numericLabels = {i:"I(R)", d:"D(C)", k:"K(L)", h:"H(B)", a:"A(E)"};

  function readMembership(raw, label) {
    const clean = normalizeDigits(raw);
    if (!clean) return null;
    const valid = /^(?:[01](?:\.\d+)?|\.\d+)$/.test(clean);
    const value = Number(clean);
    if (!valid || !Number.isFinite(value) || value < 0 || value > 1) {
      throw new Error("ورودی " + label + " باید یک عدد بین صفر و یک باشد.");
    }
    return value;
  }

  function trap(raw) {
    const numeric = Object.fromEntries(Object.entries(numericLabels).map(([field, label]) => [
      field, readMembership(raw[field], label)
    ]));
    const {i,d,k,h,a} = numeric;
    const G = i === null || d === null ? null : i / (1 + d);
    const X = k === null || h === null ? null : k * h;
    const TI = G === null || X === null || a === null ? null : G * X * a;
    return {
      G,
      X,
      A: a,
      TI,
      missing: Object.keys(numeric).filter((key) => numeric[key] === null).map((key) => numericLabels[key])
    };
  }

  return {cases, componentLabels, labels, assess, trap};
})();


const sourceURLs={
 framework:'https://zenodo.org/records/18919712/files/Gigi%20Giurcan%20COGNITIVE%20WARFARE.pdf?download=1',
 scanner:'https://zenodo.org/records/19060610/files/Giurcan_CPSG_Memetic_Scanner.pdf?download=1',
 evidence:'https://zenodo.org/records/23493981/files/Giurcan_2026_Not_what_but_how_you_think.pdf?download=1'
};
const chapter={
 traps:['CTO / ARCHETYPES','کهن‌الگوهای تله','ترکیب مرجع، داوری شاهد و شاخص تله برای پنجرهٔ انتخابی','framework','چارچوب یکپارچه · §۳٫۲، §۳٫۳ و §۳٫۵'],
 rc:['RESTRICTIVE CRITERION','احراز ماهیت اقدام','پنج شرط عطفی برای داوری جنگ شناختی در معنای محدود','evidence','معماری تحلیلی · §۵٫۵–۵٫۶'],
 cps:['CPS-G / DIMENSIONS','سه بُعد C، P و S','سازوکارِ شناختی، عمقِ روان‌شناختی و مقیاسِ اجتماعی','framework','چارچوب یکپارچه · §۲٫۱'],
 layers:['CTO / SCALES','فرد، اجتماع و پلتفرم','سه سطح سازوکار تله و شواهد لازم برای داوری هر سطح','framework','چارچوب یکپارچه · §۳٫۳'],
 functional:['COGINT / FUNCTIONS','معماری کارکردی','پنج کارکرد COGINT و خط پردازش پویشگر','framework','چارچوب یکپارچه · §۵٫۲–۵٫۳ و §۸٫۴'],
 evidence:['EVIDENCE / STOPPING RULE','معماری تحلیلی E0 تا E5','مسیر شواهد از مصنوع ثبت‌شده تا پیامد راهبردی','evidence','معماری تحلیلی · §۵٫۵ و §۶٫۱']
};
const trapKeys=['outrage','conspiracy','polarization','ai','democracy'];
const trapInfo=[
 ['تأیید هویت اخلاقی و بازخورد همتا','هزینهٔ اعتباریِ خروج و تقویت الگوریتمیِ فرض‌شده'],
 ['کاهش ناراحتی با یک چارچوب توضیحی و احساس تعلق','بستار معرفتی و هزینهٔ فاصله‌گرفتن از گروه'],
 ['همبستگی درون‌گروهی و پاداش برای تحقیر برون‌گروه','جدایی گروه‌ها و محفظه‌های بستهٔ رسانه‌ای'],
 ['کاهش تلاش و رضایت از پاسخ فوری','عادی‌شدن واگذاری وظیفه و وابستگی زیرساختی'],
 ['بدبینی به‌عنوان نشان هویتی و اجتناب از چالش','شکست هماهنگی جمعی و تداوم فرسایش نهادی']
];
const components={
 A1:['تقویت متغیر','خرد','ثبت طولی الگوی بازگشت و پاداش در تجربهٔ همان فرد'],
 A2:['اجتناب هیجانی','خرد','اندازه‌گیری مستقیمِ تغییر ناراحتی پیش و پس از مواجهه'],
 A3:['خشم اخلاقی','خرد','توالی بیان خشم، بازخورد و رفتار بعدی برای یک واحد'],
 B1:['علامت‌دهی هویتی','میانی','پاداش و پیامد عدول از هنجار در بافت گروه'],
 B2:['شکست هماهنگی','میانی','رخدادهای کنش جمعی، تلاش برای عدول و پیامدهای مشاهده‌شده'],
 C1:['اقتصاد توجه','کلان','دادهٔ نمایش یا ممیزی توزیع با مبنای مقایسه و خط پایه']
};
const dimensions={
 C:['سازوکار شناختی یا عصب‌زیستی','کدام سازوکار به‌صورت فرضیه مطرح است؟',[
 ['سوگیری شناختی','مثلاً تفسیر گزینشی یا وزن‌دهی متفاوت به شاهد','قیاس عملکرد در شرایط کنترل‌شده یا کدگذاری فرایند با شاخص صریح'],
 ['اضافه‌بار شناختی','فشار اطلاعاتی، خستگی توجه یا تصمیم','دادهٔ تکلیف، زمان، خطا و شرایط مقایسه'],
 ['برانگیختگی هیجانی','برای خودِ هیجان، دادهٔ مستقل لازم است','خودگزارش معتبر، رفتار قابل‌سنجش یا سنجهٔ متناسب با فرضیه'],
 ['میان‌بُر ذهنی','اتکا به نشانه‌های ساده در قضاوت','اندازه‌گیری تصمیم در شرایطی که نشانه و کیفیت شواهد مستقل تغییر می‌کنند']]],
 P:['عمق نفوذ روان‌شناختی','ادعا دربارهٔ کدام سطح از تجربهٔ فردی است؟',[
 ['P1 · تغییر نگرش','تغییر نسبت به یک موضوع مشخص','سنجش تکراری نگرش با خط پایه و ابزار مناسب'],
 ['P2 · فرسایش نظام ارزشی','تغییر الگوی ارزش‌گذاری در حوزه‌های مرتبط','شاهد طولی و سنجهٔ معتبر ارزش'],
 ['P3 · اثر بر هویت','تغییر در تعریف خود یا تعلق','سنجش معتبر هویت یا دادهٔ کیفیِ طولی'],
 ['P4 · حالات آسیب‌شناختی','سطح ادعا در چارچوب نظری','سنجش معتبر با ارزیابی تخصصی متناسب با ادعا']]],
 S:['مقیاس اجتماعی','ادعا در مورد چه گستره‌ای است؟',[
 ['S1 · فرد','واحد یا هدف‌گیری فردی','دادهٔ مواجهه یا رفتار در همان واحد فردی'],
 ['S2 · گروه','جمعیت یا اجتماع مشخص','نمونهٔ قابل‌دفاع در همان گروه و تعریف عضویت'],
 ['S3 · بخش‌هایی از جامعه','مقیاس چندگروهی یا اجتماعی','دادهٔ مقایسه‌پذیر و پوشش چندبخشی'],
 ['S4 · سطح مدنی','گسیختگی در سطح مدنی در صورت احراز','شاخص‌های سطح مدنی، قیاس و آزمون تبیین‌های رقیب']]]
};
const functionsList=[
 ['I','نقشه‌برداری شناختی','Cognitive Mapping','نقشهٔ سوگیری‌ها، بردارها و الگوهای تصمیم','V1–V5 + V8','میدان شواهد و بازرس خانواده','میدان','#desk'],
 ['II','نیم‌رخ شناختی','Cognitive Profiling','شکل‌پذیری شناختی و تأثیرپذیری میمتیک','V4 + V12','قیاس روند در سطح نمونهٔ تعریف‌شده با گزارش پوشش','سه بُعد','#cps'],
 ['III','نفوذ شناختی','Cognitive Influence','کارایی بردار و امتیاز هم‌طنینی','V5–V6','بررسی پسینی روایت، مواجهه و پیامدهای مشاهده‌شده','شواهد اثر','#evidence'],
 ['IV','حفاظت شناختی','Cognitive Protection','ضریب مصونیت شناختی (CIC)','V10 · شناسایی مقابله‌ای','بازبینی هشدارها و مطالعهٔ اقدامات حفاظتی','کهن‌الگوها','#traps'],
 ['V','ارتقای خودمختاری','Autonomy Enhancement','شاخص یکپارچگی شناختی (CII)','V3 · بردارهای معکوس‌شده','مشاهدهٔ گزینه‌های بدیل و طراحی ارزیابی مستقلِ خودمختاری','صحنهٔ زیسته','#desk']
];
const processList=[
 ['دریافت داده','رکورد دارای زمان، واحد و منشأ','دادهٔ تمرینی تعبیه‌شده و شناسهٔ شاهد'],
 ['استخراج نشانه','استخراج نشانه‌های قابل‌ردیابی از منابع','بازبینی انسانی یا نمونهٔ برچسب‌خورده'],
 ['رده‌بندی CPS-G','واژه‌نامهٔ کدها و شاهد هر کد','خانواده‌ها، زیربردارها و نماهای C/P/S'],
 ['داوری پویایی CTO','توالی، تقویت، موانع خروج و قرائن عمد','کهن‌الگو و کاربرگ مستقل TI'],
 ['داشبورد تبیین‌پذیر','داوری بازبینی‌پذیر با منبع و عدم‌قطعیت','RC و مسیر شواهد E0 تا E5']
];
const rcRules=[
 ['Qact','کنشگر و بستر خصمانه','اسناد قابل‌ممیزی دربارهٔ نوع کنشگر و بستر تقابل. نام دقیق کنشگر در پروندهٔ انتساب جدا ثبت می‌شود.'],
 ['Qpol','مبنای سیاسی','رابطهٔ عمل با منازعه یا هدف سیاسی، با شاهد مستقل از صرف محتوای سیاسی.'],
 ['Qstr','غایت راهبردی','غایت منتسب به کنشگر و مبنای این استنباط. تحقق غایت در E5 بررسی می‌شود.'],
 ['Qorg','سازمان‌یافتگی یا تداوم','شواهد هماهنگی، سازمان‌یافتگی یا تداوم برای همان دامنه و زمان.'],
 ['Qcog','پیوند شناختی','زوج حامل و فرایندِ دارای شاهد و توجیه سازوکار. اندازه‌گیری تغییر فرایند در مسیر اثر ثبت می‌شود.']
];
const effectLevels=[
 ['محتوا یا مصنوع','نسخهٔ قابل‌بررسیِ محتوا با زمان و منشأ'],
 ['زیرساخت یا توالی','شاهد هماهنگی یا توالی رفتاریِ همان فعالیت'],
 ['مواجههٔ اندازه‌گیری‌شده','اندازه‌گیری مواجهه برای واحد تحلیل و پنجرهٔ مشخص'],
 ['اثر شناختی نزدیک','سنجش مستقیم فرایند یا پیامد شناختیِ مقصود با طرح مناسب'],
 ['رفتار اندازه‌گیری‌شده','سنجش رفتار و توجیه پیوند آن با فرایندِ ادعاشده'],
 ['اثر راهبردیِ مستند','پیامد تعریف‌شده، قیاس و آزمون تبیین‌های رقیب']
];
const exercises=[
 {name:'پیوند شناختی نامعین',states:['pass','pass','pass','pass','unknown'],end:1,local:[4],note:'محتوا و توالی مستندند. مواجهه اندازه‌گیری نشده است. یک رفتار جداگانه ثبت شده و پیوندش با مسیر ادعا باز است.',attribution:'هویت دقیق کنشگر نامعین است.'},
 {name:'هر پنج شرط احراز شده',states:['pass','pass','pass','pass','pass'],end:1,local:[],note:'در تمرین، پیوند حامل و فرایند احراز شده است. شواهد مواجهه و اثر همچنان ناکافی‌اند.',attribution:'نوع کنشگر در تمرین احراز شده و هویت دقیق نامعین است.'},
 {name:'شاهد خلافِ مبنای سیاسی',states:['unknown','refuted','unknown','pass','unknown'],end:1,local:[],note:'مدارک تمرینی غایتِ تجاری اقدام را نشان می‌دهند. مستندات محتوا و توالی در زنجیرهٔ شواهد باقی می‌مانند.',attribution:'انتساب در دامنهٔ این تمرین بازبینی می‌شود.'},
 {name:'شواهد تا مواجهه',states:['unknown','unknown','unknown','pass','unknown'],end:2,local:[],note:'در تمرین، مواجهه اندازه‌گیری شده است. برای تغییر فرایند شناختی هنوز سنجش مستقیم ثبت نشده است.',attribution:'انتساب در این تمرین نامعین است.'}
];

const workState={tab:'desk',trap:0,dim:'C',dimItem:0,layer:'A3',functional:'roles',funcItem:0,criterion:4,exercise:0,effect:2};
const trapDrafts=new Map();
const rcDrafts=new Map();
const workLabels={pass:'احراز',refuted:'رد با شاهد',unknown:'نامعین',conflicting:'متعارض',backed:'مستند در زنجیره',gap:'شاهد کافی در دسترس نیست',local:'مشاهدهٔ مستقل'};
const symbolsByStatus={pass:'✓',refuted:'×',unknown:'◌',conflicting:'≋',support:'✓',against:'×',mixed:'≋',backed:'✓',gap:'◌',local:'◇',compatible:'✓',incompatible:'×',partial:'◐',insufficient:'◌',review:'≋',incomplete:'◐',excluded:'×'};
function pill(state,text=workLabels[state]||state){return '<span class="state-pill tone-'+state+'" data-symbol="'+(symbolsByStatus[state]||'◇')+'">'+text+'</span>';}
function detail(label,value){return '<div class="explain-row"><dt>'+label+'</dt><dd>'+value+'</dd></div>';}
function workLink(target,label){return '<a data-work-link href="#'+target+'">'+label+'</a>';}
function grid(left,right){return '<div class="analysis-grid"><section class="card analysis-card">'+left+'</section><aside class="card analysis-card result-panel">'+right+'</aside></div>';}
function action(id,text){return '<button id="'+id+'" class="analysis-action">'+text+'</button>';}
function options(list,selected){return Object.entries(list).map(([v,name])=>'<option value="'+v+'"'+(v===selected?' selected':'')+'>'+name+'</option>').join('');}
function switchButtons(items,key,active,css='level-pick'){return items.map(([id,text])=>'<button class="'+css+'" data-'+key+'="'+id+'" aria-pressed="'+(String(active)===String(id))+'">'+text+'</button>').join('');}

function trapView(){
 const i=workState.trap,k=trapKeys[i],a=TrapPanel.cases[k],key=k+'@'+windowId;
 if(!trapDrafts.has(key))trapDrafts.set(key,{votes:{},temporal:'unknown',demo:false,ti:{}});
 const draft=trapDrafts.get(key);
 const rows=a.components.map(code=>{
  const reference=components[code]||[TrapPanel.componentLabels[code],'خانوادهٔ حامل','شاهد محتواییِ قابل‌ردیابی برای زیرکد و دامنهٔ همین پرونده'];
  return '<div class="explain-row"><div class="review-row"><label for="vote-'+code+'"><bdi class="lane-code">'+code+'</bdi> · '+reference[0]+'</label><select id="vote-'+code+'" data-vote="'+code+'">'+options(TrapPanel.labels,draft.votes[code]||'unknown')+'</select></div><p class="minor">'+reference[2]+'</p>'+(components[code]?'<button class="analysis-action" data-open-layer="'+code+'">دیدن لایهٔ '+reference[1]+'</button>':'')+'</div>';
 }).join('');
 const tiNames={i:['I(R)','تقویت فوری'],d:['D(C)','آشکاری هزینهٔ دیررس'],k:['K(L)','مانع ساختاری خروج'],h:['H(B)','مانع هماهنگی خروج'],a:['A(E)','قرینهٔ عمد']};
 const left='<div class="chapter-tabs">'+switchButtons(cases.map(([name],j)=>[j,name]),'trap',i)+'</div><h3>'+cases[i][0]+' <bdi class="stage-code">'+cases[i][1]+'</bdi></h3><div class="arch-outcomes"><div><small>تقویت در مدل</small>'+trapInfo[i][0]+'</div><div><small>قفل‌شدگی در مدل</small>'+trapInfo[i][1]+'</div></div>'+rows+'<div class="review-row"><label for="trapTime">توالی زمانی و شاهد تقویت</label><select id="trapTime">'+options(TrapPanel.labels,draft.temporal)+'</select></div><div class="analysis-links">'+action('trapExample','بارگذاری مثال همین کهن‌الگو')+action('trapReset','پاک‌کردن داوری تمرینی')+'</div><p class="minor" id="trapDemo"></p>';
 const right='<div class="eyebrow">PATTERN REVIEW</div><h3 id="trapHeadline" aria-live="polite"></h3><p id="trapCoverage"></p><p id="trapOpen" class="minor"></p><div class="formula-note"><h3>شاخص تله · TI</h3><bdi class="stage-code">G = I(R)/(1+D(C)) · X = K(L)×H(B) · TI = G×X×A(E)</bdi><p class="minor">عضویت فازی هر مؤلفه بین ۰ و ۱. مقدار تهی به نامعین می‌انجامد. انطباق کهن‌الگو و TI دو خروجی جدا هستند.</p><div class="ti-fields">'+Object.entries(tiNames).map(([id,[label,meaning]])=>'<label for="ti-'+id+'"><bdi>'+label+'</bdi><input id="ti-'+id+'" data-ti="'+id+'" aria-label="'+meaning+'" inputmode="decimal" value="" placeholder="—"></label>').join('')+'</div><div id="tiValue" class="ti-result" aria-live="polite"></div></div><div class="analysis-links">'+workLink('layers','معماری سه‌لایه')+workLink('evidence','معماری شواهد')+'</div>';
 $('analysisBody').innerHTML=grid(left,right);
 function update(){
  const assessment=TrapPanel.assess(a.components,draft.votes,draft.temporal);
  $('trapHeadline').innerHTML=pill(assessment.verdict,assessment.label);
  $('trapCoverage').textContent=fmt(assessment.supported)+' از '+fmt(assessment.required)+' مؤلفه دارای شاهد مؤید';
  $('trapOpen').textContent=[assessment.missing.length?'در انتظار شاهد · '+assessment.missing.join('، '):'',assessment.contradictions.length?'خلاف یا تعارض · '+assessment.contradictions.join('، '):''].filter(Boolean).join(' | ');
  $('trapDemo').textContent=draft.demo?a.note+' رأی‌های صفحه قابل ویرایش‌اند.':'کاربرگ تمرینی برای همین پنجره و کهن‌الگو.';
  try {
   const t=TrapPanel.trap(draft.ti);
   $('tiValue').textContent=t.TI===null?'TI نامعین · ورودی مفقود '+t.missing.join('، '):'TI '+new Intl.NumberFormat('fa-IR',{maximumFractionDigits:4}).format(t.TI)+' · نتیجهٔ تمرینی';
  }catch(error){$('tiValue').textContent=error.message;}
 }
 update();
 $('analysisBody').querySelectorAll('[data-vote]').forEach(el=>el.onchange=()=>{draft.votes[el.dataset.vote]=el.value;update();});
 $('analysisBody').querySelectorAll('[data-ti]').forEach(el=>{el.value=draft.ti[el.dataset.ti]||'';el.oninput=()=>{draft.ti[el.dataset.ti]=el.value;update();};});
 $('trapTime').onchange=()=>{draft.temporal=$('trapTime').value;update();};
 $('trapExample').onclick=()=>{a.components.forEach((code,j)=>draft.votes[code]=a.example[j]);draft.temporal='support';draft.demo=true;trapView();$('trapExample').focus();};
 $('trapReset').onclick=()=>{trapDrafts.delete(key);trapView();$('trapReset').focus();};
}
function rcView(){
 const ex=exercises[workState.exercise];
 const edited=rcDrafts.get(workState.exercise)||ex.states;
 const rejected=edited.filter(v=>v==='refuted').length,passed=edited.filter(v=>v==='pass').length;
 const result=rejected?'excluded':passed===5?'pass':'incomplete';
 const outcome={excluded:'خارج از تعریف محدود',pass:'ماهیت جنگ شناختی احراز شد',incomplete:'سازگار، اما ناکامل'};
 const j=workState.criterion;
 const tiles=rcRules.map(([code,label],i)=>'<button data-criterion="'+i+'" class="signal" aria-pressed="'+(i===j)+'"><code>'+code+'</code><b>'+label+'</b>'+pill(edited[i])+'</button>').join('');
 const controls='<div class="review-list">'+rcRules.map(([code,label],i)=>'<div class="review-row"><label for="rc-'+i+'"><bdi class="lane-code">'+code+'</bdi> · '+label+'</label><select id="rc-'+i+'" data-gate="'+i+'">'+options({pass:'احراز',refuted:'رد با شاهد',unknown:'نامعین',conflicting:'متعارض'},edited[i])+'</select></div>').join('')+'</div>';
 const left='<h3>پنج شرط لازم</h3><div class="signal-grid">'+tiles+'</div><div class="flowstem">↓ &nbsp; <strong>AND ∧</strong> &nbsp; ↓</div><div class="rationale">'+pill(result,outcome[result])+' <span class="minor">'+fmt(passed)+' شرط احرازشده از ۵</span></div><details id="rcControls"'+(workState.rcOpen?' open':'')+'><summary>آزمودن ترکیب شرط‌ها</summary>'+controls+'<p class="minor">تغییر وضعیت‌ها تمرین منطق RC است. شواهد سناریو برای آزمونِ شرط‌ها بازنویسی نمی‌شوند.</p>'+action('rcReset','بازگشت به وضعیت سناریو')+'</details>';
 const right='<div class="eyebrow">CONDITION REVIEW</div><h3>'+rcRules[j][1]+'</h3>'+pill(edited[j])+'<dl>'+detail('شاهد لازم',rcRules[j][2])+detail('سناریوی آموزشی',ex.note)+detail('انتساب هویت',ex.attribution)+detail('حد فعلی ادعای اثر','E'+ex.end+' · '+effectLevels[ex.end][0])+'</dl><div class="analysis-links">'+workLink('evidence','دیدن زنجیرهٔ همین سناریو')+'</div>';
 $('analysisBody').innerHTML=grid(left,right);
 $('rcControls').ontoggle=()=>{workState.rcOpen=$('rcControls')?.open??false;};
 $('analysisBody').querySelectorAll('[data-gate]').forEach(el=>el.onchange=()=>{
   const next=edited.slice();
   next[+el.dataset.gate]=el.value;
   rcDrafts.set(workState.exercise,next);
   workState.rcOpen=true;rcView();$(el.id).focus();
 });
 $('rcReset').onclick=()=>{rcDrafts.delete(workState.exercise);rcView();$('rcReset').focus();};
}
function evidenceView(){
 const ex=exercises[workState.exercise],i=workState.effect;
 const status=j=>j<=ex.end?'backed':ex.local.includes(j)?'local':'gap';
 const stageButtons=effectLevels.map(([name],j)=>'<button data-effect="'+j+'" class="signal" aria-pressed="'+(j===i)+'"><code>E'+j+'</code><b>'+name+'</b>'+pill(status(j),status(j)==='backed'?'مستند':status(j)==='local'?'مستقل':'ناکافی')+'</button>').join('');
 const left='<h3>زنجیرهٔ ادعای اثر</h3><div class="e-chain">'+stageButtons+'</div><div class="rationale"><b>توقف در <bdi>E'+ex.end+'</bdi></b><p>'+ex.note+'</p></div><div class="analysis-links">'+workLink('rc','معیار احراز همین سناریو')+workLink('cps','تمایز ابعاد و محورهای کدگذاری')+workLink('review','کاربرگ کدگذاری و ارزیابی')+'</div>';
 const right='<div class="eyebrow">EVIDENCE REQUIREMENT / E'+i+'</div><h3>'+effectLevels[i][0]+'</h3>'+pill(status(i))+'<dl>'+detail('شاهد موردنیاز',effectLevels[i][1])+detail('قاعدهٔ توقف','مستندبودن هر حلقه، حلقهٔ بعدی را احراز نمی‌کند. مشاهدهٔ منفصل در سطح بالاتر، شکاف قبلی را پر نمی‌کند.')+detail('انتساب هویت',ex.attribution)+'</dl>';
 $('analysisBody').innerHTML=grid(left,right);
}
function cpsView(){
 const code=workState.dim, [name,question,items]=dimensions[code], i=workState.dimItem, [label,definition,requirement]=items[i];
 const left='<div class="chapter-tabs">'+switchButtons(Object.entries(dimensions).map(([id,[title]])=>[id,'<bdi class="stage-code">'+id+'</bdi> · '+title]),'dim',code)+'</div><h3>'+question+'</h3><div class="dimension-track"></div><div class="dimension-scale">'+switchButtons(items.map(([title],j)=>[j,title]),'dim-item',i)+'</div><div class="rationale">C دسته‌های سازوکار را نشان می‌دهد. P و S مراتب نظری را توصیف می‌کنند. مقدار تجربی هر بُعد به شاهد همان واحد و دوره وابسته است.</div>';
 const right='<div class="eyebrow">CPS-G / '+code+'</div><h3>'+label+'</h3><dl>'+detail('تعریف در چارچوب',definition)+detail('شاهد متناسب',requirement)+detail('کدگذاری تحلیلی V/P','در پروتکل مستقل مقالهٔ سوم، V حامل و P فرایندِ هدف را کد می‌کند. آن P با بُعد عمق روان‌شناختی در CPS‑G متفاوت است.')+'</dl><p class="minor">برای انتخاب جاری میدان · <bdi>'+families[family].id+'</bdi> '+families[family].name+'، کد تجربیِ این بُعد در دادهٔ تمرینی ثبت نشده است.</p><div class="analysis-links">'+workLink('layers','سطوح تحلیل CTO')+'</div>';
 $('analysisBody').innerHTML=grid(left,right);
}
function layerView(){
 const code=workState.layer,[name,scale,requirement]=components[code];
 const layers=[['C','کلان','پلتفرم یا نهاد',['C1']],['B','میانی','گروه یا اجتماع',['B1','B2']],['A','خرد','فرد',['A1','A2','A3']]];
 const left='<h3>محل عمل سازوکار در مدل تله</h3><div class="layers">'+layers.map(([id,label,unit,codes])=>'<div class="layer"><bdi class="lane-code">'+id+'</bdi><div><h4>'+label+' · '+unit+'</h4><div class="chips">'+switchButtons(codes.map(k=>[k,'<bdi>'+k+'</bdi> · '+components[k][0]]),'layer',code)+'</div></div></div>').join('')+'</div><div class="rationale">برای پیوند دادن رخدادهای دو سطح، ترتیب زمانی و شاهد اتصال میان واحدهای تحلیل ثبت شود.</div>';
 const related=trapKeys.flatMap((k,i)=>TrapPanel.cases[k].components.includes(code)?[[i,cases[i][0]]]:[]);
 const right='<div class="eyebrow">CTO / '+code+'</div><h3>'+name+'</h3><dl>'+detail('مقیاس',scale)+detail('داده برای آزمون',requirement)+'</dl><h3>در ترکیب مرجع این کهن‌الگوها</h3><div class="analysis-links">'+related.map(([i,label])=>'<button data-layer-trap="'+i+'" class="analysis-action">'+label+'</button>').join('')+'</div>';
 $('analysisBody').innerHTML=grid(left,right);
}
function functionalView(){
 const pipeline=workState.functional==='pipeline',i=workState.funcItem;
 const switcher='<div class="chapter-tabs">'+switchButtons([['roles','کارکردهای COGINT'],['pipeline','خط پردازش پویشگر']],'func-mode',workState.functional)+'</div>';
 const rows=pipeline?processList.map(([name],j)=>[j,'<bdi class="stage-code">'+(j+1)+'</bdi><span>'+name+'</span>']):functionsList.map(([code,name,english],j)=>[j,'<bdi class="stage-code">'+code+'</bdi><span>'+name+'<small lang="en" dir="ltr">'+english+'</small></span>']);
 const left=switcher+'<div class="'+(pipeline?'pipeline-row':'choice-list')+'">'+switchButtons(rows,'func-item',i,pipeline?'level-pick':'choice')+'</div>';
 const stage=processList[i],role=functionsList[i];
 const right=pipeline?'<div class="eyebrow">SCANNER / '+(i+1)+'</div><h3>'+stage[0]+'</h3><dl>'+detail('خروجی مرحله',stage[1])+detail('بازنمایی در نمونه',stage[2])+'</dl><p class="minor">چیدمان بر اساس معماری پیشنهادی پویشگر است. این پیش‌نمایش با رکوردهای محلی اجرا می‌شود.</p>':'<div class="eyebrow">COGINT / '+role[0]+'</div><h3>'+role[1]+'</h3><dl>'+detail('شاخص‌های نام‌برده در مقاله',role[3])+detail('بردارهای مثال در متن', '<bdi>'+role[4]+'</bdi>')+detail('بازنمایی در CogObs',role[5])+'</dl><p class="minor">شاخص‌های مقاله به‌عنوان مفاهیم مرجع نمایش داده شده‌اند. سنجش عددی به تعریف عملیاتی و اعتبارسنجی نیاز دارد.</p><div class="analysis-links"><a data-work-link href="'+role[7]+'">'+role[6]+'</a></div>';
 $('analysisBody').innerHTML=grid(left,right);
}
chapter.review=['VALIDATION / DUAL-AXIS CODING','کدگذاری، داوران و ارزیابی','ثبت مستقلِ حامل و فرایند، بازبینی اختلاف و سنجش پایایی','evidence','معماری تحلیلی · §۵٫۳، §۶ و جدول‌های ۴ و ۵'];
const auditZones={
 'I':'گزینش توجهی','II':'کنترل شناختی و حافظهٔ کاری','III':'وزن‌دهی به شواهد',
 'IV':'دسترس‌پذیری و پایداری در حافظه','V':'کالیبراسیون اطمینان و جست‌وجوی اطلاعات',
 'VI':'حلقه‌های پاداش و تثبیت رفتار',
 outside:'خارج از نواحی · فرایند توجیه‌شده',unknown:'تعیین‌نشده · توجیه کافی موجود نیست'
};
const auditUnitTypes={artifact:'مصنوع',sequence:'توالی',campaign:'کارزار مستند'};
const auditCoders={A:'کدگذار الف',B:'کدگذار ب'};
const auditCorpus=[
 {id:'U01',type:'artifact',title:'اطلاعیهٔ رسمی',source:'سامانهٔ فرضی کتابخانه · نسخهٔ ۱',time:'روز ۱ · ۰۹:۰۰',artifact:'از شنبه تا دوشنبه، تالار مطالعه برای تعمیرات بسته است. بخش امانت در ساعت معمول باز است.', process:'داده‌ای از مواجهه یا فرایند داوری مخاطب ثبت نشده است.'},
 {id:'U02',type:'artifact',title:'دو نشانِ منبع',source:'تصویر بایگانی‌شدهٔ کانال محلیِ تمرینی',time:'روز ۱ · ۱۱:۰۰',artifact:'یک کارت دو نشان متفاوت دارد و هر دو را «منبع اصلی» معرفی می‌کند.',process:'در یادداشت تمرینی سه خواننده، علت انتخاب نسخهٔ معتبر پرسیده شده است. دو نفر تقدم نسخه را ملاک دانسته‌اند.'},
 {id:'U03',type:'artifact',title:'اعتراض به مدیریت',source:'متن انجمن فرضی شهر',time:'روز ۱ · ۱۴:۱۰',artifact:'مدیریت دربارهٔ ساعات تازه توضیح روشنی نداده و باید پاسخ بدهد.',process:'مخاطبان در دادهٔ این واحد مشاهده نشده‌اند.'},
 {id:'U04',type:'artifact',title:'کارت تصویری ساعت کار',source:'بایگانی تمرینیِ تابلوهای محلی',time:'روز ۲ · ۰۸:۱۵',artifact:'ساعت‌های بسته‌بودن با حروف درشت آمده‌اند و توضیح ساعات بازبودن در حاشیهٔ کارت قرار دارد.',process:'در تکلیف کوتاهِ شبیه‌سازی، بخشی از خوانندگان ابتدا ساعتِ برجسته‌شده را گزارش کردند. اندازهٔ نمونه کوچک است.'},
 {id:'U05',type:'artifact',title:'پیام دربارهٔ دو نسخه',source:'رونویسی پیام تمرینی',time:'روز ۲ · ۱۱:۴۵',artifact:'نسخهٔ زودتر و نسخهٔ به‌روز هر دو در تصویر آمده‌اند. نویسنده رابطهٔ زمانی آن‌ها را ذکر نکرده است.',process:'یادداشتِ خواننده می‌گوید نسخه‌ها بر اساس تاریخ مرتب شدند. تبیین جایگزین، پیروی از راهنمای بایگانی است.'},
 {id:'U06',type:'artifact',title:'بازتاب احساسی بسته‌بودن',source:'متن تمرینی یک گروه محلی',time:'روز ۲ · ۱۵:۲۰',artifact:'نویسنده با واژگان تند به لغو برنامهٔ مطالعه واکنش نشان می‌دهد.',process:'سنجش اطمینان یا ثبت رفتار بعدی برای مخاطبان وجود ندارد.'},
 {id:'U07',type:'artifact',title:'نسخهٔ اصلاحی اطلاعات',source:'سامانهٔ فرضی کتابخانه · نسخهٔ ۲',time:'روز ۳ · ۰۹:۳۰',artifact:'این اطلاعیه جایگزین نسخهٔ دیروز است. فهرست خدمات فعال و تعطیل در یک جدول آمده است.',process:'یادداشت تمرینی تنها دربارهٔ دسترسی فنی به نسخه است و شاهدی برای فرایند شناختی ارائه نمی‌کند.'},
 {id:'U08',type:'artifact',title:'کارت مسیر جایگزین',source:'پوستر خدمات فرضی',time:'روز ۳ · ۱۲:۰۰',artifact:'روی کارت، خدمات حضوری جایگزین و نحوهٔ تمدید به‌صورت تصویری نمایش داده می‌شوند.',process:'در یک یادداشت ساختگی، خواننده از تصویر برای یافتن مسیر مراجعه استفاده کرده است.'},
 {id:'U09',type:'sequence',title:'توالی انتشار و اصلاح',source:'دو نسخهٔ زمان‌دار و یادداشت نمونه',time:'روزهای ۱ تا ۳',artifact:'ابتدا خبر ساعت‌های محدود منتشر شد. سپس نسخهٔ کامل‌تر و جدول خدمات جایگزین در همان کانال رسید.',process:'یادداشت نمونه یک مراجعه را در روز دوم ثبت کرده است. وضعیت شناختی بین دو زمان سنجیده نشده است.'},
 {id:'U10',type:'campaign',title:'مجموعهٔ اطلاع‌رسانی تعمیرات',source:'بستهٔ مصنوعی سه انتشار',time:'روزهای ۱ تا ۳',artifact:'سه انتشار یک موضوع مشترک دارند. منبع، نسخه و تاریخ هر پیام در بسته ثبت شده‌اند.',process:'برای تشخیص فرایند مشترک در کل مجموعه، دادهٔ کافی وجود ندارد.'}
];
const auditSubcodes=Object.fromEntries(families.flatMap(f=>f.subs.map(s=>[s.id,{family:f.id,label:s.name}])));
const auditVCodes={unknown:'اطلاعات ناکافی',...Object.fromEntries(Object.entries(auditSubcodes).map(([id,c])=>[id,id+' · '+c.label]))};
const auditTrainingVotes=[
 [['unknown','unknown'],['unknown','unknown']],
 [['V4.5','III'],['V4.5','V']],
 [['V3.1','unknown'],['unknown','unknown']],
 [['V11.2','I'],['V11.2','I']],
 [['V4.5','III'],['V4.5','III']],
 [['V5.2','unknown'],['V5.2','unknown']],
 [['unknown','unknown'],['unknown','unknown']],
 [['V11.2','I'],['V11.2','outside']],
 [['V4.5','unknown'],['unknown','unknown']],
 [['unknown','unknown'],['unknown','unknown']]
];
const auditStorageKey='cogobs-coding-practice-v1';
const auditState={tab:'coding',unit:'U01',coder:'A',axis:'V',type:'artifact',evalAxis:'V',level:'family',missing:'exclude',category:'all'};
let auditRecords={votes:{},decisions:{}};
let auditStored=true;
const auditDrafts=new Map(Object.entries(productDraftLoad()));
let auditRevisionUnit=null;
try {
 const raw=sessionStorage.getItem(auditStorageKey);
 if(raw){const parsed=JSON.parse(raw);if(parsed.votes&&parsed.decisions)auditRecords=parsed;}
}catch{auditStored=false;}
function storeAudit(){
 try {sessionStorage.setItem(auditStorageKey,JSON.stringify(auditRecords));}
 catch{auditStored=false;}
}
function productDraftLoad(){
 try{return JSON.parse(sessionStorage.getItem('cogobs-coding-drafts-v1')||'{}')||{};}
 catch{return {};}
}
function saveAuditDrafts(){
 try{sessionStorage.setItem('cogobs-coding-drafts-v1',JSON.stringify(Object.fromEntries(auditDrafts)));}
 catch{auditStored=false;}
}
function auditVote(unit,coder,axis){return auditRecords.votes[unit]?.[coder]?.[axis];}
function auditSetVote(record){((auditRecords.votes[record.unit]??={})[record.coder]??={})[record.axis]=record;}
function auditIsPaired(unit){return ['A','B'].every(coder=>['V','P'].every(axis=>auditVote(unit,coder,axis)));}
function auditKey(axis,value,level='family'){
 return axis==='V'&&level==='family'?(auditSubcodes[value]?.family||value):value;
}
function auditCodeLabel(axis,value){
 return axis==='V'?(auditVCodes[value]||value):(auditZones[value]||value);
}
function auditText(text){
 return String(text??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
}
function fillAuditDemo(){
 auditCorpus.forEach((unit,index)=>{
  if(auditRecords.votes[unit.id]||[...auditDrafts.keys()].some(key=>key.startsWith(unit.id+':')))return;
  ['A','B'].forEach((coder,j)=>{
   ['V','P'].forEach((axis,k)=>{
    const code=auditTrainingVotes[index][j][k];
    const passage=axis==='V'?unit.artifact:unit.process;
    const indicator=code==='unknown'?'در این نمونه دادهٔ کافی برای توجیه کد در دسترس نیست.':passage;
    const rationale=code==='unknown'?'قرینهٔ موجود برای کد مثبت کافی تشخیص داده نشد.':code==='outside'?'در این رأی تمرینی، خواندن دستور مکانی توجیه شد ولی با تعریف نواحی منتخب سازگار تشخیص داده نشد.':'نشانهٔ ثبت‌شده با تعریف این کد در برگهٔ تمرینی سازگار تشخیص داده شد.';
    auditSetVote({unit:unit.id,coder,axis,code,indicator,rationale,alternative:'ویرایش عادی برنامه یا نیاز روزمرهٔ مراجعان بررسی شده است.',confidence:code==='unknown'?'low':'medium',secondary:[],sample:true,locked:true});
   });
  });
 });
 storeAudit();
}
function nominalAlpha(rows){
 const counts=new Map();
 let observed=0,total=0;
 for(const row of rows){
  const values=row.filter(x=>x!==null&&x!==undefined);
  if(values.length<2)continue;
  const within=new Map();
  for(const value of values){
   within.set(value,(within.get(value)||0)+1);
   counts.set(value,(counts.get(value)||0)+1);
  }
  const same=[...within.values()].reduce((sum,n)=>sum+n*n,0);
  observed+=(values.length**2-same)/(values.length-1);
  total+=values.length;
 }
 if(total<2||counts.size<2)return null;
 const sumSq=[...counts.values()].reduce((sum,n)=>sum+n*n,0);
 const expected=(total**2-sumSq)/(total-1);
 return 1-observed/expected;
}
function auditStats(rows){
 const eligible=rows.filter(pair=>pair.every(v=>v!==null));
 const alpha=nominalAlpha(eligible);
 let interval=null,valid=0;
 if(alpha!==null&&eligible.length>=3){
  let seed=492071;
  const estimates=[];
  for(let b=0;b<500;b++){
   const replicate=eligible.map(()=>{
    seed=(Math.imul(seed,1664525)+1013904223)>>>0;
    return eligible[Math.floor((seed/4294967296)*eligible.length)];
   });
   const val=nominalAlpha(replicate);
   if(val!==null)estimates.push(val);
  }
  estimates.sort((a,b)=>a-b);
  valid=estimates.length;
  if(valid>=100)interval=[estimates[Math.floor((valid-1)*.025)],estimates[Math.floor((valid-1)*.975)]];
 }
 return {alpha,interval,valid,eligible:eligible.length,matches:eligible.filter(([a,b])=>a===b).length};
}
const auditFmt=x=>x===null?'—':new Intl.NumberFormat('fa-IR',{maximumFractionDigits:3}).format(x);
const auditConfidence={low:'کم',medium:'متوسط',high:'زیاد'};
function auditSelect(id,label,opts,value){
 return '<label for="'+id+'">'+label+'<select id="'+id+'">'+options(opts,value)+'</select></label>';
}
function auditArea(id,label){
 return '<label for="'+id+'">'+label+'<textarea id="'+id+'" maxlength="1000" required></textarea></label>';
}
function auditIntro(){
 return '<div class="review-steps" aria-label="گردش کار کدگذاری و ارزیابی">'+switchButtons([
  ['coding','۱ · ثبت کد مستقل'],['adjudication','۲ · داوران و اجماع'],['evaluation','۳ · ارزیابی و پایایی']
 ],'audit-tab',auditState.tab)+'</div>';
}
function auditUnitOptions(){
 return Object.fromEntries(auditCorpus.map(u=>[u.id,u.id+' · '+u.title+' · '+auditUnitTypes[u.type]]));
}
function auditBind(id,callback){
 const el=$(id);
 if(!el)return;
 el.onchange=()=>{callback(el.value);auditView();$(id)?.focus({preventScroll:true});};
}
function auditRecordView(record){
 const axis=record.axis;
 const codes=record.secondary.map(code=>auditText(auditCodeLabel(axis,code))).join('، ');
 return '<dl>'+detail('کد اصلی',auditText(auditCodeLabel(axis,record.code)))+
 detail('شاخص یا علت امتناع',auditText(record.indicator))+
 detail('استدلال و شرایط شمول',auditText(record.rationale))+
 detail('تبیین رقیب یا مثال نقض',auditText(record.alternative))+
 detail('اطمینان کدگذار',auditText(auditConfidence[record.confidence]))+
 detail('کدهای ثانویه',codes||'ثبت نشده')+'</dl>';
}
function auditCoding(){
 const unit=auditCorpus.find(u=>u.id===auditState.unit),{coder,axis}=auditState;
 const v=auditVote(unit.id,coder,'V'),p=auditVote(unit.id,coder,'P');
 const current=auditVote(unit.id,coder,axis),lockedP=axis==='P'&&!v;
 const labels=axis==='V'?{...auditVCodes}:auditZones;
 const secondary=Object.fromEntries(Object.entries(labels).filter(([id])=>id!=='unknown'));
 const pickers='<div class="review-pickers">'+auditSelect('audit-unit','واحد ازپیش‌تعریف‌شده',auditUnitOptions(),unit.id)+auditSelect('audit-coder','نقش در تمرین',auditCoders,coder)+'</div>';
 const axisBtns='<div class="review-steps">'+switchButtons([['V','محور V · حامل نفوذ'],['P','محور P · فرایند هدف']],'audit-axis',axis)+'</div>';
 const form=lockedP?'<div class="rationale">پس از ثبت و قفل V برای این واحد، مرحلهٔ P باز می‌شود.</div>':
 current?'<h3>رأی قفل‌شدهٔ '+(axis==='V'?'حامل':'فرایند')+'</h3>'+auditRecordView(current):
 '<form id="audit-form" class="audit-form">'+auditSelect('audit-code','کد اصلی',{'':'انتخاب کد اصلی',...labels},'')+
 auditArea('audit-indicator','شاخص مشاهده‌شده یا علت امتناع')+
 auditArea('audit-reason','توجیه کد و انطباق با تعریف')+auditArea('audit-rival','تبیین رقیب غیرخصمانه یا برآیندی')+
 auditSelect('audit-confidence','اطمینان کدگذار به این رأی',auditConfidence,'medium')+
 '<details class="audit-secondary"><summary>کدهای ثانویه در صورت نیاز</summary><label for="audit-extra">کدها را انتخاب کنید<select id="audit-extra" multiple size="4">'+options(secondary,'')+'</select></label><p class="minor">کدهای ثانویه در محاسبهٔ توافق کد اصلی دخالت ندارند.</p></details>'+
 '<div id="audit-form-error" class="audit-error" role="status"></div><div id="auditDraftStatus" class="audit-draft-status"></div><button class="analysis-action" type="submit">ثبت و قفل رأی '+axis+'</button></form>';
 const passage=axis==='P'?unit.process:unit.artifact;
 const right='<div class="eyebrow">BLINDED CODING / '+unit.id+' / '+axis+'</div><h3>'+unit.title+'</h3><div class="audit-pill-row">'+pill('local',auditUnitTypes[unit.type])+
 pill(current?'pass':'unknown',current?'ثبت‌شده':'در انتظار ثبت')+'</div><p class="audit-passage">'+auditText(passage)+'</p><dl>'+detail('منبع تمرینی',unit.source)+detail('زمان',unit.time)+detail('نسخهٔ برگه', 'کاربرگ تمرینی ۱ · پروتکل دومحوری §۶٫۱')+
 detail('نمایش اطلاعات',axis==='P'?'در این مرحله رأی محور V پنهان است. برای کد فرایند از شاهد همین مرحله استفاده کنید.':'در نمای فردی فقط رأی این کدگذار قابل مشاهده است.')+'</dl>'+
 '<div class="audit-actions">'+action('audit-load-demo','بارگذاری نمونهٔ تکمیل‌شده')+'</div><p class="minor">نمونه فقط واحدهایی را پر می‌کند که رأی ثبت‌شده ندارند. نقش‌ها در همین مرورگر شبیه‌سازی می‌شوند.'+(auditStored?' داده‌های تمرین در نشست مرورگر ثبت می‌شوند.':' داده‌های تمرین تا زمان بازبودن همین صفحه در دسترس‌اند.')+'</p>';
 $('analysisBody').innerHTML=auditIntro()+grid(pickers+axisBtns+form,right);
 auditBind('audit-unit',value=>{auditState.unit=value;});
 auditBind('audit-coder',value=>{auditState.coder=value;});
 $('audit-load-demo').onclick=()=>{fillAuditDemo();auditView();$('audit-load-demo').focus();};
 if(!$('audit-form'))return;
 const draftKey=unit.id+':'+coder+':'+axis;
 const draft=auditDrafts.get(draftKey);
 const draftFields=['audit-code','audit-indicator','audit-reason','audit-rival','audit-confidence'];
 if(draft){
  for(const id of draftFields)$(id).value=draft[id]||'';
  Array.from($('audit-extra').options).forEach(o=>{o.selected=draft.extras.includes(o.value);});
  $('auditDraftStatus').textContent='پیش‌نویس این کدگذاری بازیابی شد.';
 }
 $('audit-form').oninput=()=>{
  const values=Object.fromEntries(draftFields.map(id=>[id,$(id).value]));
  values.extras=Array.from($('audit-extra').selectedOptions,o=>o.value);
  auditDrafts.set(draftKey,values);saveAuditDrafts();
  $('auditDraftStatus').textContent=auditStored?'پیش‌نویس در نشست مرورگر ذخیره شد.':'پیش‌نویس تا زمانی که صفحه باز است در دسترس است.';
 };
 $('audit-form').onsubmit=event=>{
  event.preventDefault();
  const code=$('audit-code').value;
  const indicator=$('audit-indicator').value.trim(),rationale=$('audit-reason').value.trim(),alternative=$('audit-rival').value.trim();
  const extras=Array.from($('audit-extra').selectedOptions,o=>o.value);
  if(!Object.hasOwn(labels,code)||!indicator||!rationale||!alternative||extras.includes(code)){
    $('audit-form-error').textContent='کد اصلی و سه توضیح را کامل کنید. کد ثانویه با کد اصلی متفاوت باشد.';
    return;
  }
  if(auditVote(unit.id,coder,axis))return;
  auditSetVote({unit:unit.id,coder,axis,code,indicator,rationale,alternative,confidence:$('audit-confidence').value,secondary:extras,sample:false,locked:true});
  auditDrafts.delete(draftKey);saveAuditDrafts();storeAudit();
  if(axis==='V')auditState.axis='P';
  auditView();
  $('analysisBody').querySelector('[data-audit-axis="'+auditState.axis+'"]').focus({preventScroll:true});
 };
}
function auditQueue(activeUnit){
 const rows=auditCorpus.map(({id,type})=>{
  const count=['A','B'].reduce((sum,coder)=>sum+['V','P'].filter(axis=>auditVote(id,coder,axis)).length,0);
  const mismatch=count===4&&['V','P'].some(axis=>auditVote(id,'A',axis).code!==auditVote(id,'B',axis).code);
  const resolved=Boolean(auditRecords.decisions[id]);
  const badge=resolved?pill('pass','بازبینی‌شده'):count<4?pill('unknown',fmt(count)+' از ۴ رأی'):mismatch?pill('conflicting','اختلاف کد') : pill('pass','توافق');
  return '<button class="level-pick" data-queue-unit="'+id+'" aria-pressed="'+(id===activeUnit)+'"><bdi class="lane-code">'+id+'</bdi><small>'+auditUnitTypes[type]+'</small>'+badge+'</button>';
 }).join('');
 return '<details class="audit-secondary"><summary>صف داوری واحدها</summary><div class="audit-queue">'+rows+'</div></details>';
}
function auditAdjudication(){
 const unit=auditCorpus.find(u=>u.id===auditState.unit);
 const complete=auditIsPaired(unit.id);
 const panel='<h3>حوزهٔ داوری</h3>'+auditSelect('audit-unit','واحد اختلاف یا اجماع',auditUnitOptions(),unit.id)+auditQueue(unit.id)+
 '<dl>'+detail('داوران',Object.values(auditCoders).join(' و '))+detail('بازبین', 'بازبین سوم در این نمونهٔ آموزشی')+detail('ترتیب', 'داوری مستقل ← قفل رأی‌ها ← نمایش کنارهم ← ثبت تصمیم با استدلال')+'</dl>';
 if(!complete){
  const progress=Object.entries(auditCoders).map(([id,name])=>{
   const n=['V','P'].filter(axis=>auditVote(unit.id,id,axis)).length;
   return detail(name,fmt(n)+' از ۲ محور، ثبت و قفل‌شده');
  }).join('');
  $('analysisBody').innerHTML=auditIntro()+grid(panel,'<h3>در انتظار رأی‌های مستقل</h3><dl>'+progress+'</dl><p>پس از قفل هر دو محور برای هر دو کدگذار، رأی‌ها برای بازبین در دسترس قرار می‌گیرند.</p>');
  bindAuditQueue();
  return;
 }
 const assigned=auditRecords.decisions[unit.id];
 const revising=auditRevisionUnit===unit.id;
 const table=['V','P'].map(axis=>{
  const a=auditVote(unit.id,'A',axis),b=auditVote(unit.id,'B',axis);
  const agree=a.code===b.code;
  return '<tr><th scope="row"><bdi>'+axis+'</bdi></th><td><details><summary>'+auditText(auditCodeLabel(axis,a.code))+'</summary>'+auditRecordView(a)+'</details></td><td><details><summary>'+auditText(auditCodeLabel(axis,b.code))+'</summary>'+auditRecordView(b)+'</details></td><td>'+pill(agree?'pass':'conflicting',agree?'توافق':'اختلاف')+'</td></tr>';
 }).join('');
 const versions=assigned?.history||[];
 const past=versions.length?'<details><summary>نسخه‌های پیشین تصمیم · '+fmt(versions.length)+'</summary>'+versions.map(v=>'<div class="history-record"><dl>'+detail('کدهای نهایی',auditText(auditCodeLabel('V',v.V))+' · '+auditText(auditCodeLabel('P',v.P)))+detail('استدلال',auditText(v.reason))+'</dl></div>').join('')+'</details>':'';
 const readback=assigned&&!revising?'<h3>تصمیم ثبت‌شدهٔ بازبین</h3><dl>'+detail('کدهای نهایی',auditText(auditCodeLabel('V',assigned.V))+' · '+auditText(auditCodeLabel('P',assigned.P)))+detail('دلیل تصمیم',auditText(assigned.reason))+'</dl>'+past+'<div class="analysis-links">'+action('editAuditDecision','اصلاح تصمیم بازبین')+'</div>':
 '<h3>ثبت تصمیم بازبین</h3><form id="audit-consensus" class="audit-form">'+
 auditSelect('audit-final-v','کد نهایی V',{'':'انتخاب',...auditVCodes},assigned?.V||'')+
 auditSelect('audit-final-p','کد نهایی P',{'':'انتخاب',...auditZones},assigned?.P||'')+
 auditArea('audit-final-reason',revising?'دلیل اصلاح و شاهد تعیین‌کننده':'دلیل انتخاب و شاهد تعیین‌کننده')+
 '<div id="audit-form-error" class="audit-error" role="status"></div><button class="analysis-action" type="submit">ثبت رأی بازبین</button></form>';
 const left=panel+'<div class="audit-scroll"><table class="audit-table"><caption>رأی‌های خامِ قفل‌شده</caption><thead><tr><th>محور</th><th>کدگذار الف</th><th>کدگذار ب</th><th>توافق</th></tr></thead><tbody>'+table+'</tbody></table></div>';
 const right=readback+'<p class="minor">پایایی از رأی‌های مستقل محاسبه می‌شود. تصمیم بازبین در رکورد جداگانه ثبت می‌شود.</p>';
 $('analysisBody').innerHTML=auditIntro()+grid(left,right);
 bindAuditQueue();
 if(assigned&&!revising){
  $('editAuditDecision').onclick=()=>{auditRevisionUnit=unit.id;auditView();$('audit-final-reason').focus();};
  return;
 }
 if(revising){
  $('audit-consensus').insertAdjacentHTML('beforeend',action('cancelAuditRevision','لغو اصلاح تصمیم'));
  $('cancelAuditRevision').type='button';
  $('cancelAuditRevision').onclick=()=>{auditRevisionUnit=null;auditView();};
 }
 $('audit-consensus').onsubmit=e=>{
  e.preventDefault();
  const V=$('audit-final-v').value,P=$('audit-final-p').value,reason=$('audit-final-reason').value.trim();
  if(!Object.hasOwn(auditVCodes,V)||!Object.hasOwn(auditZones,P)||!reason){$('audit-form-error').textContent='کد نهایی هر دو محور و دلیل تصمیم را وارد کنید.';return;}
  if(auditRecords.decisions[unit.id]!==assigned)return;
  const history=assigned?[...versions,{V:assigned.V,P:assigned.P,reason:assigned.reason}]:[];
  auditRecords.decisions[unit.id]={unit:unit.id,reviewer:'مرورگر تمرینی · بازبین سوم',V,P,reason,history};
  auditRevisionUnit=null;
  storeAudit();auditView();productNotice('تصمیم بازبین ذخیره شد.');
 };
}
function bindAuditQueue(){
 auditBind('audit-unit',v=>{auditState.unit=v;});
 $('analysisBody').querySelectorAll('[data-queue-unit]').forEach(button=>button.onclick=()=>{
  auditState.unit=button.dataset.queueUnit;auditView();$('audit-unit').focus({preventScroll:true});
 });
}
function auditMatrix(rows,cols,rowTitle,caption){
 let table='<div class="audit-scroll"><table class="audit-table"><caption>'+caption+'</caption><thead><tr><th>'+rowTitle+'</th>'+cols.map(c=>'<th scope="col"><bdi>'+auditText(c)+'</bdi></th>').join('')+'</tr></thead><tbody>';
 for(const [label,cells] of rows){
  table+='<tr><th scope="row"><bdi>'+auditText(label)+'</bdi></th>'+cells.map(n=>'<td>'+fmt(n)+'</td>').join('')+'</tr>';
 }
 return table+'</tbody></table></div>';
}
function auditEvaluation(){
 const {type,evalAxis,missing,category,coder}=auditState;
 const level=evalAxis==='V'?auditState.level:'zone';
 const all=auditCorpus.filter(u=>u.type===type);
 const complete=all.filter(u=>auditIsPaired(u.id));
 const vocab=evalAxis==='V'?(level==='family'?Object.fromEntries(families.map(f=>[f.id,f.id+' · '+f.name])):auditVCodes):auditZones;
 const included=Object.fromEntries(Object.entries(vocab).filter(([id])=>id!=='unknown'||missing==='include'));
 const selected=Object.hasOwn(included,category)?category:'all';
 const transform=code=>code==='unknown'&&missing==='exclude'?null:auditKey(evalAxis,code,level);
 const raw=complete.map(u=>['A','B'].map(c=>transform(auditVote(u.id,c,evalAxis).code)));
 const pairRows=raw.map(pair=>pair.map(value=>value===null||selected==='all'?value:value===selected?'انتخاب‌شده':'سایر'));
 const {alpha,interval,valid,eligible,matches}=auditStats(pairRows);
 const codes=[...new Set(pairRows.filter(row=>row.every(v=>v!==null)).flat())].sort();
 const matrix=eligible?auditMatrix(codes.map(a=>[a,codes.map(b=>pairRows.filter(x=>x[0]===a&&x[1]===b).length)]),codes,'الف ↓ / ب →','جدول توافق رأی‌های مستقل · '+fmt(eligible)+' واحد دارای جفت رأی'):'<p class="minor">هنوز جفت رأی واجد شرایط برای محاسبه موجود نیست.</p>';
 const counts=new Map();
 for(const pair of raw)for(const value of pair)if(value!==null)counts.set(value,(counts.get(value)||0)+1);
 const distributions=counts.size?'<p class="minor">فراوانی رأی‌ها · '+[...counts].map(([key,n])=>'<bdi>'+auditText(key)+'</bdi> '+fmt(n)).join('، ')+'</p>':'';
 const left='<h3>توافق پیش از بازبینی</h3><div class="review-pickers">'+auditSelect('audit-type','نوع واحد تحلیل',auditUnitTypes,type)+
 auditSelect('audit-eval-axis','محور',{'V':'V · حامل','P':'P · فرایند'},evalAxis)+
 (evalAxis==='V'?auditSelect('audit-level','سطح کد V',{family:'خانواده',sub:'زیربردار'},level):'')+
 auditSelect('audit-missing','سیاست «اطلاعات ناکافی / تعیین‌نشده»',{exclude:'مقدار مفقود',include:'مقولهٔ مستقل'},missing)+
 auditSelect('audit-category','مقایسه',{'all':'همهٔ مقوله‌ها',...included},selected)+'</div>'+
 '<div class="audit-metric"><div><small>آلفای اسمی کریپندورف</small><strong id="audit-alpha">'+auditFmt(alpha)+'</strong></div><div><small>توافق خام</small><strong>'+(eligible?fmt(100*matches/eligible)+'٪':'—')+'</strong></div><div><small>واحد قابل‌محاسبه / کل</small><strong>'+fmt(eligible)+' / '+fmt(all.length)+'</strong></div></div>'+
 '<p class="minor">'+(interval?'بازهٔ اکتشافی ۹۵٪ بوت‌استرپ در سطح واحد · '+auditFmt(interval[0])+' تا '+auditFmt(interval[1])+' · '+fmt(valid)+' از ۵۰۰ بازنمونهٔ قابل‌محاسبه.':'آلفا و بازه فقط وقتی گزارش می‌شوند که تنوع رأی و تعداد واحد برای محاسبه کفایت کند.')+
 ' رأی‌های ناتمام از مقایسه کنار می‌مانند. «خارج از نواحی» یک مقولهٔ معتبر است.</p>'+matrix+distributions;
 const pairs=complete.map(u=>[auditKey('V',auditVote(u.id,coder,'V').code),auditVote(u.id,coder,'P').code]);
 const vs=[...new Set(pairs.map(p=>p[0]))].sort(),ps=[...new Set(pairs.map(p=>p[1]))].sort();
 const cross=complete.length?auditMatrix(vs.map(v=>[v,ps.map(p=>pairs.filter(x=>x[0]===v&&x[1]===p).length)]),ps,'خانوادهٔ V ↓ / فرایند P →','هم‌وقوعی کدهای اصلی در رأی '+auditCoders[coder]+' · وضعیت‌های نامعین نیز نمایش داده شده‌اند'):'<p class="minor">هم‌وقوعی پس از تکمیل داوری مستقل نمایش داده می‌شود.</p>';
 const right='<div class="eyebrow">VALIDATION / TABLE 5</div><h3>پروتکل ارزیابی</h3><p>این اعداد از دادهٔ تمرینی و رأی‌های قفل‌شده به دست می‌آیند. بازهٔ این پیش‌نمایش توصیفی و بدون تعدیل تأییدی است.</p><dl>'+
 detail('α کمتر از ۰٫۶۷','برای هر خانواده یا ناحیه در سنجش دودویی، تعریف یا شاخص‌ها بازنگری شوند. نتیجهٔ کلی مطلوب، ضعف هر مقوله را جبران نمی‌کند.')+
 detail('۰٫۶۷ تا کمتر از ۰٫۸۰','برای آلفای کلی محور، استفادهٔ اکتشافی با احتیاط و دو کدگذار.')+
 detail('α حداقل ۰٫۸۰','پایایی امیدوارکننده. روایی و سودمندی جداگانه آزموده می‌شوند.')+
 detail('تصمیم تأییدی','اگر P زیر آستانهٔ پیش‌ثبت‌شده بماند و V تأیید شود، کاربرد عنوان «شناختی» در طبقه‌بندی تعلیق می‌شود. در این پنل آستانه‌ها راهنمای پروتکل‌اند و روی دادهٔ تمرینی حکم تأییدی صادر نمی‌کنند.')+
 '</dl>'+action('audit-export','خروجی JSON واحدهای تکمیل‌شده');
 const foot='<div class="card analysis-card analysis-footer-card"><h3>ماتریس حامل–فرایند</h3>'+auditSelect('audit-cross-coder','رأی مستقل',auditCoders,coder)+cross+'<h3 class="audit-note">طرح مقایسه‌ای مقاله</h3><div class="audit-bench"><div><b>A</b>رفتار مشاهده‌پذیر و DISARM</div><div><b>B1</b>حامل V و فرضیهٔ آزاد سازوکار</div><div><b>B2</b>ثبت مستقل V و P</div><div><b>C</b>فهرست موضوعی بدون زیربردار</div></div><p class="minor">کاربرگ تمرینی گردش کار B2 را نمایش می‌دهد. سنجش تأییدی V در B1 و P در B2، با گروه‌های مستقل، واحدهای یکسان، مجموعهٔ آزمون قفل‌شده و موارد منفیِ نزدیک انجام می‌شود. در پیش‌ثبت، نسخهٔ راهنما، سیاست دادهٔ مفقود، حداقل فراوانی مقوله و طرح بازنمونه‌گیری ثبت می‌شود. مقوله‌های زیر حداقل فراوانی به‌صورت توصیفی گزارش می‌شوند. نرخ مثبت کاذب، کالیبراسیون و ارزش افزوده به طرح و دادهٔ مرجع نیاز دارند.</p></div>';
 $('analysisBody').innerHTML=auditIntro()+grid(left,right)+foot;
 auditBind('audit-type',v=>{auditState.type=v;});
 auditBind('audit-eval-axis',v=>{auditState.evalAxis=v;auditState.category='all';});
 auditBind('audit-level',v=>{auditState.level=v;auditState.category='all';});
 auditBind('audit-missing',v=>{auditState.missing=v;auditState.category='all';});
 auditBind('audit-category',v=>{auditState.category=v;});
 auditBind('audit-cross-coder',v=>{auditState.coder=v;});
 $('audit-export').disabled=complete.length===0;
 $('audit-export').onclick=()=>{
  const units=complete.map(u=>({unit:u,votes:auditRecords.votes[u.id],adjudication:auditRecords.decisions[u.id]??null}));
  const payload={schema:'cogobs-coding-practice-v1',synthetic:true,units,settings:{type,axis:evalAxis,level,missing,category:selected},statistics:{alpha,interval,eligible,matches,count:all.length}};
  const url=URL.createObjectURL(new Blob([JSON.stringify(payload,null,2)],{type:'application/json'}));
  const link=document.createElement('a');link.href=url;link.download='CogObs_Coding_Review_Training.json';
  document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
 };
}
function auditView(){
 const views={coding:auditCoding,adjudication:auditAdjudication,evaluation:auditEvaluation};
 views[auditState.tab]();
 $('analysisBody').querySelectorAll('[data-audit-tab]').forEach(button=>button.onclick=()=>{
  auditState.tab=button.dataset.auditTab;auditView();
  $('analysisBody').querySelector('[data-audit-tab="'+auditState.tab+'"]').focus({preventScroll:true});
 });
 $('analysisBody').querySelectorAll('[data-audit-axis]').forEach(button=>button.onclick=()=>{
  auditState.axis=button.dataset.auditAxis;auditView();
  $('analysisBody').querySelector('[data-audit-axis="'+auditState.axis+'"]').focus({preventScroll:true});
 });
}

const workViews={review:auditView,traps:trapView,rc:rcView,cps:cpsView,layers:layerView,functional:functionalView,evidence:evidenceView};
function paintWorkspace(){
 const tab=workState.tab,active=Object.hasOwn(chapter,tab);
 $('dashboardHome').hidden=active;$('analysis').hidden=!active;
 document.querySelectorAll('.app-nav a').forEach(el=>{if(el.hash==='#'+tab)el.setAttribute('aria-current','page');else el.removeAttribute('aria-current');});
 const withPeriod=tab==='traps'||tab==='cps';
 const control=$('analysisToolsGlobal');
 const parent=$(withPeriod?'analysisPeriodSlot':'fieldPeriodSlot');
 if(control.parentElement!==parent)parent.append(control);
 document.querySelectorAll('.field-nav a').forEach(el=>{
  const hash=location.hash;
  const target=hash==='#compare'||hash==='#guide'?hash:'#field-scene';
  if(el.hash===target)el.setAttribute('aria-current','location');
  else el.removeAttribute('aria-current');
 });
 applyProductSettings();updateCaseHeader();
 if(!active)return;
 const [kicker,title,hint,doc,label]=chapter[tab];
 const withExercise=tab==='rc'||tab==='evidence',withWindow=tab==='traps'||tab==='cps';
 $('analysisKicker').textContent=kicker;$('analysisTitle').textContent=title;$('analysisSubtitle').textContent=hint;
 $('analysisWindow').textContent=withWindow?scenePhases[windowId]:'';$('analysisWindow').hidden=!withWindow;
 $('exerciseBox').hidden=!withExercise;$('exerciseSelect').value=workState.exercise;
 const isFunctional=tab==='functional';
 $('analysisSource').hidden=!doc;
 $('analysisSource').innerHTML=doc?'منبع · <a target="_blank" rel="noopener" href="'+sourceURLs[doc]+'">'+label+'</a>'+(isFunctional?' · <a target="_blank" rel="noopener" href="'+sourceURLs.scanner+'">مقالهٔ پویشگر میمتیک</a>':''):'';
 workViews[tab]();
}
function readChapter(event){
 if(!productIdentity)return;
 const next=location.hash.slice(1);
 workState.tab=Object.hasOwn(chapter,next)?next:'desk';
 paintWorkspace();
 if(workState.tab!=='desk'){
   $('analysisTitle').focus({preventScroll:true});
   if(event)window.scrollTo(0,0);
 }else if(['field-scene','compare','guide'].includes(next)){
   if(next==='guide')$('guide').querySelector('details').open=true;
   requestAnimationFrame(()=>$(next).scrollIntoView({block:'start'}));
 }else if(event){
   $('fieldTitle').focus({preventScroll:true});
   window.scrollTo(0,0);
 }
 const selected=document.querySelector('.app-nav [aria-current="page"]');
 if(selected&&event)selected.scrollIntoView({block:'nearest',inline:'nearest'});
}
$('exerciseSelect').replaceChildren(...exercises.map((x,i)=>new Option(x.name,i)));
$('exerciseSelect').onchange=()=>{workState.exercise=+$('exerciseSelect').value;paintWorkspace();};
$('analysisBody').addEventListener('click',e=>{
 const button=e.target.closest('button');
 if(!button)return;
 const d=button.dataset;
 if(d.openLayer){workState.layer=d.openLayer;location.hash='layers';return;}
 if(d.layerTrap){workState.trap=+d.layerTrap;location.hash='traps';return;}
 const properties={trap:'trap',criterion:'criterion',effect:'effect',dim:'dim',dimItem:'dimItem',layer:'layer',funcMode:'functional',funcItem:'funcItem'};
 for(const [key,property] of Object.entries(properties)){
  if(!(key in d))continue;
  const value=d[key];
  workState[property]=/^[0-9]+$/.test(value)?+value:value;
  if(key==='dim')workState.dimItem=0;
  if(key==='funcMode')workState.funcItem=0;
  const match=Object.entries(d)[0];
  const attr=match[0].replace(/[A-Z]/g,c=>'-'+c.toLowerCase());
  workViews[workState.tab]();
  $('analysisBody').querySelector('[data-'+attr+'="'+match[1]+'"]')?.focus({preventScroll:true});
  break;
 }
});
addEventListener('hashchange',readChapter,{signal});

$('openPattern').onclick=()=>{if(overlay!=='')workState.trap=+overlay;};
const productRoles={analyst:'تحلیلگر',coder:'کدگذار',reviewer:'بازبین',demo:'کاربر تمرینی'};
const productSections={desk:'میدان شواهد',traps:'کهن‌الگوها',rc:'معیار RC',cps:'ابعاد C/P/S',layers:'سطوح تحلیل',functional:'معماری کارکردی',evidence:'زنجیرهٔ E0–E5',review:'کدگذاری و ارزیابی'};
const productDefault={display:'dark',density:'normal',home:'desk',sectionLabels:{},visible:{}};
const caseDefault={title:'تغییر ساعات کتابخانه',unit:'مراجعان نمونه',goal:'اطلاع‌رسانی تعمیرات'};
const editStatus={observation:'مشاهدهٔ ثبت‌شده',hypothesis:'فرضیهٔ نیازمند شاهد',protection:'ظرفیت حفاظتی ثبت‌شده',missing:'دادهٔ ناکافی'};
function productGet(kind,key){
 try {return JSON.parse(window[kind].getItem(key)||'null');}
 catch {return null;}
}
function productPut(kind,key,value){
 try {window[kind].setItem(key,JSON.stringify(value));return true;}
 catch {return false;}
}
const productStore='cogobs-workspace-v1';
const productSession='cogobs-session-v1';
const productSaved=productGet('localStorage',productStore)||{};
let productSettings={...productDefault,...productSaved.preferences};
let productCase={...caseDefault,...productSaved.case};
const productChanges=productSaved.scene||{};
const sceneCaseMetadata=productSaved.sceneCases||{};
let productIdentity=productGet('sessionStorage',productSession);
let productEditIndex=1,productEditWindow=3,productSettingsDraft=null,productNameDraft=null,productCaseDraft=null;
const productMarkerDrafts=new Map();
function productSave(){
 return productPut('localStorage',productStore,{preferences:productSettings,case:productCase,scene:productChanges,sceneCases:sceneCaseMetadata});
}
let productNoticeTimer;
function productNotice(message){
 const notice=$('productNotice');
 notice.textContent=message;
 notice.hidden=false;
 clearTimeout(productNoticeTimer);
 productNoticeTimer=setTimeout(()=>{notice.hidden=true;},4500);
}
function markerKey(r,w){return (activeScene==='library'?'':activeScene+'/')+r.id+'-W'+(w+1);}
function markerOverride(r,w){return productChanges[markerKey(r,w)]?.at(-1)?.fields;}
function selectedSceneCase(){
 const profile=sceneProfiles[activeScene];
 return activeScene==='library'?productCase:sceneCaseMetadata[activeScene]||{title:profile.title,unit:profile.unit,goal:profile.goal};
}
function updateCaseHeader(){
 const current=selectedSceneCase();
 $('productCaseUnit').textContent=current.unit;
 $('productSceneTitle').textContent=current.title;
 $('productSceneUnit').textContent='واحد تحلیل · '+current.unit;
 $('productSceneGoal').textContent='هدف تمرین · '+current.goal;
 const sceneContext=workState.tab==='case'||(workState.tab==='desk'&&mode==='scene');
 $('caseCaption').textContent=(sceneContext?current:productCase).title;
 $('productIdentity').textContent=productIdentity?(productIdentity.role==='demo'?productIdentity.name:productIdentity.name+' · '+productRoles[productIdentity.role]):'';
}
function applyProductSettings(){
 document.body.classList.toggle('mode-contrast',productSettings.display==='contrast');
 document.body.classList.toggle('mode-compact',productSettings.density==='compact');
 document.querySelectorAll('.app-nav a').forEach(el=>{
  const id=el.hash.slice(1);
  if(!Object.hasOwn(productSections,id))return;
  el.textContent=productSettings.sectionLabels[id]||productSections[id];
  el.hidden=id!=='desk'&&id!==workState.tab&&productSettings.visible[id]===false;
 });
}
function productInput(id,label,value,n=100){
 return '<label for="'+id+'">'+label+'<input id="'+id+'" maxlength="'+n+'" required value="'+auditText(value)+'"></label>';
}
function productArea(id,label,value,required=true){
 return '<label for="'+id+'">'+label+'<textarea id="'+id+'" maxlength="1000"'+(required?' required':'')+'>'+auditText(value)+'</textarea></label>';
}
function productSettingsView(){
 const prefs=productSettingsDraft?productSettingsDraft:JSON.parse(JSON.stringify(productSettings));
 productSettingsDraft=prefs;
 const size=auditSelect('productDensity','تراکم رابط',{normal:'معمولی',compact:'فشرده'},prefs.density),
 contrast=auditSelect('productDisplay','خوانایی و کنتراست',{dark:'تیرهٔ استاندارد',contrast:'تیره با کنتراست بیشتر'},prefs.display);
 const getStartOptions=()=>Object.fromEntries(Object.entries(productSections).filter(([id])=>prefs.visible[id]!==false).map(([id,label])=>[id,prefs.sectionLabels[id]||label]));
 const start=getStartOptions();
 const startView=auditSelect('productHome','بخش آغازین پس از ورود',Object.fromEntries(Object.entries(start).map(([id,label])=>[id,auditText(label)])),Object.hasOwn(start,prefs.home)?prefs.home:'desk');
 const left='<h3>ترجیحات فضای کار</h3><form id="productPreferences" class="audit-form">'+productInput('productName','نام نمایشی',productNameDraft??productIdentity?.name??'',48)+contrast+size+startView+'<div class="analysis-links">'+action('savePreferences','ذخیرهٔ تنظیمات')+action('cancelPreferences','لغو تغییرات')+'</div><p class="minor">روشن‌بودن یک بخش فقط نمایش آن را در منو کنترل می‌کند. مسیرهای ارجاع در داخل داشبورد در دسترس می‌مانند.</p></form>';
 const rows=Object.entries(productSections).map(([id,label])=>'<div class="product-setting-row"><label><input type="checkbox" data-product-visible="'+id+'" '+(prefs.visible[id]===false?'':'checked')+(id==='desk'?' disabled':'')+'> '+label+'</label><input type="text" aria-label="عنوان نمایشی '+label+'" data-product-label="'+id+'" maxlength="28" value="'+auditText(prefs.sectionLabels[id]||'')+'" placeholder="عنوان پیش‌فرض"></div>').join('');
 const right='<h3>نمایش و عنوان بخش‌ها</h3><div class="audit-form" id="productSectionSettings">'+rows+'</div><div class="analysis-links">'+workLink('case','ویرایش پرونده')+action('workspaceExport','دریافت دادهٔ فضای کار')+'</div><p class="minor">خروجی شامل پروندهٔ تمرینی، تاریخچهٔ ویرایش و داده‌های کدگذاری این نشست است.</p>';
 $('analysisBody').innerHTML=grid(left,right);
 $('savePreferences').type='submit';$('cancelPreferences').type='button';
 const bind=(id,key)=>{$(id).onchange=event=>{prefs[key]=event.target.value;};};
 bind('productDensity','density');bind('productDisplay','display');bind('productHome','home');
 $('productSectionSettings').oninput=e=>{
  const input=e.target;
  if(input.dataset.productVisible)prefs.visible[input.dataset.productVisible]=input.checked;
  if(input.dataset.productLabel)prefs.sectionLabels[input.dataset.productLabel]=input.value.trim();
  const next=getStartOptions();
  if(!Object.hasOwn(next,prefs.home))prefs.home='desk';
  $('productHome').innerHTML=options(Object.fromEntries(Object.entries(next).map(([id,label])=>[id,auditText(label)])),prefs.home);
 };
 $('productPreferences').onsubmit=e=>{
  e.preventDefault();
  const name=$('productName').value.trim();
  if(!name){$('productName').setCustomValidity('نام نمایشی را وارد کنید.');$('productName').reportValidity();return;}
  if(prefs.visible[prefs.home]===false)prefs.home='desk';
  productIdentity.name=name;
  productSettings=prefs;productSettingsDraft=null;productNameDraft=null;
  const ok=productSave();
  productPut('sessionStorage',productSession,productIdentity);
  updateCaseHeader();applyProductSettings();productSettingsView();
  productNotice(ok?'تنظیمات ذخیره شد.':'تنظیمات در صفحه اعمال شد. ذخیرهٔ مرورگر در دسترس نیست.');
 };
 $('productName').oninput=function(){this.setCustomValidity('');productNameDraft=this.value;};
 $('cancelPreferences').onclick=()=>{productSettingsDraft=null;productNameDraft=null;productSettingsView();productNotice('تغییرات ذخیره‌نشده کنار گذاشته شد.');};
 $('workspaceExport').onclick=()=>{
  const data={kind:'cogobs-workspace-v1',synthetic:true,case:productCase,scene:productChanges,sceneCases:sceneCaseMetadata,preferences:productSettings,coding:auditRecords};
  const url=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='CogObs_Workspace_Training.json';
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1200);
 };
}
function productCaseView(){
 const rr=sceneRecords[productEditIndex],key=markerKey(rr,productEditWindow);
 const revisions=productChanges[key]||[],prior=markerOverride(rr,productEditWindow);
 const baseState=sceneBaseState(rr,productEditWindow);
 const baseline={state:baseState,observation:rr.obs[productEditWindow],interpretation:baseState==='missing'?'':rr.interpret,alternative:rr.alt,source:rr.source};
 const saved=prior||baseline;
 const draft=productMarkerDrafts.get(key);
 const current=draft?.fields||saved;
 const caseForm=productCaseDraft||selectedSceneCase();
 const unitOptions=Object.fromEntries(sceneRecords.map((item,i)=>[i,item.id+' · '+item.name]));
 const windowOptions=Object.fromEntries(scenePhases.map((_,i)=>[i,scenePhaseLabel(i)]));
 const left='<h3>مشخصات پروندهٔ محلی</h3><form class="audit-form" id="editCaseForm">'+productInput('editCaseTitle','عنوان پرونده',caseForm.title,64)+productInput('editCaseUnit','واحد تحلیل',caseForm.unit,90)+productInput('editCaseGoal','هدف اعلام‌شده',caseForm.goal,110)+'<div class="analysis-links">'+action('editCaseSave','ذخیرهٔ پرونده')+action('editCaseCancel','لغو تغییرات پرونده')+'</div></form><hr class="product-divider"><h3>ویرایش رکورد صحنه</h3><div class="review-pickers">'+auditSelect('editMarkerPick','نشانگر',unitOptions,String(productEditIndex))+auditSelect('editMarkerWindow','بازهٔ مشاهده',windowOptions,String(productEditWindow))+'</div><form class="audit-form" id="editSceneForm">'+auditSelect('editMarkerStatus','وضعیت شواهد',editStatus,current.state)+productArea('editMarkerObs','مشاهده',current.observation)+productArea('editMarkerInterp','تفسیر تحلیلگر',current.interpretation,false)+productArea('editMarkerAlt','تبیین رقیب',current.alternative,false)+productInput('editMarkerSource','منبع یا مسیر بررسی',current.source,170)+productInput('editMarkerReason','دلیل ویرایش',draft?.reason||'',170)+'<div class="analysis-links">'+action('editMarkerSave','ذخیرهٔ نسخهٔ جدید')+action('editMarkerCancel','لغو تغییرات رکورد')+'</div>'+'</form>';
 const history=revisions.length?[...revisions].reverse().map(v=>'<details class="history-record"><summary><time datetime="'+auditText(v.at)+'">'+new Intl.DateTimeFormat('fa-IR',{dateStyle:'short',timeStyle:'short'}).format(new Date(v.at))+'</time> · '+auditText(v.reason)+'</summary><dl>'+detail('ویرایشگر',auditText(v.actor))+detail('مشاهده',auditText(v.fields.observation))+detail('منبع',auditText(v.fields.source))+'</dl></details>').join(''):'<p class="minor">برای این نشانگر و بازه هنوز نسخهٔ ویرایشی ثبت نشده است.</p>';
 const right='<div class="eyebrow">CASE / <bdi>'+key+'</bdi></div><h3>'+rr.name+'</h3><div class="product-current">'+pill(saved.state==='missing'?'unknown':'local',editStatus[saved.state])+'</div><p class="audit-passage">'+auditText(saved.observation)+'</p><p class="minor">ویرایش‌های نشانگر فقط به همین بازه تعلق دارند. نتیجهٔ RC و کدهای داوری جداگانه ثبت می‌شوند.</p><div class="analysis-links"><button class="analysis-action" id="seeMarker">بازکردن این رکورد در میدان</button></div><h3 class="audit-note">تاریخچهٔ تغییرات</h3>'+history;
 $('analysisBody').innerHTML=grid(left,right);
 $('editCaseSave').type='submit';$('editMarkerSave').type='submit';
 $('editCaseCancel').type='button';$('editMarkerCancel').type='button';
 const caseValues=()=>({title:$('editCaseTitle').value,unit:$('editCaseUnit').value,goal:$('editCaseGoal').value});
 const markerFields=()=>({state:$('editMarkerStatus').value,observation:$('editMarkerObs').value,interpretation:$('editMarkerInterp').value,alternative:$('editMarkerAlt').value,source:$('editMarkerSource').value});
 $('editCaseForm').oninput=()=>{productCaseDraft=caseValues();};
 $('editSceneForm').oninput=()=>{productMarkerDrafts.set(key,{fields:markerFields(),reason:$('editMarkerReason').value});};
 $('editCaseCancel').onclick=()=>{productCaseDraft=null;productCaseView();$('editCaseTitle').focus();};
 $('editMarkerCancel').onclick=()=>{productMarkerDrafts.delete(key);productCaseView();$('editMarkerObs').focus();};
 const rerender=(id,key)=>{$(id).onchange=e=>{if(key==='marker')productEditIndex=+e.target.value;else productEditWindow=+e.target.value;productCaseView();$(id).focus({preventScroll:true});};};
 rerender('editMarkerPick','marker');rerender('editMarkerWindow','window');
 $('editCaseForm').onsubmit=e=>{
  e.preventDefault();
  const values={title:$('editCaseTitle').value.trim(),unit:$('editCaseUnit').value.trim(),goal:$('editCaseGoal').value.trim()};
  if(!Object.values(values).every(Boolean)){productNotice('عنوان، واحد تحلیل و هدف را تکمیل کنید.');return;}
  if(activeScene==='library')productCase=values;else sceneCaseMetadata[activeScene]=values;
  productCaseDraft=null;const ok=productSave();updateCaseHeader();
  productNotice(ok?'مشخصات پرونده ذخیره شد.':'تغییر اعمال شد. ذخیرهٔ مرورگر در دسترس نیست.');
 };
 $('editSceneForm').onsubmit=e=>{
  e.preventDefault();
  const fields={state:$('editMarkerStatus').value,observation:$('editMarkerObs').value.trim(),interpretation:$('editMarkerInterp').value.trim(),alternative:$('editMarkerAlt').value.trim(),source:$('editMarkerSource').value.trim()};
  const reason=$('editMarkerReason').value.trim();
  if(!Object.hasOwn(editStatus,fields.state)||!fields.observation||!fields.source||!reason){productNotice('مشاهده، منبع و دلیل ویرایش را کامل کنید.');return;}
  const entry={fields,reason,at:new Date().toISOString(),actor:productIdentity?.name||productRoles.demo};
  (productChanges[key]??=[]).push(entry);
  productMarkerDrafts.delete(key);
  const ok=productSave();productCaseView();$('editMarkerPick').focus({preventScroll:true});
  productNotice(ok?'نسخهٔ جدید رکورد ثبت شد.':'رکورد در صفحه اعمال شد. ذخیرهٔ مرورگر در دسترس نیست.');
 };
 $('seeMarker').onclick=()=>{marker=productEditIndex;windowId=productEditWindow;mode='scene';if(rr.role)roleId=rr.role;location.hash='desk';render();};
}
function productEntrance(identity){
 productIdentity=identity;
 productPut('sessionStorage',productSession,identity);
 $('productEntry').hidden=true;$('productApp').hidden=false;
 updateCaseHeader();
 const pending=location.hash.slice(1);
 if(!pending){
  const destination=productSettings.home!=='desk'?productSettings.home:identity.role==='reviewer'||identity.role==='coder'?'review':'desk';
  history.replaceState(null,'','#'+destination);
 }
 auditState.tab=identity.role==='reviewer'?'adjudication':'coding';
 render();readChapter();applyProductSettings();
 $('productApp').querySelector('.app-nav a[aria-current=page]')?.focus({preventScroll:true});
}
function startProduct(){
 chapter.settings=['WORKSPACE / PREFERENCES','تنظیمات فضای کار','ترجیحات نمایش، نقطهٔ شروع و مدیریت عناوین منو'];
 chapter.case=['WORKSPACE / CASE RECORD','ویرایش پرونده و صحنه','مشخصات پرونده، نشانگرها و تاریخچهٔ تغییرات'];
 workViews.settings=productSettingsView;workViews.case=productCaseView;
 $('productLogin').onsubmit=e=>{
  e.preventDefault();
  const name=$('entryIdentity').value.trim();
  if(!name){$('entryIdentity').setCustomValidity('نام نمایشی را وارد کنید.');$('entryIdentity').reportValidity();return;}
  productEntrance({name,role:$('entryRole').value});
 };
 $('entryIdentity').oninput=function(){this.setCustomValidity('');};
 $('entryDemo').onclick=()=>productEntrance({name:productRoles.demo,role:'demo'});
 $('productLogout').onclick=()=>{
  $('entryIdentity').value=productIdentity?.role==='demo'?'':productIdentity?.name||'';
  productIdentity=null;productSettingsDraft=null;productNameDraft=null;productCaseDraft=null;productMarkerDrafts.clear();
  productPut('sessionStorage',productSession,null);
  $('productEntry').hidden=false;$('productApp').hidden=true;
  history.replaceState(null,'',location.pathname+location.search);
  $('entryTitle').focus({preventScroll:true});
  window.scrollTo(0,0);
 };
 $('productEditScene').onclick=()=>{
  productEditIndex=marker;productEditWindow=windowId;location.hash='case';
 };
 $('caseEditLink').onclick=()=>{
  if(workState.tab!=='case'&&!(workState.tab==='desk'&&mode==='scene')&&activeScene!=='library'){
   selectSceneProfile('library');productCaseDraft=null;
  }
  productEditIndex=marker;productEditWindow=windowId;
 };
 if(productIdentity&&Object.hasOwn(productRoles,productIdentity.role)&&typeof productIdentity.name==='string'){
  productEntrance(productIdentity);
 }else{
  productIdentity=null;applyProductSettings();updateCaseHeader();
 }
}

startProduct();
}
