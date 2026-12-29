/* Omar TTS Lab.
   The page: four views over one state object that the local server hands out.
   No framework and nothing loaded from the internet. User text is only ever
   put on the page as text, never as HTML. */
"use strict";
/* Panel-only localization. User content and speech settings are never translated. */
const PANEL_KEYS = ["Studio","Voices","History","Models","Settings","Panel language","Your clips","Script","Voice","Model","Make the voice","Open the clips folder","Choose a language","Choose a voice","Cancel","Delete","Rename","Use this script","Play","Pause","Playing","Save voice","Record now","Stop and listen","Add your voice","Install a model","Light look","Dark look","Your files","API key"];
const PANEL_WORDS = {
bn: ["স্টুডিও","ভয়েস","ইতিহাস","মডেল","সেটিংস","প্যানেলের ভাষা","আপনার ক্লিপ","স্ক্রিপ্ট","ভয়েস","মডেল","ভয়েস তৈরি করুন","ক্লিপের ফোল্ডার খুলুন","ভাষা বেছে নিন","ভয়েস বেছে নিন","বাতিল","মুছুন","নাম বদলান","এই স্ক্রিপ্ট ব্যবহার করুন","চালান","বিরতি","চলছে","ভয়েস সংরক্ষণ করুন","এখন রেকর্ড করুন","থামিয়ে শুনুন","আপনার ভয়েস যোগ করুন","মডেল ইনস্টল করুন","হালকা রূপ","গাঢ় রূপ","আপনার ফাইল","API কী"],
hi: ["स्टूडियो","आवाज़ें","इतिहास","मॉडल","सेटिंग्स","पैनल की भाषा","आपकी क्लिप","स्क्रिप्ट","आवाज़","मॉडल","आवाज़ बनाएँ","क्लिप फ़ोल्डर खोलें","भाषा चुनें","आवाज़ चुनें","रद्द करें","हटाएँ","नाम बदलें","इस स्क्रिप्ट का उपयोग करें","चलाएँ","रोकें","चल रहा है","आवाज़ सहेजें","अभी रिकॉर्ड करें","रोकें और सुनें","अपनी आवाज़ जोड़ें","मॉडल इंस्टॉल करें","हल्का रूप","गहरा रूप","आपकी फ़ाइलें","API कुंजी"],
ur: ["اسٹوڈیو","آوازیں","تاریخ","ماڈلز","ترتیبات","پینل کی زبان","آپ کے کلپس","اسکرپٹ","آواز","ماڈل","آواز بنائیں","کلپس کا فولڈر کھولیں","زبان منتخب کریں","آواز منتخب کریں","منسوخ","حذف کریں","نام بدلیں","یہ اسکرپٹ استعمال کریں","چلائیں","وقفہ","چل رہا ہے","آواز محفوظ کریں","ابھی ریکارڈ کریں","روکیں اور سنیں","اپنی آواز شامل کریں","ماڈل انسٹال کریں","ہلکا انداز","گہرا انداز","آپ کی فائلیں","API کلید"],
ar: ["الاستوديو","الأصوات","السجل","النماذج","الإعدادات","لغة الواجهة","مقاطعك","النص","الصوت","النموذج","إنشاء الصوت","فتح مجلد المقاطع","اختر لغة","اختر صوتًا","إلغاء","حذف","إعادة التسمية","استخدم هذا النص","تشغيل","إيقاف مؤقت","قيد التشغيل","حفظ الصوت","سجل الآن","أوقف واستمع","أضف صوتك","تثبيت نموذج","المظهر الفاتح","المظهر الداكن","ملفاتك","مفتاح API"],
fa: ["استودیو","صداها","تاریخچه","مدل‌ها","تنظیمات","زبان پنل","کلیپ‌های شما","متن","صدا","مدل","ساخت صدا","باز کردن پوشه کلیپ‌ها","انتخاب زبان","انتخاب صدا","لغو","حذف","تغییر نام","استفاده از این متن","پخش","مکث","در حال پخش","ذخیره صدا","اکنون ضبط کنید","توقف و گوش دادن","افزودن صدای خود","نصب مدل","نمای روشن","نمای تیره","فایل‌های شما","کلید API"],
es: ["Estudio","Voces","Historial","Modelos","Ajustes","Idioma del panel","Tus clips","Texto","Voz","Modelo","Crear voz","Abrir carpeta de clips","Elige un idioma","Elige una voz","Cancelar","Eliminar","Cambiar nombre","Usar este texto","Reproducir","Pausar","Reproduciendo","Guardar voz","Grabar ahora","Detener y escuchar","Añadir tu voz","Instalar un modelo","Tema claro","Tema oscuro","Tus archivos","Clave API"],
pt: ["Estúdio","Vozes","Histórico","Modelos","Configurações","Idioma do painel","Seus clipes","Texto","Voz","Modelo","Criar voz","Abrir pasta de clipes","Escolha um idioma","Escolha uma voz","Cancelar","Excluir","Renomear","Usar este texto","Reproduzir","Pausar","Reproduzindo","Salvar voz","Gravar agora","Parar e ouvir","Adicionar sua voz","Instalar um modelo","Tema claro","Tema escuro","Seus arquivos","Chave API"],
ja: ["スタジオ","音声","履歴","モデル","設定","パネルの言語","クリップ","テキスト","音声","モデル","音声を作成","クリップフォルダを開く","言語を選択","音声を選択","キャンセル","削除","名前を変更","このテキストを使う","再生","一時停止","再生中","音声を保存","録音する","停止して聴く","自分の声を追加","モデルをインストール","ライトテーマ","ダークテーマ","ファイル","APIキー"],
"zh-CN": ["工作室","声音","历史记录","模型","设置","界面语言","你的音频","文本","声音","模型","生成语音","打开音频文件夹","选择语言","选择声音","取消","删除","重命名","使用此文本","播放","暂停","正在播放","保存声音","立即录音","停止并试听","添加你的声音","安装模型","浅色外观","深色外观","你的文件","API 密钥"]
};
for (const [code, words] of Object.entries(PANEL_WORDS)) if (words.length !== PANEL_KEYS.length) throw new Error("Invalid panel translations: " + code);
const PANEL_NAMES = {en:"English",bn:"বাংলা",hi:"हिन्दी",ur:"اردو",ar:"العربية",fa:"فارسی",es:"Español",pt:"Português (Brasil)",ja:"日本語","zh-CN":"简体中文"};
const PANEL_MAP = Object.fromEntries(Object.entries(PANEL_WORDS).map(([code, words]) => [code, Object.fromEntries(PANEL_KEYS.map((key,i) => [key,words[i]]))]));
const PANEL_PARTIAL = "Partial translation. Some text stays in English. Speech language is separate.";
const PANEL_NOTES = {bn:"অনুবাদ আংশিক; কিছু লেখা ইংরেজিতে থাকবে। ভয়েসের ভাষা আলাদা।",hi:"अनुवाद आंशिक है; कुछ पाठ अंग्रेज़ी में रहेगा। आवाज़ की भाषा अलग है।",ur:"ترجمہ جزوی ہے؛ کچھ متن انگریزی میں رہے گا۔ آواز کی زبان الگ ہے۔",ar:"الترجمة جزئية؛ سيبقى بعض النص بالإنجليزية. لغة الصوت منفصلة.",fa:"ترجمه جزئی است؛ برخی متن‌ها انگلیسی می‌مانند. زبان صدا جداست.",es:"Traducción parcial; algunos textos quedan en inglés. El idioma de voz es independiente.",pt:"Tradução parcial; alguns textos permanecem em inglês. O idioma da voz é separado.",ja:"翻訳は一部のみです。一部の文章は英語のままです。音声の言語は別です。","zh-CN":"翻译尚不完整；部分文字仍为英语。语音语言是单独设置的。"};
for (const code of Object.keys(PANEL_MAP)) { PANEL_MAP[code][PANEL_PARTIAL] = PANEL_NOTES[code]; PANEL_MAP[code]["Playing · "] = PANEL_MAP[code]["Playing"] + " · "; }
Object.assign(PANEL_MAP.bn, {
"Write a script, pick a voice, and the model speaks it in that voice. Local models such as OmniVoice run on this computer. ElevenLabs is a cloud service and receives your text.":"স্ক্রিপ্ট লিখুন, ভয়েস বেছে নিন; মডেল সেই ভয়েসে পড়বে। OmniVoice-এর মতো স্থানীয় মডেল এই কম্পিউটারেই চলে। ElevenLabs একটি ক্লাউড সেবা; সেটি বেছে নিলে আপনার লেখা সেখানে পাঠানো হয়।",
"Enter or paste your script.":"যা বলতে চান তা লিখুন বা পেস্ট করুন।",
"Your generated clips, ready to play, rename or download.":"তৈরি করা ক্লিপ চালান, নাম বদলান বা ডাউনলোড করুন।",
"Clips you make appear here, ready to play and download.":"তৈরি করা ক্লিপ এখানে দেখা যাবে; চালানো ও ডাউনলোড করা যাবে।",
"Clips you make will appear here.":"তৈরি করা ক্লিপ এখানে দেখা যাবে।",
"A voice is a short recording the model copies. Save yours once and use it for every clip.":"মডেল একটি ছোট রেকর্ডিংয়ের কণ্ঠ অনুকরণ করে। আপনার ভয়েস সংরক্ষণ করে প্রতিটি ক্লিপে ব্যবহার করুন।",
"Choose an audio file":"অডিও ফাইল বেছে নিন","Name of this voice":"এই ভয়েসের নাম","This is my own voice, or I have this person's permission to copy it.":"এটি আমার নিজের ভয়েস, অথবা অনুকরণের জন্য এই ব্যক্তির অনুমতি আছে।",
"A quiet room, no music and no echo.":"শান্ত ঘরে রেকর্ড করুন, সঙ্গীত বা প্রতিধ্বনি ছাড়া।",
"Speak the way you want the clips to sound: the model copies the mood and speed too.":"ক্লিপ যেমন শোনাতে চান, সেভাবেই বলুন; মডেল বলার ধরন ও গতিও অনুকরণ করে।",
"Your clip is ready.":"আপনার ক্লিপ প্রস্তুত।","Getting ready":"প্রস্তুত হচ্ছে","Show more":"আরও দেখুন","Open the data folder":"ডেটা ফোল্ডার খুলুন","Script polishing":"স্ক্রিপ্ট পরিমার্জন","Set up script polishing":"স্ক্রিপ্ট পরিমার্জন সেট করুন","Undo polish":"পরিমার্জন পূর্বাবস্থায় ফেরান",
"Load voices first":"আগে ভয়েস লোড করুন","Load voices":"ভয়েস লোড করুন","Create speech with ElevenLabs":"ElevenLabs দিয়ে ভয়েস তৈরি করুন","Text to speak":"যে লেখা বলা হবে","Write the text to speak":"যে লেখা বলা হবে তা লিখুন","Use voices already in your ElevenLabs account.":"আপনার ElevenLabs অ্যাকাউন্টে থাকা ভয়েস ব্যবহার করুন।",
"Voices, clips, models and settings live in the app's data folder on this PC.":"ভয়েস, ক্লিপ, মডেল ও সেটিংস এই কম্পিউটারে অ্যাপের ডেটা ফোল্ডারে থাকে।"
});

Object.assign(PANEL_MAP.bn, {"📖 Software Usage & Instructions": "📖 সফটওয়্যার ব্যবহার ও নির্দেশনা", "High-Quality Voice Cloning: ": "উচ্চমানের ভয়েস ক্লোনিং: ", "Record 5 to 10 seconds of clear speech in a quiet room with no background music or reverb. The AI model captures pitch, accent, tone, and pacing.": "পটভূমির সঙ্গীত বা প্রতিধ্বনি ছাড়া শান্ত ঘরে ৫ থেকে ১০ সেকেন্ড স্পষ্ট কথা রেকর্ড করুন। AI মডেল কণ্ঠের উচ্চতা, উচ্চারণ, স্বর ও বলার গতি ধরে।", "Writing & Polishing Scripts: ": "স্ক্রিপ্ট লেখা ও পরিমার্জন: ", "Use standard punctuation (commas, full stops, question marks). For Hindi and Hinglish scripts, use Gemini Script Polishing to convert to Devanagari, which the models usually read more clearly.": "সাধারণ বিরামচিহ্ন (কমা, পূর্ণচ্ছেদ, প্রশ্নচিহ্ন) ব্যবহার করুন। হিন্দি ও হিংলিশ স্ক্রিপ্টের জন্য Gemini Script Polishing দিয়ে দেবনাগরীতে রূপান্তর করুন; মডেলগুলো সাধারণত তা বেশি স্পষ্টভাবে পড়ে।", "Model Recommendations: ": "মডেল সংক্রান্ত পরামর্শ: ", "This experimental Mac port supports OmniVoice, including Bengali and many other languages.": "এই পরীক্ষামূলক ম্যাক পোর্ট বাংলা সহ অনেক ভাষার জন্য OmniVoice সমর্থন করে।", "⚖️ Copyright, Privacy & Fair Use Disclaimer": "⚖️ কপিরাইট, গোপনীয়তা ও ন্যায্য ব্যবহার সংক্রান্ত ঘোষণা", "Mac port branding: ": "ম্যাক পোর্টের ব্র্যান্ড: ", "🔒 Local Voice Processing: ": "🔒 স্থানীয় ভয়েস প্রক্রিয়াকরণ: ", "All voice generation, reference voice processing, and script syntheses run locally on your personal computer. None of your audio or text data leaves this PC, except when you explicitly choose to polish a script using Google Gemini.": "সব ভয়েস তৈরি, রেফারেন্স ভয়েস প্রক্রিয়াকরণ ও স্ক্রিপ্ট থেকে অডিও তৈরি আপনার কম্পিউটারেই চলে। আপনি Google Gemini দিয়ে স্ক্রিপ্ট পরিমার্জন করতে স্পষ্টভাবে না চাইলে আপনার অডিও বা লেখা এই কম্পিউটার ছেড়ে যায় না।", "⚠️ Ethical Use Policy: ": "⚠️ নৈতিক ব্যবহারের নীতি: ", "This tool is intended strictly for authorized creative content, dubbing, education, and personal voice cloning. You must only clone your own voice or voices you have express authorization to reproduce. Unauthorized voice impersonation, fraud, political distortion, or harassment is strictly forbidden under law.": "এই টুল অনুমোদিত সৃজনশীল কনটেন্ট, ডাবিং, শিক্ষা ও ব্যক্তিগত ভয়েস ক্লোনিংয়ের জন্য। কেবল নিজের ভয়েস অথবা যার ভয়েস অনুকরণে স্পষ্ট অনুমতি আছে তার ভয়েস ক্লোন করতে হবে। অনুমতি ছাড়া অন্যের কণ্ঠে ছদ্মবেশ, প্রতারণা, রাজনৈতিক বিকৃতি বা হয়রানি আইন অনুযায়ী কঠোরভাবে নিষিদ্ধ।", "Neural engines & models attribution: audio.cpp engine (ShugoAI, Apache 2.0), Chatterbox model (Resemble AI, MIT), VoxCPM2 model (OpenBMB, Apache 2.0), and OmniVoice (k2-fsa, CC-BY-NC non-commercial).": "নিউরাল ইঞ্জিন ও মডেলের স্বীকৃতি: audio.cpp engine (ShugoAI, Apache 2.0), Chatterbox model (Resemble AI, MIT), VoxCPM2 model (OpenBMB, Apache 2.0), এবং OmniVoice (k2-fsa, CC-BY-NC non-commercial)।", ". License and third-party notices are in LICENSE and THIRD_PARTY.md.": ". লাইসেন্স ও তৃতীয় পক্ষের নোটিশ LICENSE এবং THIRD_PARTY.md-এ রয়েছে।"});

Object.assign(PANEL_MAP.bn, {"Local synthesis and reference voice processing run on this computer. If you choose ElevenLabs, your API key, text and selected voice ID are sent to ElevenLabs for the requested operation. If you choose Gemini Script Polishing, your text is sent to Google.": "স্থানীয় অডিও তৈরি ও রেফারেন্স ভয়েস প্রক্রিয়াকরণ এই কম্পিউটারেই হয়। ElevenLabs বেছে নিলে অনুরোধটি চালাতে আপনার API কী, লেখা ও নির্বাচিত ভয়েস ID ElevenLabs-এ পাঠানো হয়। Gemini Script Polishing বেছে নিলে আপনার লেখা Google-এ পাঠানো হয়।"});

Object.assign(PANEL_MAP.bn, {"Use a clear recording of one person. OmniVoice recommends 3 to 10 seconds. Longer references may slow inference and reduce quality. Choose a segment when uploading; recordings are limited to 15 seconds.": "একজনের পরিষ্কার কণ্ঠ ব্যবহার করুন। OmniVoice ৩–১০ সেকেন্ড সুপারিশ করে। বেশি দীর্ঘ রেফারেন্সে কাজ ধীর হতে পারে ও মান কমতে পারে। এই অ্যাপ দীর্ঘ রেকর্ডিং ১৫ সেকেন্ডে কাটে।", "Record 3 to 10 seconds of clear speech in a quiet room without music or reverb. Longer references may slow inference and reduce quality. This app trims longer recordings to 15 seconds.": "সঙ্গীত বা প্রতিধ্বনি ছাড়া শান্ত ঘরে ৩–১০ সেকেন্ড স্পষ্ট কথা রেকর্ড করুন। দীর্ঘ রেফারেন্সে কাজ ধীর হতে পারে ও মান কমতে পারে। এই অ্যাপ দীর্ঘ রেকর্ডিং ১৫ সেকেন্ডে কাটে।", "Only the sample voice is here so far. Add a clear 3 to 10 second recording of your own voice to try cloning it.": "এখন শুধু নমুনা ভয়েস আছে। নিজের কণ্ঠ ক্লোন করার চেষ্টা করতে ৩–১০ সেকেন্ডের পরিষ্কার রেকর্ডিং যোগ করুন।", ", trimmed to 15 seconds from a longer recording.": ", দীর্ঘ রেকর্ডিং থেকে ১৫ সেকেন্ডে কাটা হয়েছে।"});

Object.assign(PANEL_MAP.bn, {"Start time in seconds": "শুরুর সময় (সেকেন্ডে)", "End time in seconds": "শেষের সময় (সেকেন্ডে)", "Preview selection": "নির্বাচিত অংশ শুনুন", "Trim and continue": "কেটে এগিয়ে যান", "Selected length: ": "নির্বাচিত দৈর্ঘ্য: ", " seconds": " সেকেন্ড", "Choose a 3 to 10 second segment within the recording.": "রেকর্ডিং থেকে ৩–১০ সেকেন্ডের অংশ নির্বাচন করুন।", "This file could not be played by the browser.": "ব্রাউজারে এই ফাইল চালানো যায়নি।", "Unable to trim this recording.": "রেকর্ডিং কাটতে পারা যায়নি।", "Choose a clear 3 to 10 second part of the recording. Play or seek the original, then set the start and end times.": "রেকর্ডিংয়ের পরিষ্কার ৩–১০ সেকেন্ডের অংশ বেছে নিন। মূল ফাইল শুনে বা এগিয়ে গিয়ে শুরুর ও শেষের সময় নির্ধারণ করুন।", "Start (seconds)": "শুরু (সেকেন্ড)", "End (seconds)": "শেষ (সেকেন্ড)", "Set start from playhead": "বর্তমান অবস্থান থেকে শুরু নির্ধারণ", "Set end from playhead": "বর্তমান অবস্থান থেকে শেষ নির্ধারণ", "Back to trim": "আবার কাটুন", "Use a clear recording of one person. OmniVoice recommends 3 to 10 seconds. Longer references may slow inference and reduce quality. Choose a segment when uploading; recordings are limited to 15 seconds.": "একজনের পরিষ্কার কণ্ঠ ব্যবহার করুন। OmniVoice ৩–১০ সেকেন্ড সুপারিশ করে। দীর্ঘ রেফারেন্সে কাজ ধীর হতে পারে ও মান কমতে পারে। আপলোডের সময় অংশ বেছে নিন; সরাসরি রেকর্ডিং ১৫ সেকেন্ডে কাটা হয়।"});
Object.assign(PANEL_MAP.bn, {"Audio waveform timeline": "অডিও ওয়েভফর্ম টাইমলাইন", "Selection start": "নির্বাচনের শুরু", "Selection end": "নির্বাচনের শেষ", "Loading waveform...": "ওয়েভফর্ম লোড হচ্ছে...", "Start: ": "শুরু: ", "End: ": "শেষ: ", "Selected: ": "নির্বাচিত: ", "Select 3 to 10 seconds.": "৩–১০ সেকেন্ড নির্বাচন করুন।", "Drag across the waveform to select a section, then drag its edges to adjust. Scroll horizontally for longer recordings.": "ওয়েভফর্মে টেনে অংশ নির্বাচন করুন, এরপর দুই প্রান্ত টেনে ঠিক করুন। দীর্ঘ রেকর্ডিং দেখতে আড়াআড়ি স্ক্রল করুন।", "This file could not be read as audio.": "ফাইলটি অডিও হিসেবে পড়া যায়নি।"});
Object.assign(PANEL_MAP.bn, {"Play original audio": "মূল অডিও চালান", "Pause audio": "অডিও থামান", "Playback position": "প্লেব্যাকের অবস্থান", "Volume": "ভলিউম", "Original audio": "মূল অডিও"});
Object.assign(PANEL_MAP.bn, {"Play preview": "নমুনা চালান", "Trimmed preview": "কাটা অংশের নমুনা", "Recording preview": "রেকর্ডিংয়ের নমুনা"});
Object.assign(PANEL_MAP.bn, {"Zoom out": "জুম আউট", "Zoom in": "জুম ইন", "Fit": "পুরোটা দেখুন", "Zoom to selection": "নির্বাচিত অংশ বড় করুন", "Waveform zoom": "ওয়েভফর্ম জুম", "Navigate timeline": "টাইমলাইনে যান"});
for (const [code, word] of Object.entries({ bn: "ডিজাইন", hi: "डिज़ाइन", ur: "ڈیزائن", ar: "التصميم", fa: "طراحی", es: "Diseño", pt: "Design", ja: "デザイン", "zh-CN": "设计" })) PANEL_MAP[code]["Design"] = word;
Object.assign(PANEL_MAP.bn, {"Classic": "ক্লাসিক", "Changes how the app looks. Your scripts, voices, clips and settings stay the same.": "শুধু অ্যাপের চেহারা বদলায়। আপনার স্ক্রিপ্ট, ভয়েস, ক্লিপ ও সেটিংস একই থাকে।"});
Object.assign(PANEL_MAP.bn, {"All":"সব", "Today":"আজ", "Yesterday":"গতকাল", "Older":"পুরোনো", "Other dates":"অন্যান্য তারিখ", "Filter clips by date":"তারিখ অনুযায়ী ক্লিপ ফিল্টার করুন", "No clips in this date range.":"এই সময়সীমায় কোনো ক্লিপ নেই।"});
Object.assign(PANEL_MAP.bn, {
"Banglish, Bangla written in English letters, may be misread by some models. Try a short line first. If it sounds wrong, write in Bangla script.": "বাংলিশ, অর্থাৎ ইংরেজি অক্ষরে লেখা বাংলা, কিছু মডেল ভুল পড়তে পারে। আগে একটি ছোট লাইন দিয়ে দেখুন। ঠিক না শোনালে বাংলা অক্ষরে লিখুন।",
"Suggested from device language and time zone; choose another if needed. Language and romanized text support depend on the model.": "ডিভাইসের ভাষা ও টাইম জোন দেখে প্রস্তাব করা হয়েছে; দরকার হলে অন্যটি বেছে নিন। কোন ভাষা ও ইংরেজি অক্ষরে লেখা কতটা চলবে, তা মডেলের ওপর নির্ভর করে।",
"ElevenLabs works out the language from the text. This choice is for the models on this PC and for script polishing.": "ElevenLabs লেখা দেখে ভাষা বুঝে নেয়। এই পছন্দটি এই কম্পিউটারের মডেল ও স্ক্রিপ্ট ঠিক করার জন্য।",
"Keychain status unavailable. A temporary key can still be used.": "Keychain-এর অবস্থা জানা যাচ্ছে না। তবু সাময়িকভাবে একটি কী ব্যবহার করা যাবে।",
"cloud": "ক্লাউড", "Load voices in the Model step first": "আগে মডেল ধাপে ভয়েস লোড করুন", "ElevenLabs voice": "ElevenLabs ভয়েস", "ElevenLabs model": "ElevenLabs মডেল", "ElevenLabs API key": "ElevenLabs API কী",
"Write a script, pick a voice, and ElevenLabs speaks it. Your text is sent to ElevenLabs over the internet.": "স্ক্রিপ্ট লিখুন, ভয়েস বেছে নিন; ElevenLabs তা পড়বে। আপনার লেখা ইন্টারনেটে ElevenLabs-এ পাঠানো হয়।",
"These voices come from your ElevenLabs account. The voices saved on this PC are not used or uploaded.": "এই ভয়েসগুলো আপনার ElevenLabs অ্যাকাউন্টের। এই কম্পিউটারে রাখা ভয়েস ব্যবহার বা আপলোড করা হয় না।",
"ElevenLabs is a cloud service. Load voices sends your key; creating speech sends your text and the chosen voice. It may use credits or cost money. Nothing is sent until you press a button.": "ElevenLabs একটি ক্লাউড সেবা। ভয়েস লোড করলে আপনার কী পাঠানো হয়; ভয়েস তৈরি করলে আপনার লেখা ও বেছে নেওয়া ভয়েস পাঠানো হয়। এতে ক্রেডিট বা টাকা খরচ হতে পারে। আপনি বোতাম না চাপলে কিছুই পাঠানো হয় না।"
});
let panelLang;
try { panelLang = localStorage.getItem("htl.panelLang") || "en"; } catch (_) { panelLang = "en"; }
if (!(panelLang in PANEL_NAMES)) panelLang = "en";
function T(s) { return (PANEL_MAP[panelLang] || {})[s] || s; }
function panelDirection() { document.documentElement.lang = panelLang; document.documentElement.dir = ["ur","ar","fa"].includes(panelLang) ? "rtl" : "ltr"; }
panelDirection();


// Customize UI branding here. Keep LICENSE and THIRD_PARTY.md intact.
const BRAND = Object.freeze({ name: "Omar", product: "TTS Lab" });
document.querySelector(".brand-title").textContent = BRAND.name;
document.querySelector(".brand-credit").textContent = BRAND.product;
document.querySelector(".brand").setAttribute("aria-label", BRAND.name + " " + BRAND.product + ", home");

const TOKEN = document.querySelector('meta[name="app-token"]').content;
const main = document.getElementById("main");
const store = {
  get: (k, d = "") => { try { return localStorage.getItem("htl." + k) ?? d; } catch { return d; } },
  set: (k, v) => { try { localStorage.setItem("htl." + k, v); } catch { /* private window: fine */ } },
};

let S = null; // what the server last told us
let LANGS = null; // which languages each model speaks: {models: {id: [[code, name]]}, india: [codes], dense: [codes]}
const ui = {
  view: "studio",
  text: store.get("text"),
  voice: store.get("voice"),
  model: store.get("model"),
  language: "", // "hi", "en", another language's code, or "other" while none is chosen yet
  other: store.get("other"), // the last other language that was picked
  script: "",
  undo: null,
  polishing: false,
  adding: null, // null | "record" | "draft"
  draft: null,
  rec: null,
  lastJobs: {},
};

/* ---------------------------------------------------------------- helpers */

function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    if (v === null || v === undefined || v === false) continue;
    if (k === "class") el.className = v;
    else if (k === "text") el.textContent = v;
    else if (k.startsWith("on")) el.addEventListener(k.slice(2), v);
    else if (k === "value") el.value = v;
    else if (v === true) el.setAttribute(k, "");
    else el.setAttribute(k, v);
  }
  for (const kid of kids.flat()) {
    if (kid === null || kid === undefined || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  if (tag === "textarea" || (tag === "input" && !["password","number"].includes((attrs || {}).type))) el.setAttribute("dir", "auto");
  return el;
}

const ICONS = {
  play: '<path d="M8 5.5v13l11-6.5z" fill="currentColor"/>',
  pause: '<path d="M7 5h4v14H7zM13 5h4v14h-4z" fill="currentColor"/>',
  down: '<path d="M12 4v10m0 0l-4-4m4 4l4-4M5 19h14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>',
  mic: '<path d="M12 15a3 3 0 0 0 3-3V7a3 3 0 0 0-6 0v5a3 3 0 0 0 3 3zm-6-3a6 6 0 0 0 12 0M12 18v3" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
  wave: '<path d="M4 10v4M8 7v10M12 4v16M16 8v8M20 11v2" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/>',
};
function icon(name) {
  const s = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  s.setAttribute("viewBox", "0 0 24 24");
  s.setAttribute("aria-hidden", "true");
  s.innerHTML = ICONS[name];
  return s;
}

/* Some parts of a page are built again when a choice changes. This runs such a
   rebuild and puts the keyboard focus back on the same control, found by its
   data-focus name, so a keyboard or screen reader user keeps their place. */
function keepFocus(build) {
  const was = document.activeElement, name = was && was.dataset ? was.dataset.focus : "";
  const out = build();
  if (name && !was.isConnected) {
    const now = [...document.querySelectorAll("[data-focus]")].find((el) => el.dataset.focus === name);
    if (now) now.focus({ preventScroll: true });
  }
  return out;
}

/* A button that is switched off while it works drops the focus, at once or a moment later. */
const lostFocus = () => document.activeElement === document.body || !!document.activeElement.disabled;

async function call(method, path, body, raw) {
  const opt = { method, headers: { "X-App-Token": TOKEN } };
  if (raw) opt.body = raw;
  else if (body !== undefined) { opt.body = JSON.stringify(body); opt.headers["Content-Type"] = "application/json"; }
  let res;
  try { res = await fetch(path, opt); }
  catch { throw new Error("The app is not answering. Is its black window still open?"); }
  let data = {};
  try { data = await res.json(); } catch { /* not JSON */ }
  if (!res.ok) throw new Error(data.error || "That did not work (" + res.status + ").");
  return data;
}
const api = { get: (p) => call("GET", p), post: (p, b) => call("POST", p, b || {}), send: (p, blob) => call("POST", p, undefined, blob) };

function toast(message, bad) {
  const t = h("div", { class: "toast" + (bad ? " error" : ""), role: bad ? "alert" : "status", text: message });
  document.getElementById("toasts").append(t);
  setTimeout(() => t.remove(), bad ? 9000 : 4500);
}
async function attempt(fn) {
  try { return await fn(); } catch (e) { toast(e.message, true); return undefined; }
}

function seconds(v) {
  if (v < 10) return v.toFixed(1) + " s";
  if (v < 60) return Math.round(v) + " s";
  return Math.floor(v / 60) + " min " + Math.round(v % 60) + " s";
}
function clock(v) {
  v = Math.max(0, Math.round(v));
  return Math.floor(v / 60) + ":" + String(v % 60).padStart(2, "0");
}
const gb = (v) => (Math.round(v * 10) / 10) + " GB";
const installed = () => (S ? S.models.filter((m) => m.installed) : []);
const langName = (code) => (LANGS && LANGS.names.get(code)) || code;
/* Does this model speak the script's language? Yes while no other language is chosen yet. */
const speaks = (modelId, code) => !LANGS || code === "other" || !!(LANGS.speak[modelId] && LANGS.speak[modelId].has(code));
const activeJobs = (kind) => (S ? S.jobs.filter((j) => (j.status === "waiting" || j.status === "running") && (!kind || j.kind === kind)) : []);

/* ---------------------------------------------------------------- audio: one player, drawn waveforms */

const player = new Audio();
let playing = null; // {key, canvas}
let spectrumCtx = null, spectrumAnalyser = null, spectrumBins = null, spectrumAttempted = false;
function initSpectrum() {
  if (!spectrumAttempted) {
    spectrumAttempted = true;
    try {
      const ctx = new (window.AudioContext || window.webkitAudioContext)();
      const source = ctx.createMediaElementSource(player);
      source.connect(ctx.destination);
      spectrumCtx = ctx;
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 512;
      analyser.smoothingTimeConstant = 0.72;
      source.connect(analyser);
      spectrumAnalyser = analyser;
      spectrumBins = new Uint8Array(analyser.frequencyBinCount);
    } catch (e) { console.warn("Audio visualizer unavailable", e); }
  }
  if (spectrumCtx && spectrumCtx.state === "suspended") spectrumCtx.resume().catch(() => {});
}
function drawSpectrum() {
  const canvas = playing && playing.canvas && playing.canvas.closest(".clip")?.querySelector(".spectrum");
  if (!canvas || !canvas.clientWidth) return;
  const w = canvas.clientWidth, h = canvas.clientHeight, dpr = window.devicePixelRatio || 1;
  if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
  const g = canvas.getContext("2d");
  g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, w, h);
  if (spectrumAnalyser) spectrumAnalyser.getByteFrequencyData(spectrumBins);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const x = w / 2, y = h / 2, radius = Math.min(42, h * .2);
  // a design may name its own colours; without them the original ones are used
  const css = getComputedStyle(canvas), tone = (name, usual) => css.getPropertyValue(name).trim() || usual;
  const bar = tone("--spectrum-bar", "");
  for (let i = 0; i < 96; i++) {
    const j = i < 48 ? i : 95 - i;
    const bin = 1 + Math.floor(Math.pow(j / 47, 1.8) * 100);
    const v = !reduced && spectrumBins ? spectrumBins[bin] / 255 : 0;
    const angle = -Math.PI / 2 + 2 * Math.PI * i / 96;
    const inner = radius + 8, outer = inner + 4 + v * Math.min(48, h * .22);
    g.beginPath();
    g.moveTo(x + Math.cos(angle) * inner, y + Math.sin(angle) * inner);
    g.lineTo(x + Math.cos(angle) * outer, y + Math.sin(angle) * outer);
    g.strokeStyle = bar || `hsl(${190 + j * 1.8} 90% 72%)`; g.lineWidth = 2.5; g.lineCap = "round"; g.stroke();
  }
  const glow = g.createRadialGradient(x - radius * .3, y - radius * .35, 2, x, y, radius);
  glow.addColorStop(0, tone("--spectrum-core-lit", "#d8faff")); glow.addColorStop(.45, tone("--spectrum-core", "#71cdf5")); glow.addColorStop(1, tone("--spectrum-core-edge", "#7365db"));
  g.beginPath(); g.arc(x, y, radius, 0, Math.PI * 2); g.fillStyle = glow; g.shadowColor = tone("--spectrum-glow", "#8174ed"); g.shadowBlur = 24; g.fill(); g.shadowBlur = 0;
}

const peaksCache = new Map();

function peaksFromWav(buf, bars) {
  const v = new DataView(buf);
  let at = 12, rate = 0, channels = 1, dataAt = 0, dataLen = 0;
  while (at + 8 <= v.byteLength) {
    const id = String.fromCharCode(v.getUint8(at), v.getUint8(at + 1), v.getUint8(at + 2), v.getUint8(at + 3));
    const size = v.getUint32(at + 4, true);
    if (id === "fmt ") { channels = v.getUint16(at + 10, true); rate = v.getUint32(at + 12, true); }
    if (id === "data") { dataAt = at + 8; dataLen = Math.min(size, v.byteLength - dataAt); break; }
    at += 8 + size + (size % 2);
  }
  const frames = Math.floor(dataLen / (2 * channels));
  const out = new Float32Array(bars);
  if (!frames || !rate) return out;
  const per = frames / bars;
  for (let b = 0; b < bars; b++) {
    let peak = 0;
    const from = Math.floor(b * per), to = Math.min(frames, Math.floor((b + 1) * per) + 1);
    const step = Math.max(1, Math.floor((to - from) / 400));
    for (let f = from; f < to; f += step) {
      const s = Math.abs(v.getInt16(dataAt + f * 2 * channels, true)) / 32768;
      if (s > peak) peak = s;
    }
    out[b] = peak;
  }
  return out;
}

async function peaksFor(url) {
  if (peaksCache.has(url)) return peaksCache.get(url);
  const res = await fetch(url);
  const p = peaksFromWav(await res.arrayBuffer(), 150);
  peaksCache.set(url, p);
  return p;
}

function drawWave(canvas, peaks, played) {
  const css = getComputedStyle(canvas);
  const ratio = window.devicePixelRatio || 1;
  const w = canvas.clientWidth, hgt = canvas.clientHeight;
  if (!w) return;
  if (canvas.width !== Math.round(w * ratio)) { canvas.width = Math.round(w * ratio); canvas.height = Math.round(hgt * ratio); }
  const g = canvas.getContext("2d");
  g.setTransform(ratio, 0, 0, ratio, 0, 0);
  g.clearRect(0, 0, w, hgt);
  const n = peaks.length, slot = w / n, bar = Math.max(1.5, slot * 0.62);
  let top = 0;
  for (const p of peaks) if (p > top) top = p;
  const scale = top > 0.05 ? 1 / top : 1;
  for (let i = 0; i < n; i++) {
    const tall = Math.max(2, peaks[i] * scale * (hgt - 4));
    g.fillStyle = i / n < played ? css.getPropertyValue("--genda") : css.getPropertyValue("--soft");
    g.globalAlpha = i / n < played ? 1 : 0.55;
    g.beginPath();
    g.roundRect(i * slot + (slot - bar) / 2, (hgt - tall) / 2, bar, tall, bar / 2);
    g.fill();
  }
  g.globalAlpha = 1;
}

function waveFor(url) {
  const canvas = h("canvas", { class: "wave", role: "img", "aria-label": T("Sound of this clip") });
  canvas.dataset.url = url;
  peaksFor(url).then((p) => { canvas._peaks = p; drawWave(canvas, p, playing && playing.key === url ? player.currentTime / (player.duration || 1) : 0); }).catch(() => {});
  canvas.addEventListener("click", (e) => {
    const box = canvas.getBoundingClientRect();
    const at = (e.clientX - box.left) / box.width;
    if (!playing || playing.key !== url) startPlay(url, canvas);
    const seek = () => { if (player.duration) player.currentTime = at * player.duration; };
    if (player.readyState >= 1) seek(); else player.addEventListener("loadedmetadata", seek, { once: true });
  });
  return canvas;
}

function playButton(url, canvasGetter) {
  const b = h("button", { class: "play", type: "button", "aria-label": T("Play") }, icon("play"));
  b.dataset.url = url;
  b.addEventListener("click", () => {
    if (playing && playing.key === url && !player.paused) player.pause();
    else if (playing && playing.key === url) { initSpectrum(); player.play(); }
    else startPlay(url, canvasGetter ? canvasGetter() : null);
  });
  return b;
}

function startPlay(url, canvas) {
  initSpectrum();
  player.pause();
  playing = { key: url, canvas };
  player.src = url;
  player.play().catch(() => {});
  syncPlayButtons();
}
function syncPlayButtons() {
  document.querySelectorAll("button.play").forEach((b) => {
    const on = playing && playing.key === b.dataset.url && !player.paused;
    b.classList.toggle("is-playing", !!on);
    b.replaceChildren(icon(on ? "pause" : "play"));
    b.setAttribute("aria-label", on ? "Pause" : "Play");
  });
}
function paintPlayhead() {
  if (playing && !player.paused) drawSpectrum();
  if (playing && playing.canvas && playing.canvas._peaks && playing.canvas.isConnected) {
    drawWave(playing.canvas, playing.canvas._peaks, player.duration ? player.currentTime / player.duration : 0);
  }
  if (playing && !player.paused) requestAnimationFrame(paintPlayhead);
}
player.addEventListener("play", () => { syncPlayButtons(); requestAnimationFrame(paintPlayhead); });
player.addEventListener("pause", syncPlayButtons);
player.addEventListener("ended", () => { syncPlayButtons(); paintPlayhead(); });
window.addEventListener("resize", () => document.querySelectorAll("canvas.wave").forEach((c) => c._peaks && drawWave(c, c._peaks, 0)));

/* ---------------------------------------------------------------- studio */

const studio = {
  mount() {
    const box = h("textarea", {
      class: "script", id: "script", spellcheck: "false", "aria-label": T("Script"),
      placeholder: T("Enter or paste your script."),
    });
    box.value = ui.text;
    box.addEventListener("input", () => { ui.text = box.value; store.set("text", ui.text); studio.updateGo(); });
    box.addEventListener("keydown", (e) => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) studio.go(); });

    main.replaceChildren(
      h("header", { class: "view-head" },
        h("h1", { class: "view-title", text: T("Studio") }),
        h("p", { class: "view-sub", id: "studio-sub" })),
      h("div", { id: "studio-callout" }),
      h("div", { class: "chain", id: "chain" },
        h("section", { class: "stage", id: "stage-script" },
          h("div", { class: "node", text: "1" }),
          h("div", { class: "stage-head" }, h("h2", { text: T("Script") }), h("span", { class: "spacer" }), h("div", { id: "lang" })),
          h("div", { class: "stage-body" }, box,
            h("div", { class: "script-foot" }, h("div", { id: "polish" }), h("span", { class: "count", id: "count" })),
            h("p", { class: "note", id: "lang-note", style: "margin-top:8px" }))),
        h("section", { class: "stage", id: "stage-voice" },
          h("div", { class: "node", text: "2" }),
          h("div", { class: "stage-head" }, h("h2", { text: T("Voice") })),
          h("div", { class: "stage-body" }, h("div", { class: "chips", id: "voice-chips" }), cloud.voiceBox(), h("p", { class: "note", id: "voice-note", style: "margin-top:8px" }))),
        h("section", { class: "stage", id: "stage-model" },
          h("div", { class: "node", text: "3" }),
          h("div", { class: "stage-head" }, h("h2", { text: T("Model") })),
          h("div", { class: "stage-body" }, h("div", { class: "chips", id: "model-chips" }), h("p", { class: "note", id: "model-note", style: "margin-top:8px" }), cloud.accountBox())),
        h("div", { class: "transport" },
          h("div", { class: "node" }, icon("wave")),
          h("div", {},
            h("div", { class: "go-row" },
              h("button", { class: "go", id: "go", type: "button", text: T("Make the voice"), onclick: () => studio.go() }),
              h("p", { class: "go-note", id: "go-note" })),
            h("div", { id: "speak-progress" })))),
      h("hr", { class: "rule" }),
      h("div", { class: "stage-head" },
        h("h2", { class: "section-title", text: T("Your clips"), style: "margin:0" }), h("span", { class: "spacer" }),
        h("button", { class: "btn small", type: "button", text: T("Open the clips folder"), onclick: () => attempt(() => api.post("/api/open", { what: "outputs" })) })),
      h("div", { id: "clips" }));
    this.update();
    if (cloud.on) cloud.checkSaved();
  },

  update() { keepFocus(() => this.build()); },

  build() {
    if (!S || !document.getElementById("chain")) return;
    const ready = installed();
    if (!ui.language) ui.language = S.settings.language;
    if (!ui.script) ui.script = S.settings.script;
    const other = ui.language !== "hi" && ui.language !== "en";
    // the languages on offer: whatever the installed models speak between them
    const offer = new Map();
    if (LANGS) for (const m of (ready.length ? ready : S.models)) for (const [code, name] of LANGS.models[m.id] || []) offer.set(code, name);
    if (ui.language !== "other" && LANGS && offer.size && !offer.has(ui.language)) ui.language = "other";
    // the model has to speak the script's language: stay on the chosen one if it does, else move to one that does
    // (the model the user last picked comes back as soon as the language is one it speaks)
    const fits = (id) => ready.some((m) => m.id === id && speaks(id, ui.language));
    const first = ready.find((m) => speaks(m.id, ui.language)) || ready[0];
    ui.model = [store.get("model"), ui.model].find(fits) || (first ? first.id : "");
    const model = ready.find((m) => m.id === ui.model);
    if (!S.voices.find((v) => v.id === ui.voice)) ui.voice = model && !model.needs_voice && ui.voice === "" && store.get("voice") === "" && store.get("picked") ? "" : (S.voices[0] ? S.voices[0].id : "");
    if (model && model.needs_voice && !ui.voice && S.voices[0]) ui.voice = S.voices[0].id;

    // callout when nothing can be made yet: one button installs the model that suits this PC
    const callout = document.getElementById("studio-callout");
    const installing = activeJobs("install")[0];
    const pick = S.plan && S.models.find((m) => m.id === S.plan.pick);
    if (ready.length || (cloud.on && !installing)) callout.replaceChildren();
    else if (installing) {
      if (!callout.querySelector('[data-install="' + installing.id + '"]')) {
        callout.replaceChildren(h("div", { class: "callout", "data-install": installing.id },
          h("p", {}, h("b", { text: installing.title + ". " }), T("This is a one-time download. You can write your script meanwhile.")),
          h("div", { class: "progress" },
            h("div", { class: "row" },
              h("span", { text: T("Getting ready") }),
              h("button", { class: "btn small", type: "button", text: T("Cancel"), onclick: () => attempt(() => api.post("/api/jobs/cancel", { id: installing.id })) })),
            h("div", { class: "bar unknown" }, h("i")))));
      }
      this.updateInstall();
    } else if (pick) {
      callout.replaceChildren(h("div", { class: "callout" },
        h("p", {}, h("b", { text: T("One step before the first clip: install a voice model.") })),
        h("p", { text: pick.name + " suits this PC best. It is a one-time download of " + gb(pick.size_gb + pick.engine_gb) + "; the app sets it up and tests it by itself." }),
        h("div", { class: "adder-ways" },
          h("button", { class: "btn primary", type: "button", text: T("Install ") + pick.name, onclick: async (e) => {
            e.target.disabled = true;
            if (await attempt(() => api.post("/api/models/install", { id: pick.id }))) refresh(); else e.target.disabled = false;
          } }),
          h("a", { class: "btn quiet", href: "#models", text: T("See all models") }))));
    } else {
      callout.replaceChildren(h("div", { class: "callout" },
        h("p", {}, h("b", { text: T("No model is installed yet.") })),
        h("p", { text: S.plan ? "A model is the part that speaks. See which ones this PC can run." : "Looking at this PC to see which model suits it." }),
        S.plan ? h("a", { class: "btn primary", href: "#models", text: T("Choose a model") }) : ""));
    }

    {
    // Quick choices use the device region as a suggestion; all languages remain available.
    const locale = (navigator.language || "en").split("-");
    const region = (locale[1] || "").toUpperCase();
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const deviceLanguage = locale[0].toLowerCase();
    const suggested = deviceLanguage !== "en" && offer.has(deviceLanguage) ? deviceLanguage : zone === "Asia/Dhaka" ? "bn" : zone === "Asia/Kolkata" || zone === "Asia/Calcutta" ? "hi" : region === "BD" ? "bn" : region === "IN" ? "hi" : deviceLanguage;
    const primary = suggested !== "en" && offer.has(suggested) ? suggested : "";
    const label = (code, name) => code === "bn" ? "Bangla or Banglish" : code === "hi" ? "Hindi or Hinglish" : name;
    const options = [...offer.entries()].filter(([code]) => code !== primary && code !== "en").sort((a, b) => a[1].localeCompare(b[1]));
    const host = document.getElementById("lang");
    if (!host.querySelector("select")) {
      const first = h("button", { type: "button", onclick: (e) => { ui.language = e.currentTarget.dataset.code; ui.langChoosing = false; studio.update(); } });
      const english = h("button", { type: "button", text: T("English"), onclick: () => { ui.language = "en"; ui.langChoosing = false; studio.update(); } });
      const more = h("button", { type: "button", text: T("Other"), onclick: () => { ui.langChoosing = true; studio.update(); host.querySelector("select").focus(); } });
      const select = h("select", { class: "lang-pick", "aria-label": T("Language of the script"), onchange: (e) => { ui.language = e.target.value; if (ui.language !== "other") { ui.other = ui.language; store.set("other", ui.language); } ui.langChoosing = true; studio.update(); } });
      host.replaceChildren(h("div", { class: "seg", role: "group", "aria-label": T("Language of the script") }, first, english, more), select);
    }
    const [first, english, more] = host.querySelectorAll("button");
    const select = host.querySelector("select");
    first.hidden = !primary;
    first.dataset.code = primary;
    first.textContent = primary ? label(primary, offer.get(primary)) : "";
    first.setAttribute("aria-pressed", String(!!primary && ui.language === primary));
    english.hidden = !offer.has("en");
    english.setAttribute("aria-pressed", String(ui.language === "en"));
    const isOther = ui.language !== primary && ui.language !== "en";
    more.hidden = !options.length;
    more.setAttribute("aria-pressed", String(isOther || !!ui.langChoosing));
    select.hidden = !(options.length && (isOther || ui.langChoosing));
    const signature = JSON.stringify(options);
    if (select.dataset.signature !== signature && document.activeElement !== select) {
      select.replaceChildren(h("option", { value: "other", text: T("Choose a language") }), ...options.map(([code, name]) => h("option", { value: code, text: label(code, name) })));
      select.dataset.signature = signature;
    }
    if (document.activeElement !== select) select.value = isOther && offer.has(ui.language) ? ui.language : "other";
    const box = document.getElementById("script");
    if (box) box.placeholder = T("Enter or paste your script.");
    document.getElementById("lang-note").textContent = (cloud.on
      ? T("ElevenLabs works out the language from the text. This choice is for the models on this PC and for script polishing.")
      : T("Suggested from device language and time zone; choose another if needed. Language and romanized text support depend on the model."))
      + (ui.language === "bn" ? " " + T("Banglish, Bangla written in English letters, may be misread by some models. Try a short line first. If it sounds wrong, write in Bangla script.") : "");

    }

    // polish
    const canPolish = S.settings.has_key && S.settings.gemini_model;
    const mode = h("select", { "aria-label": T("How to write the polished script"), onchange: (e) => { ui.script = e.target.value; } },
      h("option", { value: "keep", text: T("Keep my spelling") }),
      h("option", { value: "devanagari", text: T("Write Hindi in Devanagari") }),
      h("option", { value: "english", text: T("English script") }));
    mode.value = ui.script;
    document.getElementById("polish").replaceChildren(
      canPolish
        ? (other
          ? h("button", { class: "btn", type: "button", disabled: ui.polishing, "data-focus": "polish", text: ui.polishing ? "Polishing" : "Polish script", onclick: () => studio.polish() })
          : h("div", { class: "polish" },
            h("button", { class: "btn", type: "button", disabled: ui.polishing, "data-focus": "polish", text: ui.polishing ? "Polishing" : "Polish script", onclick: () => studio.polish() }), mode))
        : h("a", { class: "btn", href: "#settings", text: T("Set up script polishing") }),
      ui.undo !== null ? h("button", { class: "btn quiet", type: "button", text: T("Undo polish"), onclick: () => studio.setText(ui.undo, true) }) : "");

    // voices
    const chips = S.voices.map((v) => h("button", {
      class: "chip", type: "button", "data-focus": "voice:" + v.id, "aria-pressed": String(ui.voice === v.id),
      onclick: () => { ui.voice = v.id; store.set("voice", v.id); store.set("picked", "1"); studio.update(); },
    }, v.name, v.builtin ? h("small", { text: T("computer made") }) : ""));
    if (model && !model.needs_voice) {
      chips.push(h("button", { class: "chip", type: "button", "data-focus": "voice:", "aria-pressed": String(ui.voice === ""), text: T("Model's own voice"),
        onclick: () => { ui.voice = ""; store.set("voice", ""); store.set("picked", "1"); studio.update(); } }));
    }
    chips.push(h("a", { class: "chip add", href: "#voices", "data-focus": "voice+", text: T("Add your voice") }));
    document.getElementById("voice-chips").replaceChildren(...chips);
    document.getElementById("voice-chips").hidden = cloud.on;
    const onlySample = !cloud.on && S.voices.length === 1 && S.voices[0].builtin;
    document.getElementById("voice-note").textContent = onlySample ? T("Only the sample voice is here so far. Add a clear 3 to 10 second recording of your own voice to try cloning it.") : "";

    // models
    // ElevenLabs is one more choice here. A model on this PC is always the one chosen at the start.
    const elevenChip = h("button", { class: "chip", type: "button", "data-focus": "model:elevenlabs", "aria-pressed": String(cloud.on), onclick: () => cloud.choose(true) }, "ElevenLabs", h("small", { text: T("cloud") }));
    document.getElementById("model-chips").replaceChildren(...(ready.length
      ? ready.map((m) => {
        const can = speaks(m.id, ui.language);
        return h("button", {
          class: "chip" + (can ? "" : " off"), type: "button", "data-focus": "model:" + m.id, disabled: !can, "aria-pressed": String(!cloud.on && ui.model === m.id),
          onclick: () => { ui.model = m.id; store.set("model", m.id); cloud.choose(false); },
        }, m.name, h("small", { text: !can ? "no " + langName(ui.language) : m.device === "cpu" ? "on the processor" : "on the graphics card" }));
      })
      : [cloud.on
        ? h("button", { class: "chip", type: "button", "data-focus": "model:none", "aria-pressed": "false", onclick: () => cloud.choose(false) }, T("A model on this PC"), h("small", { text: T("not installed") }))
        : h("a", { class: "chip add", href: "#models", "data-focus": "model:none", text: T("Install a model") })]), elevenChip);
    const mute = ready.filter((m) => !speaks(m.id, ui.language)).map((m) => m.name);
    const noteText = (model ? model.summary : "")
      + (mute.length ? " " + mute.join(" and ") + (mute.length > 1 ? " do" : " does") + " not speak " + langName(ui.language) + "." : "");
    const modelNoteEl = document.getElementById("model-note");
    const activeUpgrade = model && S && S.jobs && S.jobs.find((j) => j.kind === "install" && j.about && j.about.model === model.id && (j.status === "waiting" || j.status === "running"));
    if (cloud.on) {
      modelNoteEl.textContent = "";
    } else if (activeUpgrade) {
      const gpuName = S.plan && S.plan.gpu ? S.plan.gpu.name : "GPU";
      modelNoteEl.replaceChildren(
        h("span", { text: noteText + " " }),
        h("div", { class: "gpu-banner-studio upgrading", "data-studio-install": activeUpgrade.id },
          h("div", { class: "gpu-banner-content" },
            h("strong", { text: T("⚡ Upgrading ") + model.name + " to " + gpuName + "... " }),
            h("span", { class: "gpu-status-text", text: activeUpgrade.status === "waiting" ? "Waiting its turn" : (activeUpgrade.detail || "Getting ready") }),
            h("div", { class: "bar" + (activeUpgrade.progress ? "" : " unknown") },
              h("i", { style: "width:" + Math.round((activeUpgrade.progress || 0) * 100) + "%" })
            )
          ),
          h("button", {
            class: "btn small quiet danger",
            type: "button",
            text: T("Cancel"),
            onclick: () => attempt(() => api.post("/api/jobs/cancel", { id: activeUpgrade.id }))
          })
        )
      );
    } else if (model && model.can_gpu) {
      const gpuName = S.plan && S.plan.gpu ? S.plan.gpu.name : "GPU";
      const shortName = gpuName.replace(/^NVIDIA GeForce /i, "");
      const btnText = "⚡ Switch to " + shortName;
      modelNoteEl.replaceChildren(
        h("span", { text: noteText + " " }),
        h("div", { class: "gpu-banner-studio" },
          h("div", { class: "gpu-banner-content" },
            h("strong", { text: T("⚡ Accelerate with ") + gpuName + ": " }),
            h("span", { text: model.name + " is currently running on the processor. Switch to your graphics card for 10x-20x faster voice generation." })
          ),
          h("button", {
            class: "btn small btn-switch-gpu",
            type: "button",
            text: btnText,
            onclick: async (e) => {
              const btn = e.target;
              btn.disabled = true;
              btn.textContent = "Switching to GPU...";
              const ok = await attempt(() => api.post("/api/models/install", { id: model.id }));
              if (ok) {
                toast("Switching " + model.name + " to " + gpuName + "...");
                refresh();
              } else {
                btn.disabled = false;
                btn.textContent = btnText;
              }
            }
          })
        )
      );
    } else {
      modelNoteEl.textContent = noteText;
    }

    document.getElementById("stage-voice").classList.toggle("lit", cloud.on ? !!cloud.voice : !!ui.voice || (!!model && !model.needs_voice));
    document.getElementById("stage-model").classList.toggle("lit", cloud.on ? cloud.hasKey() : !!model);
    document.getElementById("studio-sub").textContent = cloud.on
      ? T("Write a script, pick a voice, and ElevenLabs speaks it. Your text is sent to ElevenLabs over the internet.")
      : T("Write a script, pick a voice, and the model speaks it in that voice. Local models such as OmniVoice run on this computer. ElevenLabs is a cloud service and receives your text.");
    cloud.paint();
    this.updateGo();
    this.updateProgress();
    this.updateClips();
  },

  updateGo() {
    const go = document.getElementById("go");
    if (!go || !S) return;
    const text = ui.text.trim();
    const model = installed().find((m) => m.id === ui.model);
    const count = document.getElementById("count");
    count.textContent = text.length ? text.length.toLocaleString() + " characters" : "";
    document.getElementById("stage-script").classList.toggle("lit", !!text);
    const speaking = activeJobs("speak").length > 0 || cloud.making;
    go.textContent = cloud.on ? T("Create speech with ElevenLabs") : T("Make the voice");
    let why = "";
    if (cloud.on) why = cloud.missing(text);
    else if (!model) why = activeJobs("install").length ? "A model is being installed. This will be ready when it finishes." : "Install a model first.";
    else if (!text) why = "Write a script first.";
    else if (text.length > S.limits.script) why = "This script is too long. Keep it under " + S.limits.script.toLocaleString() + " characters.";
    else if (ui.language === "other") why = "Choose the language of the script.";
    else if (!speaks(model.id, ui.language)) why = model.name + " does not speak " + langName(ui.language) + ". Pick another model or language.";
    else if (model.needs_voice && !ui.voice) why = "Pick a voice.";
    go.disabled = !!why || speaking;
    const note = document.getElementById("go-note");
    if (why) note.textContent = why;
    else if (speaking) note.textContent = "";
    else if (cloud.on) note.textContent = cloud.summary(text);
    else {
      // a spoken second is about 16 characters of script, and about 5 where words are written without spaces
      const voice = text.length / (LANGS && LANGS.dense.includes(ui.language) ? 5 : 16);
      note.textContent = "About " + seconds(voice) + " of voice" + (model.per10 ? ", ready in about " + seconds(Math.max(2, voice * model.per10 / 10)) + " on this PC." : ".");
    }
  },

  /* The first install or active GPU upgrade, watched from the Studio: only the words and the bar change. */
  updateInstall() {
    const job = activeJobs("install")[0];
    const box = job && document.querySelector('[data-install="' + job.id + '"]');
    if (box) {
      box.querySelector(".progress span").textContent = job.status === "waiting" ? "Waiting its turn" : (job.detail || "Getting ready");
      box.querySelector(".bar").classList.toggle("unknown", !job.progress);
      box.querySelector(".bar i").style.width = Math.round((job.progress || 0) * 100) + "%";
    }
    const upgradeEl = job && document.querySelector('[data-studio-install="' + job.id + '"]');
    if (upgradeEl) {
      const statusSpan = upgradeEl.querySelector(".gpu-status-text");
      if (statusSpan) statusSpan.textContent = job.status === "waiting" ? "Waiting its turn" : (job.detail || "Getting ready");
      const bar = upgradeEl.querySelector(".bar");
      if (bar) {
        bar.classList.toggle("unknown", !job.progress);
        const iEl = bar.querySelector("i");
        if (iEl) iEl.style.width = Math.round((job.progress || 0) * 100) + "%";
      }
    } else if (!cloud.on && job && job.about && job.about.model === ui.model) {
      studio.update();
    }
  },

  updateProgress() {
    const box = document.getElementById("speak-progress");
    if (!box) return;
    const job = activeJobs("speak")[0];
    document.getElementById("chain").classList.toggle("running", !!job || cloud.making);
    if (!job && cloud.making) {
      if (!box.querySelector('[data-job="elevenlabs"]')) box.replaceChildren(h("div", { class: "progress", "data-job": "elevenlabs", role: "status" },
        h("div", { class: "row" }, h("span", { text: T("ElevenLabs is making the clip") })), h("div", { class: "bar unknown" }, h("i"))));
      return;
    }
    if (!job) { box.replaceChildren(); return; }
    let words = job.detail || "Starting the model";
    if (job.status === "waiting") {
      const other = (S.jobs || []).find((j) => (j.status === "running" || j.status === "waiting") && j.id !== job.id);
      if (other && other.kind === "install") {
        const targetModel = S.models && other.about && other.about.model ? S.models.find((m) => m.id === other.about.model) : null;
        words = "Waiting for " + (targetModel ? targetModel.name : "installation") + " to finish (" + (other.detail || "downloading") + ")";
      } else {
        words = "Waiting for the job before this one";
      }
    }
    const wide = Math.round((job.progress || 0) * 100) + "%";
    const old = box.querySelector('.progress[data-job="' + job.id + '"]');
    if (old) { // same job: change the words and the bar, leave the Cancel button where it is
      old.querySelector("span").textContent = words;
      old.querySelector(".bar").classList.toggle("unknown", !job.progress);
      old.querySelector(".bar i").style.width = wide;
      return;
    }
    box.replaceChildren(h("div", { class: "progress", "data-job": job.id },
      h("div", { class: "row" },
        h("span", { text: words }),
        h("button", { class: "btn small", type: "button", text: T("Cancel"), onclick: () => attempt(() => api.post("/api/jobs/cancel", { id: job.id })) })),
      h("div", { class: "bar" + (job.progress ? "" : " unknown") }, h("i", { style: "width:" + wide }))));
  },

  updateClips() {
    const box = document.getElementById("clips");
    if (!box) return;
    if (!S.clips.length) {
      box.replaceChildren(h("p", { class: "empty", text: T("Clips you make appear here, ready to play and download.") }));
      return;
    }
    const have = new Map([...box.querySelectorAll(".clip")].map((el) => [el.dataset.id, el]));
    const rows = S.clips.slice(0, 60).map((c) => have.get(c.id) || studio.clipRow(c));
    box.replaceChildren(...rows);
    syncPlayButtons();
  },

  clipRow(c) {
    const format = c.format === "mp3" ? "mp3" : "wav";
    const url = "/media/clip/" + c.id + "." + format;
    const canvas = waveFor(url);
    const made = (c.audio ? c.audio + " s of voice, " : "") + "made in " + seconds(c.seconds);
    const row = h("article", { class: "clip" },
      playButton(url, () => canvas), canvas,
      h("div", { class: "clip-actions" },
        h("a", { class: "btn small", href: url + "?download=1", download: "" }, icon("down"), "Download " + format.toUpperCase()),
        h("button", { class: "btn small quiet", type: "button", text: T("Use this script"), onclick: () => { if (ui.view === "studio") studio.setText(c.text); else { ui.text = c.text; store.set("text", ui.text); location.hash = "#studio"; } } }),
        h("button", { class: "btn small quiet", type: "button", text: T("Rename"), onclick: async () => {
          const name = prompt("Name this clip", c.name || "");
          if (name === null) return;
          if (await attempt(() => api.post("/api/clips/rename", { id: c.id, name }))) { row.remove(); refresh(); }
        }}),
        h("button", { class: "btn small quiet danger", type: "button", text: T("Delete"), onclick: async () => {
          if (!confirm("Delete this clip permanently?")) return;
          if (playing && playing.key === url) player.pause();
          if (await attempt(() => api.post("/api/clips/delete", { id: c.id }))) { row.remove(); refresh(); }
        } })),
      h("p", { class: "clip-text" }, c.name ? h("strong", { text: c.name }) : null, c.name ? h("br") : null, c.text),
      h("p", { class: "clip-meta" }, h("span", { class: "play-eq", "aria-hidden": "true" }, h("i"), h("i"), h("i")), h("span", { class: "play-word", text: T("Playing · ") }), h("span", { text: [c.voice, c.model_name, c.language && c.language !== "hi" && c.language !== "en" ? (c.language_name || c.language) : "", made, c.created].filter(Boolean).join(", ") })));
    row.append(h("canvas", { class: "spectrum", role: "img", "aria-label": T("Audio spectrum") }));
    row.dataset.id = c.id;
    return row;
  },

  setText(text, isUndo) {
    ui.undo = isUndo ? null : ui.undo;
    ui.text = text;
    store.set("text", text);
    const box = document.getElementById("script");
    if (box) { box.value = text; box.focus(); window.scrollTo({ top: 0, behavior: "smooth" }); }
    this.update();
  },

  async polish() {
    const text = ui.text.trim();
    if (!text) { toast("Write a script first.", true); return; }
    ui.polishing = true;
    this.update();
    const out = await attempt(() => api.post("/api/polish", { text, script: ui.script, language: ui.language }));
    ui.polishing = false;
    if (out && out.text) {
      ui.undo = ui.text;
      ui.text = out.text;
      store.set("text", out.text);
      const box = document.getElementById("script");
      if (box) box.value = out.text;
      toast(out.switched_to
        ? "Script polished with " + out.switched_to + ": the model you had picked was not available just now, so the app switched."
        : "Script polished. Read it once before making the voice.");
      if (out.switched_to) refresh();
    }
    this.update();
  },

  async go() {
    const go = document.getElementById("go");
    if (!go || go.disabled) return;
    if (cloud.on) return cloud.make();
    go.disabled = true;
    const sent = await attempt(() => api.post("/api/generate", { text: ui.text, voice: ui.voice, model: ui.model, language: ui.language }));
    if (sent) { ui.undo = null; await refresh(); } else this.updateGo();
  },
};

/* ---------------------------------------------------------------- ElevenLabs as a choice in the Studio */

const ELEVEN_MODELS = [["eleven_v3", "Eleven v3"], ["eleven_multilingual_v2", "Multilingual v2"], ["eleven_flash_v2_5", "Flash v2.5"]];
const ELEVEN_MAX = 5000;

/* Whether the Studio speaks through ElevenLabs. It is off each time the app is
   opened, and turning it on sends nothing: only Load voices and Create speech
   do. A typed key lives in its field alone, so leaving the Studio clears it. */
const cloud = {
  on: false,
  saved: false, // is there a key in the Keychain? Asked only once ElevenLabs is chosen
  voices: [], voice: "", model: ELEVEN_MODELS[0][0],
  unsure: false, // the Keychain did not answer
  typed: false, // the voices were loaded with a typed key, which is gone once the page is left
  loading: false, making: false, said: "",
  els: null,

  voiceBox() {
    if (this.typed) this.forget();
    this.said = "";
    const voice = h("select", { "aria-label": T("ElevenLabs voice"), onchange: () => { this.voice = voice.value; studio.update(); } });
    this.els = { voice };
    return this.els.voiceBox = h("div", { class: "cloud-box", id: "cloud-voice", hidden: true },
      voice, h("p", { class: "note", text: T("These voices come from your ElevenLabs account. The voices saved on this PC are not used or uploaded.") }));
  },
  accountBox() {
    const els = this.els;
    els.model = h("select", { "aria-label": T("ElevenLabs model"), onchange: () => { this.model = els.model.value; studio.update(); } },
      ...ELEVEN_MODELS.map(([id, name]) => h("option", { value: id, text: name })));
    els.key = h("input", { type: "password", autocomplete: "off", "aria-label": T("ElevenLabs API key"), oninput: () => { this.forget(); this.said = ""; studio.update(); } });
    els.load = h("button", { class: "btn", type: "button", text: T("Load voices"), onclick: () => this.load() });
    els.said = h("p", { class: "note", role: "status" });
    return els.accountBox = h("div", { class: "cloud-box", id: "cloud-account", hidden: true },
      h("p", { class: "note", text: T("ElevenLabs is a cloud service. Load voices sends your key; creating speech sends your text and the chosen voice. It may use credits or cost money. Nothing is sent until you press a button.") }),
      h("label", { class: "field" }, h("span", { text: T("ElevenLabs model") }), els.model),
      h("label", { class: "field" }, h("span", { text: T("ElevenLabs API key") }), els.key),
      els.load, els.said,
      h("a", { class: "link", href: "#elevenlabs", text: T("Save or remove a key") }));
  },

  hasKey() { return !!(this.els && this.els.key.value.trim()) || this.saved; },
  auth() { const key = this.els.key.value.trim(); return { key, use_saved: !key && this.saved }; },
  forget() { this.voices = []; this.voice = ""; this.typed = false; },
  voiceName() { return (this.voices.find((v) => v.id === this.voice) || {}).name || ""; },

  choose(on) {
    this.on = on;
    studio.update();
    if (on) this.checkSaved(); // pressing it again asks again, for a Keychain that was locked
  },
  async checkSaved() {
    const was = this.unsure;
    try { this.saved = !!(await api.get("/api/elevenlabs/key-status")).saved; this.unsure = false; } catch { this.saved = false; this.unsure = true; }
    if (this.unsure) this.said = T("Keychain status unavailable. A temporary key can still be used.");
    else if (was) this.said = "";
    if (!this.saved && !this.typed && this.voices.length) this.forget();
    studio.update();
  },
  async load() {
    if (this.loading || this.making || !this.hasKey()) return;
    const auth = this.auth(), had = this.voice, at = this.els;
    this.loading = true; this.said = T("Loading voices from ElevenLabs...");
    studio.update();
    const out = await attempt(() => api.post("/api/elevenlabs/voices", auth));
    this.loading = false;
    if (at !== this.els && !auth.use_saved) { this.said = ""; studio.update(); return; } // the page was left, and the typed key with it
    this.forget();
    if (out) {
      this.voices = out.voices;
      this.typed = !auth.use_saved;
      if (out.voices.some((v) => v.id === had)) this.voice = had;
    }
    this.said = !out ? T("Could not load voices.") : out.voices.length ? T("Voices loaded. Choose one in the Voice step.") : T("No voices found in this account.");
    studio.update();
    if (!out && auth.use_saved) await this.checkSaved(); // the key may have been removed or locked since
    if (at === this.els && lostFocus()) (at.load.disabled ? at.key : at.load).focus({ preventScroll: true });
  },

  missing(text) {
    if (!this.hasKey()) return T("Enter an ElevenLabs API key in the Model step.");
    if (!this.voices.length) return T("Load your ElevenLabs voices in the Model step.");
    if (!this.voice) return T("Choose an ElevenLabs voice.");
    if (!text) return T("Write a script first.");
    if (text.length > ELEVEN_MAX) return T("This script is too long for ElevenLabs. Keep it under 5,000 characters.");
    return "";
  },
  summary(text) {
    // one English sentence, like the local estimate beside the button: half-translated pieces would read as a jumble
    return "Sends " + text.length.toLocaleString() + " characters to ElevenLabs. Voice: " + this.voiceName() + ". Model: "
      + ELEVEN_MODELS.find(([id]) => id === this.model)[1] + ". May use credits.";
  },

  paint() {
    const e = this.els;
    e.voiceBox.hidden = e.accountBox.hidden = !this.on;
    const busy = this.loading || this.making;
    const list = JSON.stringify(this.voices);
    if (e.voice.dataset.list !== list) {
      e.voice.dataset.list = list;
      e.voice.replaceChildren(h("option", { value: "", text: this.voices.length ? T("Choose a voice") : T("Load voices in the Model step first") }),
        ...this.voices.map((v) => h("option", { value: v.id, text: v.name })));
    }
    e.voice.value = this.voice; e.model.value = this.model;
    e.voice.disabled = busy || !this.voices.length;
    e.model.disabled = e.key.disabled = busy;
    e.load.disabled = busy || !this.hasKey();
    e.key.placeholder = this.saved ? T("Using the key saved in Keychain") : T("Paste your key");
    if (e.said.textContent !== this.said) e.said.textContent = this.said;
  },

  async make() {
    const text = ui.text.trim();
    if (this.making || this.missing(text)) return;
    const auth = this.auth(), had = document.activeElement;
    this.making = true;
    studio.update();
    const out = await attempt(() => api.post("/api/elevenlabs/generate", { ...auth, voice_id: this.voice, voice_name: this.voiceName(), model: this.model, text }));
    this.making = false;
    if (out) {
      ui.undo = null;
      toast(T("Your clip is ready."));
      await refresh();
      const row = ui.view === "studio" && [...document.querySelectorAll("#clips .clip")].find((el) => el.dataset.id === out.clip.id);
      if (row) row.querySelector(".play").click();
    }
    studio.update();
    if (!out && auth.use_saved) await this.checkSaved();
    if (had && had.isConnected && lostFocus()) (had.disabled ? document.getElementById("script") : had).focus({ preventScroll: true });
  },
};

/* ---------------------------------------------------------------- voices */

const READ_ALOUD = "Namaste doston, main apni awaaz ka ek chhota sa sample record kar raha hoon. Aaj mausam bahut achha hai, aur main ek naya video banane wala hoon.";

const voicesView = {
  mount() {
    main.replaceChildren(
      h("header", { class: "view-head" },
        h("h1", { class: "view-title", text: T("Voices") }),
        h("p", { class: "view-sub", text: T("A voice is a short recording the model copies. Save yours once and use it for every clip.") })),
      h("div", { id: "voice-list" }),
      h("hr", { class: "rule" }),
      h("h2", { class: "section-title", text: T("Add a voice") }),
      h("div", { class: "adder", id: "adder" }));
    this.update();
    this.renderAdder();
  },

  update() {
    const box = document.getElementById("voice-list");
    if (!box || !S) return;
    box.replaceChildren(...S.voices.map((v) => {
      const url = "/media/voice/" + v.id + ".wav";
      return h("article", { class: "voice" },
        playButton(url),
        h("div", {},
          h("h3", { text: v.name }),
          h("p", { class: "note", text: v.builtin ? v.note : v.seconds + " seconds, added " + v.created })),
        h("div", { class: "actions" }, v.builtin ? "" : [
          h("button", { class: "btn small", type: "button", text: T("Rename"), onclick: async () => {
            const name = prompt("Name for this voice", v.name);
            if (name && await attempt(() => api.post("/api/voices/rename", { id: v.id, name }))) refresh();
          } }),
          h("button", { class: "btn small danger", type: "button", text: T("Delete"), onclick: async () => {
            if (confirm("Delete the voice \"" + v.name + "\"? Clips already made with it are kept.") && await attempt(() => api.post("/api/voices/delete", { id: v.id }))) refresh();
          } }),
        ]));
    }));
    syncPlayButtons();
  },

  renderAdder() {
    const box = document.getElementById("adder");
    if (!box) return;
    if (ui.adding === "record") return this.renderRecording(box);
    if (ui.adding === "trim" && ui.trim) return this.renderTrim(box);
    if (ui.adding === "draft" && ui.draft) return this.renderDraft(box);
    const file = h("input", { type: "file", accept: "audio/*,video/mp4,.wav,.mp3,.m4a,.ogg,.flac,.aac", hidden: true, onchange: (e) => e.target.files[0] && this.fromFile(e.target.files[0]) });
    box.replaceChildren(
      h("p", { text: T("Use a clear recording of one person. OmniVoice recommends 3 to 10 seconds. Longer references may slow inference and reduce quality. Choose a segment when uploading; recordings are limited to 15 seconds.") }),
      h("div", { class: "adder-ways" },
        h("button", { class: "btn primary", type: "button", onclick: () => this.record() }, icon("mic"), T("Record now")),
        h("button", { class: "btn", type: "button", text: T("Choose an audio file"), onclick: () => file.click() }), file),
      h("ul", { class: "tips" },
        h("li", { text: T("A quiet room, no music and no echo.") }),
        h("li", { text: T("Speak the way you want the clips to sound: the model copies the mood and speed too.") }),
        h("li", { text: T("Keep the microphone a hand's width away so the sound does not distort.") })));
  },

  async record() {
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    } catch {
      toast("The browser could not use the microphone. Allow microphone access for this page, or choose an audio file instead.", true);
      return;
    }
    const ctx = new AudioContext();
    const analyser = ctx.createAnalyser();
    analyser.fftSize = 1024;
    ctx.createMediaStreamSource(stream).connect(analyser);
    const recorder = new MediaRecorder(stream);
    const chunks = [];
    recorder.ondataavailable = (e) => e.data.size && chunks.push(e.data);
    recorder.onstop = async () => {
      stream.getTracks().forEach((t) => t.stop());
      ctx.close();
      const cancelled = ui.rec && ui.rec.cancelled;
      ui.rec = null;
      if (cancelled) { ui.adding = null; this.renderAdder(); return; }
      await this.fromBuffer(await new Blob(chunks).arrayBuffer(), "My voice");
    };
    ui.rec = { recorder, analyser, started: performance.now(), cancelled: false };
    ui.adding = "record";
    recorder.start();
    this.renderAdder();
  },

  renderRecording(box) {
    const time = h("div", { class: "rec-time", text: "0:00" });
    const level = h("i");
    const wave = h("canvas", { class: "record-wave", role: "img", "aria-label": T("Live microphone level") });
    const orb = h("div", { class: "record-orb", "aria-hidden": "true" });
    box.replaceChildren(
      h("p", {}, h("b", { text: T("Recording. ") }), T("Read this aloud, or say anything in your normal voice:")),
      h("p", { class: "read-this", text: READ_ALOUD }),
      h("div", { class: "record-viz" }, time, orb, wave, h("div", { class: "meter" }, level)),
      h("div", { class: "adder-ways" },
        h("button", { class: "btn primary", type: "button", text: T("Stop and listen"), onclick: () => ui.rec && ui.rec.recorder.stop() }),
        h("button", { class: "btn quiet", type: "button", text: T("Cancel"), onclick: () => { if (ui.rec) { ui.rec.cancelled = true; ui.rec.recorder.stop(); } } })));
    const data = new Uint8Array(1024);
    const tick = () => {
      if (!ui.rec || !time.isConnected) return;
      const t = (performance.now() - ui.rec.started) / 1000;
      time.textContent = clock(t);
      ui.rec.analyser.getByteTimeDomainData(data);
      let peak = 0;
      for (const v of data) peak = Math.max(peak, Math.abs(v - 128) / 128);
      orb.style.transform = "scale(" + (1 + Math.min(1, peak * 3) * 0.14) + ")";
      drawWave(wave, Array.from({ length: 64 }, (_, i) => { let p = 0; for (let j = i * 16; j < (i + 1) * 16; j++) p = Math.max(p, Math.abs(data[j] - 128) / 128); return p; }), 1);
      level.style.width = Math.min(100, Math.round(peak * 130)) + "%";
      if (t >= 20) { ui.rec.recorder.stop(); return; }
      requestAnimationFrame(tick);
    };
    tick();
  },

  async fromFile(file) {
    if (ui.trim && ui.trim.url) URL.revokeObjectURL(ui.trim.url);
    ui.trim = { file, url: URL.createObjectURL(file), name: file.name.replace(/\.[^.]+$/, "").slice(0, 40), start: 0, end: null };
    ui.adding = "trim"; this.renderAdder();
  },
  renderTrim(box) {
    const d = ui.trim;
    const player = h("audio", { src: d.url, preload: "metadata", hidden: true });
    const viewer = h("div", { class: "trim-viewer", "aria-label": T("Audio waveform timeline") });
    const track = h("div", { class: "trim-track", dir: "ltr" });
    const canvas = h("canvas", { class: "trim-wave", "aria-hidden": "true" });
    const selected = h("div", { class: "trim-selected", "aria-hidden": "true" });
    const left = h("div", { class: "trim-handle", role: "slider", tabindex: "0", "data-edge": "start", "aria-label": T("Selection start") });
    const right = h("div", { class: "trim-handle", role: "slider", tabindex: "0", "data-edge": "end", "aria-label": T("Selection end") });
    const playhead = h("div", { class: "trim-playhead", "aria-hidden": "true" });
    const ruler = h("div", { class: "trim-ruler", "aria-hidden": "true" });
    const status = h("p", { class: "note", role: "status", text: T("Loading waveform...") });
    const preview = h("button", { class: "btn quiet", type: "button", text: T("Preview selection"), disabled: true });
    const cut = h("button", { class: "btn primary", type: "button", text: T("Trim and continue"), disabled: true });
    const zoomOut = h("button", { class: "btn quiet small", type: "button", text: "−", "aria-label": T("Zoom out"), disabled: true });
    const zoomIn = h("button", { class: "btn quiet small", type: "button", text: "+", "aria-label": T("Zoom in"), disabled: true });
    const fit = h("button", { class: "btn quiet small", type: "button", text: T("Fit"), disabled: true });
    const zoomSel = h("button", { class: "btn quiet small", type: "button", text: T("Zoom to selection"), disabled: true });
    const zoomLevel = h("span", { class: "trim-zoom-level" });
    const zoomBar = h("div", { class: "trim-zoom", dir: "ltr" }, h("span", { text: T("Waveform zoom") }), zoomOut, zoomLevel, zoomIn, fit, zoomSel);
    const nav = h("input", { class: "trim-nav", type: "range", min: "0", max: "1", value: "0", step: "1", "aria-label": T("Navigate timeline"), disabled: true });
    nav.addEventListener("input", () => { viewer.scrollLeft = Number(nav.value); });
    viewer.addEventListener("scroll", () => { nav.value = viewer.scrollLeft; });

    track.append(canvas, selected, left, right, playhead, ruler); viewer.append(track);
    let duration = 0, stopAt = null, dragState = null;
    const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
    const fmt = v => Math.floor(v / 60) + ":" + (v % 60).toFixed(2).padStart(5, "0");
    const play = h("button", { class: "trim-play", type: "button", "aria-label": T("Play original audio"), disabled: true }, icon("play"));
    const seek = h("input", { class: "trim-seek", type: "range", min: "0", max: "1", step: "0.01", value: "0", "aria-label": T("Playback position"), disabled: true });
    const clock = h("span", { class: "trim-clock", text: "0:00.00 / 0:00.00" });
    const volume = h("input", { class: "trim-volume", type: "range", min: "0", max: "1", step: "0.05", value: "1", "aria-label": T("Volume") });
    const transport = h("div", { class: "trim-transport", dir: "ltr" }, player, play,
      h("div", { class: "trim-transport-body" }, h("strong", { text: T("Original audio") }), seek),
      clock, h("label", { class: "trim-volume-wrap" }, h("span", { text: T("Volume") }), volume));
    function syncPlayer() {
      const total = Number.isFinite(player.duration) ? player.duration : duration;
      if (!Number.isFinite(total) || total <= 0) return;
      seek.max = total; seek.value = player.currentTime;
      clock.textContent = fmt(player.currentTime) + " / " + fmt(total);
      if (duration) playhead.style.left = clamp(player.currentTime / duration * 100, 0, 100) + "%";
    }
    function tickPlayer() {
      if (player.paused || !viewer.isConnected) return;
      if (stopAt !== null && player.currentTime >= stopAt) { player.pause(); return; }
      syncPlayer(); requestAnimationFrame(tickPlayer);
    }
    player.addEventListener("loadedmetadata", () => { play.disabled = seek.disabled = false; syncPlayer(); });
    player.addEventListener("timeupdate", syncPlayer);
    player.addEventListener("play", () => { play.replaceChildren(icon("pause")); play.setAttribute("aria-label", T("Pause audio")); requestAnimationFrame(tickPlayer); });
    player.addEventListener("pause", () => { stopAt = null; play.replaceChildren(icon("play")); play.setAttribute("aria-label", T("Play original audio")); syncPlayer(); });
    player.addEventListener("error", () => { play.disabled = seek.disabled = true; status.textContent = T("This file could not be played by the browser."); });
    play.addEventListener("click", () => { if (player.paused) { stopAt = null; player.play().catch(() => {}); } else player.pause(); });
    seek.addEventListener("input", () => { stopAt = null; player.currentTime = Number(seek.value); syncPlayer(); });
    volume.addEventListener("input", () => { player.volume = Number(volume.value); });

    function update() {
      if (!duration) return false;
      const len = d.end - d.start, valid = len >= 2.99999 && len <= 10.00001 && d.start >= 0 && d.end <= duration;
      const l = d.start / duration * 100, r = d.end / duration * 100;
      selected.style.left = l + "%"; selected.style.width = (r - l) + "%";
      left.style.left = l + "%"; right.style.left = r + "%";
      for (const [el, value] of [[left, d.start], [right, d.end]]) {
        el.setAttribute("aria-valuemin", "0"); el.setAttribute("aria-valuemax", duration.toFixed(2));
        el.setAttribute("aria-valuenow", value.toFixed(2)); el.setAttribute("aria-valuetext", fmt(value));
      }
      status.textContent = T("Start: ") + fmt(d.start) + "   ·   " + T("End: ") + fmt(d.end) + "   ·   " + T("Selected: ") + len.toFixed(2) + T(" seconds") + (valid ? "" : " — " + T("Select 3 to 10 seconds."));
      cut.disabled = preview.disabled = !valid;
      return valid;
    }
    function timeAt(e) { const rect = track.getBoundingClientRect(); return clamp((e.clientX - rect.left) / rect.width * duration, 0, duration); }
    track.addEventListener("pointerdown", e => {
      if (!duration || e.button !== 0) return;
      e.preventDefault(); player.pause(); stopAt = null;
      const t = timeAt(e), edge = e.target.getAttribute("data-edge");
      dragState = edge ? { mode: edge } : t > d.start && t < d.end ? { mode: "move", offset: t - d.start, length: d.end - d.start } : { mode: "new", anchor: t, moved: false };
      if (dragState.mode === "new") { d.start = d.end = t; update(); }
      track.setPointerCapture(e.pointerId);
    });
    track.addEventListener("pointermove", e => {
      if (!dragState) return;
      const bounds = viewer.getBoundingClientRect();
      if (e.clientX > bounds.right - 20) viewer.scrollLeft += 14;
      if (e.clientX < bounds.left + 20) viewer.scrollLeft -= 14;
      const t = timeAt(e);
      if (dragState.mode === "start") d.start = Math.min(t, d.end);
      else if (dragState.mode === "end") d.end = Math.max(t, d.start);
      else if (dragState.mode === "move") { d.start = clamp(t - dragState.offset, 0, duration - dragState.length); d.end = d.start + dragState.length; }
      else { dragState.moved = Math.abs(t - dragState.anchor) > 0.05; d.start = Math.min(t, dragState.anchor); d.end = Math.max(t, dragState.anchor); }
      update();
    });
    track.addEventListener("pointerup", e => {
      if (dragState && dragState.mode === "new" && !dragState.moved) { d.start = Math.min(dragState.anchor, Math.max(0, duration - 10)); d.end = Math.min(duration, d.start + 10); }
      dragState = null; update();
    });
    track.addEventListener("pointercancel", () => { dragState = null; update(); });
    for (const [el, edge] of [[left, "start"], [right, "end"]]) el.addEventListener("keydown", e => {
      if (!["ArrowLeft", "ArrowRight"].includes(e.key) || !duration) return;
      e.preventDefault(); const delta = (e.key === "ArrowLeft" ? -1 : 1) * (e.shiftKey ? 1 : 0.1);
      if (edge === "start") d.start = clamp(d.start + delta, 0, d.end);
      else d.end = clamp(d.end + delta, d.start, duration);
      update(); el.scrollIntoView({ block: "nearest", inline: "nearest" });
    });
    preview.addEventListener("click", () => { if (!update()) return; player.currentTime = d.start; stopAt = d.end; player.play().catch(() => { stopAt = null; }); });
    cut.addEventListener("click", async () => {
      if (!update()) return;
      player.pause(); stopAt = null; cut.disabled = preview.disabled = true;
      try {
        const wav = await prepareVoice(await d.file.arrayBuffer(), { start: d.start, end: d.end });
        if (ui.trim !== d) return;
        ui.draft = { blob: wav.blob, seconds: wav.seconds, cut: false, url: URL.createObjectURL(wav.blob), name: d.name, sourceTrim: true };
        ui.adding = "draft"; this.renderAdder();
      } catch (e) { update(); status.textContent = e.message || T("Unable to trim this recording."); }
    });
    box.replaceChildren(
      h("p", {}, T("Drag across the waveform to select a section, then drag its edges to adjust. Scroll horizontally for longer recordings.")),
      transport, zoomBar, viewer, nav, status,
      h("div", { class: "adder-ways" }, preview, cut,
        h("button", { class: "btn quiet", type: "button", text: T("Cancel"), onclick: () => { player.pause(); URL.revokeObjectURL(d.url); ui.trim = null; ui.adding = null; this.renderAdder(); } })));

    function drawWave(audio, center) {
      const minWidth = Math.max(1, viewer.clientWidth - 2), base = Math.max(minWidth, Math.ceil(duration * 24));
      d.zoom = clamp(d.zoom, minWidth / base, 16000 / base);
      const width = Math.round(clamp(base * d.zoom, minWidth, 16000));
      track.style.width = width + "px"; canvas.width = width; canvas.height = 100;
      const cx = canvas.getContext("2d"), data = audio.getChannelData(0), bars = Math.ceil(width / 3);
      cx.fillStyle = getComputedStyle(canvas).getPropertyValue("--trim-wave").trim() || "#9c8be0";
      for (let i = 0; i < bars; i++) {
        const a = Math.floor(i * data.length / bars), b = Math.floor((i + 1) * data.length / bars);
        let peak = 0; for (let j = a; j < b; j++) peak = Math.max(peak, Math.abs(data[j]));
        const height = Math.max(2, Math.min(96, peak * 92)); cx.fillRect(i * 3, 50 - height / 2, 2, height);
      }
      ruler.replaceChildren();
      const pixelsPerSecond = width / duration;
      const step = pixelsPerSecond > 75 ? 1 : pixelsPerSecond > 30 ? 5 : pixelsPerSecond > 12 ? 10 : 20;
      for (let t = 0; t <= duration; t += step) { const mark = h("span", { text: fmt(t) }); mark.style.left = (t / duration * 100) + "%"; ruler.append(mark); }
      zoomLevel.textContent = Math.round(width / base * 100) + "%";
      zoomOut.disabled = width <= minWidth; zoomIn.disabled = width >= 16000;
      fit.disabled = width <= minWidth; zoomSel.disabled = false;
      nav.max = Math.max(0, width - viewer.clientWidth); nav.disabled = Number(nav.max) <= 0;
      viewer.scrollLeft = clamp(center / duration * width - viewer.clientWidth / 2, 0, Number(nav.max));
      nav.value = viewer.scrollLeft; update(); syncPlayer();
    }
    function zoom(factor) {
      if (!duration || !d.audio) return;
      const center = (viewer.scrollLeft + viewer.clientWidth / 2) / track.getBoundingClientRect().width * duration;
      d.zoom *= factor; drawWave(d.audio, center);
    }
    zoomIn.addEventListener("click", () => zoom(2));
    zoomOut.addEventListener("click", () => zoom(0.5));
    fit.addEventListener("click", () => { if (!duration || !d.audio) return; d.zoom = (viewer.clientWidth - 2) / Math.max(viewer.clientWidth - 2, duration * 24); drawWave(d.audio, duration / 2); });
    zoomSel.addEventListener("click", () => {
      if (!duration || !d.audio || d.end <= d.start) return;
      const base = Math.max(viewer.clientWidth - 2, duration * 24);
      d.zoom = (viewer.clientWidth * duration / ((d.end - d.start) * 1.3)) / base;
      drawWave(d.audio, (d.start + d.end) / 2);
    });
    const setup = audio => {
      if (ui.trim !== d || !viewer.isConnected) return;
      duration = audio.duration;
      if (!Number.isFinite(duration) || duration <= 0) throw new Error(T("This file could not be read as audio."));
      d.start = clamp(Number.isFinite(d.start) ? d.start : 0, 0, duration);
      d.end = clamp(Number.isFinite(d.end) ? d.end : Math.min(10, duration), d.start, duration);

      d.zoom = Number.isFinite(d.zoom) ? d.zoom : 1;
      drawWave(audio, (d.start + d.end) / 2);
    };
    if (d.audio) setup(d.audio);
    else (async () => {
      const ctx = new AudioContext();
      try { d.audio = await ctx.decodeAudioData(await d.file.arrayBuffer()); setup(d.audio); }
      catch (e) { if (viewer.isConnected) status.textContent = T("This file could not be read as audio."); }
      finally { ctx.close(); }
    })();
  },
  async fromBuffer(buf, name) {
    let wav;
    try { wav = await prepareVoice(buf); }
    catch (e) { toast(e.message || "That recording could not be read as audio.", true); ui.adding = null; this.renderAdder(); return; }
    if (ui.draft) URL.revokeObjectURL(ui.draft.url);
    ui.draft = { blob: wav.blob, seconds: wav.seconds, cut: wav.cut, url: URL.createObjectURL(wav.blob), name };
    ui.adding = "draft";
    this.renderAdder();
  },
  renderDraft(box) {
    const d = ui.draft;
    const player = h("audio", { src: d.url, preload: "metadata", hidden: true });
    const play = h("button", { class: "trim-play", type: "button", "aria-label": T("Play preview"), disabled: true }, icon("play"));
    const seek = h("input", { class: "trim-seek", type: "range", min: "0", max: "1", step: "0.01", value: "0", "aria-label": T("Playback position"), disabled: true });
    const clock = h("span", { class: "trim-clock", text: "0:00.00 / 0:00.00" });
    const volume = h("input", { class: "trim-volume", type: "range", min: "0", max: "1", step: "0.05", value: "1", "aria-label": T("Volume") });
    const transport = h("div", { class: "trim-transport", dir: "ltr" }, player, play,
      h("div", { class: "trim-transport-body" }, h("strong", { text: d.sourceTrim ? T("Trimmed preview") : T("Recording preview") }), seek),
      clock, h("label", { class: "trim-volume-wrap" }, h("span", { text: T("Volume") }), volume));
    const fmt = v => Math.floor(v / 60) + ":" + (v % 60).toFixed(2).padStart(5, "0");
    function sync() {
      if (!Number.isFinite(player.duration)) return;
      seek.max = player.duration; seek.value = player.currentTime;
      clock.textContent = fmt(player.currentTime) + " / " + fmt(player.duration);
    }
    function tick() { if (!player.paused && transport.isConnected) { sync(); requestAnimationFrame(tick); } }
    player.addEventListener("loadedmetadata", () => { play.disabled = seek.disabled = false; sync(); });
    player.addEventListener("timeupdate", sync);
    player.addEventListener("play", () => { play.replaceChildren(icon("pause")); play.setAttribute("aria-label", T("Pause audio")); requestAnimationFrame(tick); });
    player.addEventListener("pause", () => { play.replaceChildren(icon("play")); play.setAttribute("aria-label", T("Play preview")); sync(); });
    play.addEventListener("click", () => { if (player.paused) player.play().catch(() => {}); else player.pause(); });
    seek.addEventListener("input", () => { player.currentTime = Number(seek.value); sync(); });
    volume.addEventListener("input", () => { player.volume = Number(volume.value); });

    const name = h("input", { type: "text", maxlength: "40", value: d.name, "aria-label": T("Name of this voice") });
    const mine = h("input", { type: "checkbox" });
    const save = h("button", { class: "btn primary", type: "button", text: T("Save voice"), disabled: true });
    mine.addEventListener("change", () => { save.disabled = !mine.checked; });
    save.addEventListener("click", async () => {
      save.disabled = true;
      const out = await attempt(() => api.send("/api/voices?name=" + encodeURIComponent(name.value.trim() || "My voice"), d.blob));
      if (!out) { save.disabled = false; return; }
      player.pause(); URL.revokeObjectURL(d.url);
      if (ui.trim) URL.revokeObjectURL(ui.trim.url); ui.trim = null;
      ui.draft = null; ui.adding = null;
      ui.voice = out.voice.id; store.set("voice", ui.voice); store.set("picked", "1");
      toast("Voice saved. It is selected in the Studio.");
      await refresh();
      this.renderAdder();
    });
    const short = d.seconds < S.limits.voice_min;
    box.replaceChildren(
      h("p", {}, h("b", { text: T("Listen before saving. ") }), d.seconds.toFixed(1) + " seconds" + (d.cut ? T(", trimmed to 15 seconds from a longer recording.") : ".")),
      short ? h("p", { class: "note", text: T("This is very short. Record at least ") + S.limits.voice_min + " seconds of speech." }) : "",
      h("div", { class: "draft" },
        transport,
        h("label", { class: "field" }, h("span", { text: T("Name") }), name),
        h("label", { class: "check" }, mine, h("span", { text: T("This is my own voice, or I have this person's permission to copy it.") })),
        h("div", { class: "adder-ways" }, save,
          d.sourceTrim ? h("button", { class: "btn quiet", type: "button", text: T("Back to trim"), onclick: () => { player.pause(); URL.revokeObjectURL(d.url); ui.draft = null; ui.adding = "trim"; this.renderAdder(); } }) : "",
        h("button", { class: "btn quiet", type: "button", text: T("Discard"), onclick: () => { player.pause(); URL.revokeObjectURL(d.url); if (ui.trim) URL.revokeObjectURL(ui.trim.url); ui.trim = null; ui.draft = null; ui.adding = null; this.renderAdder(); } }))));
  },
};

/* Any audio the browser can read becomes what the engines want: one channel,
   48 kHz, 16-bit, silence trimmed from both ends, at most 15 seconds. */
async function prepareVoice(buf, range = null) {
  const RATE = 48000, MAX = 15;
  const probe = new AudioContext();
  let audio;
  try { audio = await probe.decodeAudioData(buf); }
  catch { throw new Error("That file could not be read as audio. Try a WAV, MP3 or M4A file."); }
  finally { probe.close(); }
  const begin = range ? range.start : 0;
  const duration = range ? Math.min(range.end, audio.duration) - begin : audio.duration;
  if (range && (!Number.isFinite(begin) || begin < 0 || duration < 2.999 || duration > 10.001 || range.end > audio.duration + 0.05)) throw new Error(T("Choose a 3 to 10 second segment within the recording."));
  const off = new OfflineAudioContext(1, Math.max(1, Math.ceil(duration * RATE)), RATE);
  const src = off.createBufferSource();
  src.buffer = audio;
  src.connect(off.destination);
  src.start(0, begin, duration);
  const mono = (await off.startRendering()).getChannelData(0);
  let a = 0, b = mono.length - 1;
  if (!range) {
    while (a < b && Math.abs(mono[a]) < 0.012) a++;
    while (b > a && Math.abs(mono[b]) < 0.012) b--;
    a = Math.max(0, a - Math.round(RATE * 0.12));
    b = Math.min(mono.length - 1, b + Math.round(RATE * 0.2));
  }
  let cut = false;
  if (b - a > MAX * RATE) { b = a + MAX * RATE; cut = true; }
  const part = mono.subarray(a, b + 1);
  let peak = 0;
  for (const v of part) if (Math.abs(v) > peak) peak = Math.abs(v);
  if (peak < 0.01) throw new Error("That recording is silent. Check the microphone and try again.");
  const gain = 0.9 / peak, fade = Math.round(RATE * 0.02);
  const out = new DataView(new ArrayBuffer(44 + part.length * 2));
  const put = (at, s) => { for (let i = 0; i < s.length; i++) out.setUint8(at + i, s.charCodeAt(i)); };
  put(0, "RIFF"); out.setUint32(4, 36 + part.length * 2, true); put(8, "WAVEfmt ");
  out.setUint32(16, 16, true); out.setUint16(20, 1, true); out.setUint16(22, 1, true);
  out.setUint32(24, RATE, true); out.setUint32(28, RATE * 2, true); out.setUint16(32, 2, true); out.setUint16(34, 16, true);
  put(36, "data"); out.setUint32(40, part.length * 2, true);
  for (let i = 0; i < part.length; i++) {
    const edge = Math.min(1, i / fade, (part.length - 1 - i) / fade);
    out.setInt16(44 + i * 2, Math.max(-32767, Math.min(32767, Math.round(part[i] * gain * edge * 32767))), true);
  }
  return { blob: new Blob([out.buffer], { type: "audio/wav" }), seconds: part.length / RATE, cut };
}

/* ---------------------------------------------------------------- models */

const modelsView = {
  mount() {
    main.replaceChildren(
      h("header", { class: "view-head" },
        h("h1", { class: "view-title", text: T("Models") }),
        h("p", { class: "view-sub", text: T("A model is the part that speaks. The app looks at this PC, says which model suits it, then downloads, sets up and tests it for you.") })),
      h("div", { id: "models-body" }));
    this.update();
  },

  update() { keepFocus(() => this.build()); },

  build() {
    const box = document.getElementById("models-body");
    if (!box || !S) return;
    if (!S.hw || !S.plan) { box.replaceChildren(h("p", { class: "loading", text: T("Looking at this PC") })); return; }
    const hw = S.hw, g = hw.gpus[0], macGPU = !!hw.mac_mps_candidate;
    const busy = S.jobs.some((j) => j.status === "waiting" || j.status === "running");
    this.shape = S.jobs.filter((j) => j.status === "waiting" || j.status === "running").map((j) => j.id + j.status).join("|");
    box.replaceChildren(
      h("dl", { class: "pc" },
        h("div", {}, h("dt", { text: T("Processor") }), h("dd", {}, hw.cpu.name.replace(/\s+\d+-Core Processor$/, ""), h("small", { text: hw.cpu.threads + " threads" }))),
        h("div", {}, h("dt", { text: T("Memory") }), h("dd", {}, Math.round(hw.ram_gb) + " GB RAM", h("small", { text: gb(hw.disk_free_gb) + " free on this drive" }))),
        h("div", {}, h("dt", { text: T("Graphics card") }), h("dd", {}, g ? g.name.replace(/^NVIDIA GeForce |^AMD |\(R\)|\(TM\)/g, "") : macGPU ? "Apple GPU (MPS)" : "None found",
          h("small", { text: macGPU ? "Shared memory; tested during setup" : g ? gb(g.vram_gb) + " of graphics memory" : "Voices are made on the processor" })))),
      h("p", { class: "verdict", text: S.plan.headline }),
      ...S.plan.notes.map((n) => h("p", { class: "note", text: n })),
      h("div", { class: "stage-head", style: "margin-top:14px" },
        h("span", { text: T("Make voices on") }),
        h("div", { class: "seg", role: "group", "aria-label": T("Where voices are made") },
          ...[["auto", "Best for this PC"], ["cpu", "Processor only"]].map(([id, label]) =>
            h("button", { type: "button", "data-focus": "device:" + id, "aria-pressed": String(S.settings.device === id), disabled: busy, text: label, onclick: () => this.setDevice(id) }))),
        h("button", { class: "btn small quiet", type: "button", text: T("Check this PC again"), onclick: async () => { if (await attempt(() => api.post("/api/hardware/refresh"))) { await refresh(); toast("Checked."); } } })),
      S.spare && S.spare.count ? h("p", { class: "note", style: "margin-top:8px" },
        "The engine for the other choice is kept on this PC (about " + gb(S.spare.gb) + "), so switching back needs no download. ",
        h("button", { class: "btn small quiet", type: "button", disabled: busy, text: T("Free the space"), onclick: async (e) => {
          e.target.disabled = true;  // thousands of small files: deleting them takes up to a minute
          e.target.textContent = "Freeing the space";
          if (await attempt(() => api.post("/api/runtimes/clean"))) toast("Done. Switching back will download it again.");
          refresh();
        } })) : "",
      ...S.models.map((m) => this.row(m)));
  },

  row(m) {
    const fit = m.fit || { level: "no", why: "", need_gb: 0, have_gb: 0 };
    const job = S.jobs.find((j) => j.kind === "install" && j.about.model === m.id && (j.status === "waiting" || j.status === "running"));
    const failed = S.jobs.find((j) => j.kind === "install" && j.about.model === m.id && j.status === "failed");
    const side = h("div", { class: "model-side" });
    if (job) {
      side.append(
        h("p", { class: "status", text: job.status === "waiting" ? "Waiting its turn" : "Installing" }),
        h("div", { class: "bar" + (job.progress ? "" : " unknown"), "data-job-bar": job.id }, h("i", { style: "width:" + Math.round((job.progress || 0) * 100) + "%" })),
        h("p", { class: "note", "data-job-detail": job.id, text: job.detail || "Getting ready" }),
        h("button", { class: "btn small", type: "button", text: T("Cancel"), onclick: () => attempt(() => api.post("/api/jobs/cancel", { id: job.id })) }));
    } else if (m.installed) {
      side.append(
        h("p", { class: "status on", text: T("Installed") }),
        h("p", { class: "note", text: T("Runs on ") + m.runs_on + "." }),
        m.can_gpu ? h("div", { class: "gpu-switch-box" },
          h("div", { class: "gpu-badge" }, T("⚡ Running on CPU — GPU Available!")),
          h("button", {
            class: "btn small btn-switch-gpu",
            type: "button",
            text: T("⚡ Switch to ") + (S.plan && S.plan.gpu ? S.plan.gpu.name.replace(/^NVIDIA GeForce /i, "") : "GPU"),
            onclick: async (e) => {
              const btn = e.target;
              const orig = btn.textContent;
              btn.disabled = true;
              btn.textContent = "Switching to GPU...";
              if (await attempt(() => api.post("/api/models/install", { id: m.id }))) {
                toast("Switching " + m.name + " to " + (S.plan && S.plan.gpu ? S.plan.gpu.name : "GPU") + "...");
                refresh();
              } else {
                btn.disabled = false;
                btn.textContent = orig;
              }
            }
          })
        ) : "",
        m.per10 ? h("p", { class: "note", text: T("On this PC, 10 seconds of voice takes about ") + seconds(m.per10) + "." }) : "",
        h("button", { class: "btn small", type: "button", text: T("Test again"), onclick: async () => {
          if (await attempt(() => api.post("/api/models/install", { id: m.id }))) refresh();
        } }),
        h("button", { class: "btn small danger", type: "button", text: T("Remove"), onclick: async () => {
          if (confirm("Remove " + m.name + "? Its " + gb(m.size_gb) + " download is deleted. Your voices and clips stay.") && await attempt(() => api.post("/api/models/remove", { id: m.id }))) { toast(m.name + " removed."); refresh(); }
        } }));
    } else {
      side.append(
        h("button", { class: "btn" + (fit.level === "no" || m.optional ? "" : " primary"), type: "button", text: T("Install"), onclick: async () => {
          if (fit.level === "no" && !confirm(m.name + " needs more memory than this PC has, so it will probably fail or be very slow. Install it anyway?")) return;
          if (await attempt(() => api.post("/api/models/install", { id: m.id }))) refresh();
        } }),
        h("p", { class: "note", text: gb(m.size_gb) + " download" + (!m.engine_gb ? "." : m.optional
          ? ", plus " + gb(m.engine_gb) + " for its own Python and PyTorch."
          : ", plus " + gb(m.engine_gb) + " for the engine.") }),
        failed ? h("p", { class: "note", style: "color:var(--signal)", text: failed.error }) : "");
    }
    const share = fit.have_gb ? Math.min(100, Math.round(fit.need_gb / fit.have_gb * 100)) : 100;
    return h("article", { class: "model" },
      h("div", {},
        h("h3", {}, m.name, fit.recommended ? h("span", { class: "badge", text: T("Best for this PC") }) : "", m.optional ? h("span", { class: "badge plain", text: T("Optional") }) : "",
          fit.level === "no" ? h("span", { class: "badge plain", text: T("Too heavy for this PC") }) : ""),
        h("p", { class: "by" }, "by " + m.by + ", " + m.license + " licence. ", h("a", { class: "link", href: m.home, target: "_blank", rel: "noopener", text: T("About this model") })),
        h("p", { class: "summary", text: m.summary + " " + m.detail }),
        h("div", { class: "fit " + fit.level },
          h("div", { class: "track", role: "img", "aria-label": fit.why }, h("i", { style: "width:" + share + "%" })),
          h("p", { text: (fit.aside ? fit.aside + " " : "") + fit.why + (m.installed ? "" : " " + fit.speed_guess) }))),
      side,
      m.problem ? h("p", { class: "model-notes", style: "color:var(--signal)", text: m.problem + " Press Test again to retry." }) : "",
      m.notes.length ? h("p", { class: "model-notes", text: m.notes.join(" ") }) : "");
  },

  /* While an install runs, only its bar and its line of text change. Redrawing
     the whole list twice a second would pull a button out from under the
     pointer, so the list is rebuilt only when a job starts or ends. */
  patch(jobs) {
    const live = jobs.filter((j) => j.status === "waiting" || j.status === "running");
    const shape = live.map((j) => j.id + j.status).join("|");
    if (shape !== this.shape) { this.shape = shape; this.update(); return; }
    for (const j of live) {
      const bar = document.querySelector('[data-job-bar="' + j.id + '"]');
      const detail = document.querySelector('[data-job-detail="' + j.id + '"]');
      if (bar) { bar.classList.toggle("unknown", !j.progress); bar.firstChild.style.width = Math.round((j.progress || 0) * 100) + "%"; }
      if (detail) detail.textContent = j.detail || "Getting ready";
    }
  },

  async setDevice(id) {
    if (S.settings.device === id) return;
    if (installed().length && !confirm("Models that are installed will be set up again for this choice and tested. The first time, that needs a download. Continue?")) return;
    if (await attempt(() => api.post("/api/settings", { device: id }))) refresh();
  },
};

/* ---------------------------------------------------------------- settings */

/* Which of the two designs is in use. Nothing is rebuilt when it changes, so
   anything typed on the page stays and the button keeps the focus. */
function designSwitch() {
  const buttons = [["classic", T("Classic")], ["cue", "Cue light"]].map(([id, label]) => h("button", {
    type: "button", "data-design-choice": id, "aria-pressed": String(document.documentElement.dataset.design === id), text: label,
    onclick: () => {
      store.set("design", applyDesign(id));
      for (const b of buttons) b.setAttribute("aria-pressed", String(b.dataset.designChoice === id));
    },
  }));
  return h("section", { class: "panel-lang", id: "design-switch" },
    h("div", { class: "field" }, h("span", { text: T("Design") }),
      h("div", { class: "seg", role: "group", "aria-label": T("Design"), style: "align-self:flex-start" }, ...buttons)),
    h("p", { class: "note", text: T("Changes how the app looks. Your scripts, voices, clips and settings stay the same.") }));
}

const settingsView = {
  models: null,
  mount() {
    main.replaceChildren(
      h("header", { class: "view-head" }, h("h1", { class: "view-title", text: T("Settings") })),
      h("section", { class: "panel-lang" },
        h("label", { class: "field" }, h("span", { text: T("Panel language") }),
          h("select", { "data-focus": "panel-language", "aria-label": T("Panel language"), onchange: e => setPanelLanguage(e.target.value) },
            Object.entries(PANEL_NAMES).map(([code,name]) => h("option", { value: code, selected: code === panelLang, text: name + (code === "en" ? "" : " · partial") })))),
        h("p", { class: "note", text: panelLang === "en" ? "Panel language is separate from the speech language." : T("Partial translation. Some text stays in English. Speech language is separate.") })),
      designSwitch(),

      h("div", { class: "settings" },
        h("h2", { class: "section-title", text: T("Script polishing") }),
        h("p", { class: "view-sub", style: "margin-bottom:16px", text: T("Optional. With your own Google Gemini key the app can tidy a script before it is spoken: punctuation, numbers written as words, and Hinglish turned into Hindi script, which the models read more clearly.") }),
        h("div", { id: "gemini" }),
        h("hr", { class: "rule" }),
        h("h2", { class: "section-title", text: T("Your files") }),
        h("p", { class: "view-sub", style: "margin-bottom:14px", text: T("Voices, clips, models and settings live in the app's data folder on this PC.") }),
        h("div", { class: "adder-ways" },
          h("button", { class: "btn", type: "button", text: T("Open the clips folder"), onclick: () => attempt(() => api.post("/api/open", { what: "outputs" })) }),
          h("button", { class: "btn", type: "button", text: T("Open the data folder"), onclick: () => attempt(() => api.post("/api/open", { what: "data" })) })),
        h("hr", { class: "rule" }),
        h("div", { class: "about", id: "about" })));
    this.update();
    if (S && S.settings.has_key && !this.models) this.loadModels();
  },

  update() { keepFocus(() => this.build()); },

  build() {
    const box = document.getElementById("gemini");
    if (!box || !S) return;
    const s = S.settings;
    if (!s.has_key) {
      const key = h("input", { type: "password", autocomplete: "off", placeholder: T("Paste your Gemini API key"), "aria-label": T("Gemini API key") });
      box.replaceChildren(
        h("div", { class: "inline" }, key,
          h("button", { class: "btn primary", type: "button", text: T("Save key"), onclick: async () => {
            const value = key.value.trim();
            if (!value) { toast("Paste the key first.", true); return; }
            const list = await attempt(() => api.post("/api/gemini/models", { key: value })); // also proves the key works
            if (!list) return;
            const pick = (list.models.find((m) => m.free) || list.models[0] || {}).id || "";
            if (await attempt(() => api.post("/api/settings", { gemini_key: value, gemini_model: pick }))) { this.models = list.models; toast("Key saved."); refresh(); }
          } })),
        h("p", { class: "note", style: "margin-top:10px" }, T("You need your own Gemini key. Google sets the limits and prices, and some use may be charged. "),
          h("a", { class: "link", href: "https://aistudio.google.com/apikey", target: "_blank", rel: "noopener", text: T("Get one from Google AI Studio") }),
          T(". It is kept on this PC and sent only to Google, and only when you press Polish script.")));
    } else {
      const pick = h("select", { "data-focus": "gemini-model", "aria-label": T("Gemini model"), onchange: async (e) => { if (await attempt(() => api.post("/api/settings", { gemini_model: e.target.value }))) refresh(); } });
      const list = this.models || (s.gemini_model ? [{ id: s.gemini_model, name: s.gemini_model, free: true }] : []);
      const free = list.filter((m) => m.free), paid = list.filter((m) => !m.free);
      if (free.length) pick.append(h("optgroup", { label: "May have a free allowance" }, ...free.map((m) => h("option", { value: m.id, text: m.name }))));
      if (paid.length) pick.append(h("optgroup", { label: "Other models" }, ...paid.map((m) => h("option", { value: m.id, text: m.name }))));
      pick.value = s.gemini_model;
      box.replaceChildren(
        h("p", { style: "margin-bottom:14px" }, h("b", { text: T("Key saved") }), " (ends in " + s.key_hint.replace("…", "") + "). ",
          h("button", { class: "btn small quiet danger", type: "button", text: T("Remove key"), onclick: async () => { if (await attempt(() => api.post("/api/settings", { gemini_key: "" }))) { this.models = null; refresh(); } } })),
        h("label", { class: "field" }, h("span", { text: T("Model") }), pick),
        h("p", { class: "note" }, T("Google decides the limits and prices of each model, and some use may be charged. If one says its limit is used up, pick another. "),
          h("button", { class: "btn small quiet", type: "button", text: T("Refresh the list"), onclick: () => this.loadModels(true) })));
    }
    const a = S.app;
    document.getElementById("about").replaceChildren(
      h("div", { class: "info-card" },
        h("h3", { class: "info-card-title", text: T("📖 Software Usage & Instructions") }),
        h("ul", { class: "guide-list" },
          h("li", {}, h("b", { text: T("High-Quality Voice Cloning: ") }), T("Record 3 to 10 seconds of clear speech in a quiet room without music or reverb. Longer references may slow inference and reduce quality. This app trims longer recordings to 15 seconds.")),
          h("li", {}, h("b", { text: T("Writing & Polishing Scripts: ") }), T("Use standard punctuation (commas, full stops, question marks). For Hindi and Hinglish scripts, use Gemini Script Polishing to convert to Devanagari, which the models usually read more clearly.")),
          h("li", {}, h("b", { text: T("Model Recommendations: ") }), T("This experimental Mac port supports OmniVoice, including Bengali and many other languages."))
        )
      ),

      h("div", { class: "info-card warn-card" },
        h("h3", { class: "info-card-title", text: T("⚖️ Copyright, Privacy & Fair Use Disclaimer") }),
        h("div", { class: "disclaimer-body" },
          h("p", { text: T("Mac port branding: ") + BRAND.name + T(". License and third-party notices are in LICENSE and THIRD_PARTY.md.") }),
          h("p", {}, h("b", { text: T("🔒 Local Voice Processing: ") }), T("Local synthesis and reference voice processing run on this computer. If you choose ElevenLabs, your API key, text and selected voice ID are sent to ElevenLabs for the requested operation. If you choose Gemini Script Polishing, your text is sent to Google.")),
          h("p", {}, h("b", { text: T("⚠️ Ethical Use Policy: ") }), T("This tool is intended strictly for authorized creative content, dubbing, education, and personal voice cloning. You must only clone your own voice or voices you have express authorization to reproduce. Unauthorized voice impersonation, fraud, political distortion, or harassment is strictly forbidden under law.")),
          h("p", { class: "note", style: "margin-top:12px", text: T("Neural engines & models attribution: audio.cpp engine (ShugoAI, Apache 2.0), Chatterbox model (Resemble AI, MIT), VoxCPM2 model (OpenBMB, Apache 2.0), and OmniVoice (k2-fsa, CC-BY-NC non-commercial).") })
        )
      )
    );
  },

  async loadModels(say) {
    const list = await attempt(() => api.post("/api/gemini/models", {}));
    if (list) { this.models = list.models; this.update(); if (say) toast("List refreshed."); }
  },
};

/* ---------------------------------------------------------------- routing and refresh */

function makeFooter() {
  return h("footer", { class: "app-footer" }, h("div", { class: "footer-content" }, h("span", { text: BRAND.name + " · " + BRAND.product })));
}

function historyDayGroup(created, now = new Date()) {
  const match = /^(\d{4})-(\d{2})-(\d{2})(?:\b|T)/.exec(String(created || ""));
  if (!match) return "other";
  const [, y, m, d] = match;
  const date = new Date(Number(y), Number(m) - 1, Number(d));
  if (date.getFullYear() !== Number(y) || date.getMonth() !== Number(m) - 1 || date.getDate() !== Number(d)) return "other";
  const key = (value) => [value.getFullYear(), String(value.getMonth() + 1).padStart(2, "0"), String(value.getDate()).padStart(2, "0")].join("-");
  const day = `${y}-${m}-${d}`;
  const today = key(now);
  const yesterday = key(new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1));
  return day === today ? "today" : day === yesterday ? "yesterday" : day < yesterday ? "older" : "other";
}
const historyGroups = [["today", "Today"], ["yesterday", "Yesterday"], ["older", "Older"], ["other", "Other dates"]];
const historyView = {
  limit: 50,
  filter: "all",
  mount() {
    this.limit = 50;
    this.filter = "all";
    const filters = [["all", "All"], ...historyGroups].map(([id, label]) =>
      h("button", { class: "history-filter", type: "button", "data-filter": id, "aria-pressed": id === "all" ? "true" : "false", text: T(label), onclick: () => { this.filter = id; this.limit = 50; this.update(); } }));
    main.replaceChildren(
      h("header", { class: "view-head" }, h("h1", { class: "view-title", text: T("History") }), h("p", { class: "view-sub", text: T("Your generated clips, ready to play, rename or download.") })),
      h("div", { class: "stage-head" }, h("h2", { class: "section-title", text: T("Your clips") }), h("span", { class: "spacer" }), h("button", { class: "btn small", type: "button", text: T("Open the clips folder"), onclick: () => attempt(() => api.post("/api/open", { what: "outputs" })) })),
      h("div", { class: "history-filters", role: "group", "aria-label": T("Filter clips by date") }, filters),
      h("div", { id: "history-clips" }),
      h("button", { id: "history-more", class: "btn", type: "button", text: T("Show more"), onclick: () => { this.limit += 50; this.update(); } })
    );
    this.update();
  },
  update() {
    const box = document.getElementById("history-clips");
    const more = document.getElementById("history-more");
    if (!box || !S) return;
    document.querySelectorAll(".history-filter").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.filter === this.filter)));
    const now = new Date();
    const grouped = historyGroups.map(([id, label]) => ({ id, label, clips: S.clips.filter((clip) => historyDayGroup(clip.created, now) === id) }));
    const shownGroups = grouped.filter((group) => this.filter === "all" || group.id === this.filter);
    const count = shownGroups.reduce((sum, group) => sum + group.clips.length, 0);
    const have = new Map([...box.querySelectorAll(".clip")].map((el) => [el.dataset.id, el]));
    let remaining = this.limit;
    const sections = [];
    for (const group of shownGroups) {
      const clips = group.clips.slice(0, remaining);
      remaining -= clips.length;
      if (clips.length) sections.push(h("section", { class: "history-group" }, h("h3", { class: "history-group-title", text: T(group.label) }), ...clips.map((clip) => have.get(clip.id) || studio.clipRow(clip))));
    }
    if (!count) sections.push(h("p", { class: "empty", text: T(S.clips.length ? "No clips in this date range." : "Clips you make will appear here.") }));
    box.replaceChildren(...sections);
    more.hidden = count <= this.limit;
    syncPlayButtons();
  },
};

const elevenView = {
  mount() {
    let saved = false;
    const key = h("input", { type: "password", autocomplete: "off", placeholder: T("ElevenLabs API key"), "aria-label": T("ElevenLabs API key") });
    const voice = h("select", { "aria-label": T("Voice"), disabled: true }, h("option", { value: "", text: T("Load voices first") }));
    const model = h("select", { "aria-label": T("ElevenLabs model") },
      ...ELEVEN_MODELS.map(([id, name]) => h("option", { value: id, text: name })));
    const script = h("textarea", { placeholder: T("Write the text to speak"), "aria-label": T("Text to speak"), maxlength: "5000", rows: "7" });
    const status = h("p", { class: "note", role: "status" });
    const keyStatus = h("p", { class: "note", role: "status", text: T("Checking Keychain...") });
    const resetVoice = () => { voice.replaceChildren(h("option", { value: "", text: T("Load voices first") })); voice.disabled = true; };
    const showKeyStatus = () => { keyStatus.textContent = saved ? T("Saved in macOS Keychain. Leave the field blank to use it, or enter another key temporarily.") : T("No key saved. Enter a key for this page or save it in macOS Keychain."); };
    // Asked again after a failure too: the key may have been changed elsewhere, or an answer may have been lost on the way.
    const checkKey = async () => {
      try { saved = !!(await api.get("/api/elevenlabs/key-status")).saved; showKeyStatus(); }
      catch { keyStatus.textContent = T("Keychain status unavailable. A temporary key can still be used."); }
    };
    const credentials = () => ({ key: key.value.trim(), use_saved: !key.value.trim() && saved });
    const setBusy = busy => { [key, save, remove, load, generate].forEach(el => { el.disabled = busy; }); if (!busy) remove.disabled = !saved; };
    const save = h("button", { class: "btn", type: "button", text: T("Save key in Keychain"), onclick: async () => {
      if (!key.value.trim()) { toast(T("Enter an ElevenLabs API key first."), true); return; }
      if (!window.confirm(T("Save this key in macOS Keychain until you remove it? The app can use it for ElevenLabs when you choose Load voices or Create speech."))) return;
      setBusy(true);
      const result = await attempt(() => api.post("/api/elevenlabs/key/save", { key: key.value.trim() }));
      cloud.forget(); // also after a failure: the saved key, and so the account, may have changed
      if (result) { saved = true; key.value = ""; resetVoice(); showKeyStatus(); status.textContent = T("Key saved. Load voices to use it."); }
      else await checkKey();
      setBusy(false);
    } });
    const remove = h("button", { class: "btn", type: "button", disabled: true, text: T("Remove saved key"), onclick: async () => {
      if (!saved || !window.confirm(T("Remove the ElevenLabs key from macOS Keychain?"))) return;
      setBusy(true);
      const result = await attempt(() => api.post("/api/elevenlabs/key/remove", {}));
      cloud.forget();
      if (result) { saved = false; resetVoice(); showKeyStatus(); status.textContent = T("Saved key removed."); }
      else await checkKey();
      setBusy(false);
    } });
    const load = h("button", { class: "btn", type: "button", text: T("Load voices"), onclick: async () => {
      const auth = credentials();
      if (!auth.key && !auth.use_saved) { toast(T("Enter an ElevenLabs API key first."), true); return; }
      setBusy(true); status.textContent = T("Loading voices from ElevenLabs...");
      const result = await attempt(() => api.post("/api/elevenlabs/voices", auth));
      voice.replaceChildren(h("option", { value: "", text: T("Choose a voice") }));
      if (result) result.voices.forEach(v => voice.append(h("option", { value: v.id, text: v.name })));
      voice.disabled = !result || !result.voices.length;
      status.textContent = result ? (result.voices.length ? T("Choose one of your ElevenLabs voices.") : T("No voices found in this account.")) : T("Could not load voices.");
      if (!result && auth.use_saved) await checkKey();
      setBusy(false);
    } });
    key.addEventListener("input", resetVoice);
    const generate = h("button", { class: "btn primary", type: "button", text: T("Create speech with ElevenLabs"), onclick: async () => {
      const auth = credentials();
      if ((!auth.key && !auth.use_saved) || !voice.value || !script.value.trim()) { toast(T("Enter a key, load and choose a voice, and write text."), true); return; }
      setBusy(true); status.textContent = T("Sending text to ElevenLabs...");
      const result = await attempt(() => api.post("/api/elevenlabs/generate", { ...auth, voice_id: voice.value, voice_name: voice.selectedOptions[0].textContent, model: model.value, text: script.value }));
      if (result) { key.value = ""; status.textContent = T("Saved to History."); await refresh(); if (script.isConnected) location.hash = "#history"; }
      else { status.textContent = T("Could not create speech. Check the message and try again."); if (auth.use_saved) await checkKey(); }
      setBusy(false);
    } });
    main.replaceChildren(
      h("header", { class: "view-head" }, h("h1", { class: "view-title", text: "ElevenLabs" }), h("p", { class: "view-sub", text: T("Use voices already in your ElevenLabs account.") })),
      h("section", { class: "info-card" },
        h("p", { class: "note", text: T("Cloud service: loading voices sends your key to ElevenLabs. Creating speech sends your text and selected voice ID. Usage may consume credits or incur charges. No request is made until you choose a button.") }),
        h("p", { class: "note", text: T("A saved key stays in macOS Keychain until removed. Unsaved keys are cleared when leaving or reloading. Local voice recordings are not uploaded by this page.") }),
        h("label", { class: "field" }, h("span", { text: T("API key") }), key),
        h("div", { class: "adder-ways" }, save, remove), keyStatus, load,
        h("label", { class: "field" }, h("span", { text: T("Voice") }), voice),
        h("label", { class: "field" }, h("span", { text: T("Model") }), model),
        h("p", { class: "note", text: T("Check model language support and your plan in ElevenLabs.") }),
        h("label", { class: "field" }, h("span", { text: T("Text (up to 5,000 characters)") }), script), generate, status));
    save.disabled = true; load.disabled = true; generate.disabled = true;
    checkKey().finally(() => { save.disabled = false; load.disabled = false; generate.disabled = false; remove.disabled = !saved; });
  },
  update() {}
};

const VIEWS = { studio, voices: voicesView, history: historyView, models: modelsView, settings: settingsView, elevenlabs: elevenView };


function applyPanelChrome() {
  const names = { studio:"Studio", voices:"Voices", history:"History", models:"Models", settings:"Settings" };
  document.querySelectorAll(".nav a[data-view]").forEach(a => { const span = a.querySelector("span"); if (span && names[a.dataset.view]) span.textContent = T(names[a.dataset.view]); });
  const button = document.getElementById("theme");
  const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
  if (button) button.textContent = T(dark ? "Light look" : "Dark look");
}
function setPanelLanguage(code) {
  if (!(code in PANEL_NAMES)) return;
  const input = document.querySelector("#gemini input[type=password]");
  const unsaved = input ? input.value : null;
  panelLang = code; store.set("panelLang", code); panelDirection(); applyPanelChrome();
  keepFocus(() => show(ui.view));
  const next = document.querySelector("#gemini input[type=password]");
  if (next && unsaved !== null) next.value = unsaved;
}
function show(view) {
  if (ui.rec) { ui.rec.cancelled = true; ui.rec.recorder.stop(); }
  ui.view = VIEWS[view] ? view : "studio";
  document.querySelectorAll(".nav a").forEach((a) => a.dataset.view === ui.view ? a.setAttribute("aria-current", "page") : a.removeAttribute("aria-current"));
  document.title = ui.view.charAt(0).toUpperCase() + ui.view.slice(1) + " - " + BRAND.name + " " + BRAND.product;
  VIEWS[ui.view].mount();
  main.append(makeFooter());
  window.scrollTo(0, 0);
}
window.addEventListener("hashchange", () => show(location.hash.slice(1)));

function paintRail() {
  const chip = document.getElementById("pc-chip");
  if (!S || !S.hw) return;
  const g = S.hw.gpus[0], mac = S.hw.mac_mps_candidate;
  const installedMac = mac && S.models.find(m => m.installed);
  const label = mac ? (installedMac ? (installedMac.device === "mps" ? "Apple GPU (MPS)" : "CPU mode") : "Apple GPU · setup pending") : g ? g.name : "CPU mode";
  chip.hidden = false;
  chip.replaceChildren(h("b", { text: label }), (g ? gb(g.vram_gb) + " graphics, " : "") + Math.round(S.hw.ram_gb) + " GB RAM");
}

async function refresh() {
  const next = await attempt(() => api.get("/api/state"));
  if (!next) return;
  S = next;
  paintRail();
  VIEWS[ui.view].update();
}

function noticeJobs(jobs) {
  let finished = false;
  for (const j of jobs) {
    const before = ui.lastJobs[j.id];
    // A quick job can start and end between two looks, so "never seen" counts as a change too.
    if (before !== j.status && ["done", "failed", "cancelled"].includes(j.status)) {
      finished = true;
      if (j.status === "failed") toast(j.error || "That did not work.", true);
      else if (j.status === "done" && j.kind === "install") toast(j.title.replace("Installing", "Installed") + ". It is ready in the Studio.");
      else if (j.status === "done" && j.kind === "speak") {
        toast("Your clip is ready.");
        const id = j.result && j.result.clip && j.result.clip.id;
        if (id) setTimeout(() => { const c = document.querySelector('.clip[data-id="' + id + '"] canvas'); if (c && ui.view === "studio") startPlay("/media/clip/" + id + ".wav", c); }, 250);
      }
    }
    ui.lastJobs[j.id] = j.status;
  }
  return finished;
}

async function tick() {
  let wait = 2500;
  try {
    const data = await api.get("/api/jobs");
    const finished = noticeJobs(data.jobs);
    if (S) S.jobs = data.jobs;
    if (finished || !S || !S.hw) await refresh();
    else if (ui.view === "studio") { studio.updateProgress(); studio.updateGo(); studio.updateInstall(); }
    else if (ui.view === "models") modelsView.patch(data.jobs);
    if (data.jobs.some((j) => j.status === "running" || j.status === "waiting") || !S || !S.hw) wait = 600;
  } catch { wait = 4000; }
  setTimeout(tick, wait);
}

/* ---------------------------------------------------------------- start */

(function theme() {
  const button = document.getElementById("theme");
  const apply = (t) => {
    if (t) document.documentElement.dataset.theme = t; else delete document.documentElement.dataset.theme;
    const dark = t ? t === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
    button.textContent = T(dark ? "Light look" : "Dark look");
    document.querySelectorAll("canvas.wave").forEach((c) => c._peaks && drawWave(c, c._peaks, 0));
  };
  apply(store.get("theme") || "");
  button.addEventListener("click", () => {
    const dark = document.documentElement.dataset.theme ? document.documentElement.dataset.theme === "dark" : !matchMedia("(prefers-color-scheme: light)").matches;
    const next = dark ? "light" : "dark";
    store.set("theme", next);
    apply(next);
  });
})();

(async function start() {
  const langs = await attempt(() => api.get("/api/languages"));
  if (langs) {
    langs.names = new Map();
    langs.speak = {};
    for (const [id, list] of Object.entries(langs.models)) {
      langs.speak[id] = new Set(list.map(([code]) => code));
      for (const [code, name] of list) langs.names.set(code, name);
    }
    LANGS = langs;
  }
  await refresh();
  applyPanelChrome();
  for (const j of (S ? S.jobs : [])) ui.lastJobs[j.id] = j.status;
  show(location.hash.slice(1) || "studio");
  tick();
})();
