# 10 Instagram Reel Scripts — UP FSDA Pharmacy Compliance Demo (`open-pharmacy`)

**Brand:** QuantumTech Digital  
**Target Audience:** Retail medical store owners, hospital-attached pharmacy owners & chemists (Lucknow / Uttar Pradesh & pan-India)  
**Target Duration:** **45–60 seconds** per reel (~115–145 spoken words at natural Hinglish/Hindi pace)  
**Demo Reference Folder:** `/Users/dharmendrayadav/Documents/freelance/open-pharmacy/`
- `index.html` — **Classic UI** (Clean emerald clinical compliance portal)
- `bento-ui.html` — **Modern Bento UI** (Glassmorphic pill nav, Bento hero, Dark Emerald Compliance Spotlight, Grid/Table toggle, Slide-over drawer)
- `admin.html` — **Staff Admin Portal** (Overview KPIs, Profile, Pharmacist, Inventory CRUD, Bulk CSV Import/Export, Website Settings toggle, ERP Integration)

> **Reference from existing reels in this repo:**  
> Builds on `MS1` (9 Lucknow pharmacies suspended + UP FSDA rule), `MS2` (Sharma Ji 4-point checklist), `MS3` (Gupta Ji "dukaan chalani hai ya IT company?"), and `MS4` (11 PM shutter pain). These 10 scripts avoid repeating those scripts and instead **showcase real screenshots/recordings of the live `open-pharmacy` demo website** across 10 fresh pain points and angles.

---

## ElevenLabs Voice Generation Guide (Read Before Generating)

1. **Model Selection (Critical):** Use **Eleven v3** (or v4). **Do NOT** paste `[emotion]` tags into *Multilingual v2* or *Flash v2.5* — older models will literally read the bracketed words aloud.
2. **How tags work:** Bracketed cues like `[serious]`, `[worried]`, `[confident]`, `[sigh]` are inline performance instructions. Place them right before the line they affect.
3. **Pacing & Pauses:** v3 does not use SSML `<break>` tags. Use ellipses (`…`), em-dashes (`—`), commas, and Devanagari poorna viram (`।`) for crisp, natural pauses.
4. **Script Copy Tip:** Copy **only the spoken text inside each `Voiceover (ElevenLabs v3)` block**. Do not paste scene notes or `[SCREENSHOT]` cues into ElevenLabs.
5. **Recommended Voice Settings (Starting Point):**
   - Style / Expressiveness: Natural / Conversational Hindi-Indian male or female founder voice
   - Avoid stacking 2–3 conflicting emotions on the same short sentence
   - Generate 1 test line first to verify Devanagari + acronyms (`FSDA`, `QR code`, `PTR`, `PTC`, `ERP`, `CSV`) sound crisp.
6. **Compliance Accuracy Note:**
   - The `open-pharmacy` demo explicitly states it is for **public stock & price transparency only — no direct online checkout of prescription (Rx) medicines**. All scripts respect this rule.
   - Because `Gupta Medical Store` / `UP-DRUG-2026-001234` is sample data, add a subtle on-screen pill: **"Demo Website Preview"** when recording screenshots.

### Quick Index

| # | Reel Title | Core Pain Point / Angle | Primary Demo Pages Shown | Est. Length | CTA Keyword |
|---|---|---|---|---|---|
| 1 | Lucknow Shutdown Redesign *(Featured)* | "This is how I would design your website" | `index.html`, `bento-ui.html`, `admin.html` | ~55–58s | `DESIGN` |
| 2 | Drug Inspector Surprise Raid | Panic when inspector asks for live website + QR | `bento-ui.html` (Dark Spotlight & QR) | ~50–54s | `SAFE` |
| 3 | Weekly Stock Update Headache | Running store vs updating inventory every week | `admin.html` (Bulk CSV + Overview) | ~50–53s | `UPDATE` |
| 4 | Marg ERP / Software Double Entry | "Already use billing software — dobāra type?" | `admin.html` (Software Integration) | ~52–56s | `ERP` |
| 5 | Hospital vs Retail Rule Trap | PTR/PTC purchase-selling disclosure confusion | `admin.html` (Settings) + `index.html` | ~52–55s | `HOSPITAL` |
| 6 | Classic UI vs Modern Bento UI | Picking the right look for your store | `index.html` vs `bento-ui.html` | ~48–52s | `CLASSIC` / `BENTO` |
| 7 | Jugaad QR (PDF/Google Form) Fail | Cheap shortcut QR vs real compliance portal | `index.html` (QR Standee) + phone scan | ~48–52s | `QR` |
| 8 | Rule + Business Growth & Trust | Turning mandatory rule into real customer calls | `bento-ui.html` (Search, Maps, Call) | ~50–55s | `GROW` |
| 9 | Pharmacist Verification Missing | Missing photo / UPPC reg no. / timing risks | `index.html` & `bento-ui.html` (Pharmacist) | ~47–51s | `PHARMACIST` |
| 10 | "Humse Tech Nahi Chalega" Tour | Non-tech owner fear — 60s Admin Tour | `admin.html` (All key modules) | ~55–59s | `DEMO` |

---

## Script 1 · Lucknow Pharmacy Shutdown Redesign *(Featured — "This is how I would design your website")*

- **Angle:** Authority redesign walkthrough — directly answers the latest Lucknow pharmacy license suspensions.
- **Target Duration:** ~55–58 sec
- **Primary Demo Pages:** `index.html` → `bento-ui.html` → `admin.html`
- **On-Screen Text Hook:** *"Lucknow: 9 Hospital Pharmacies Suspended 🚨"* → *"अगर मैं आपकी वेबसाइट डिज़ाइन करता…"*
- **CTA:** Comment `DESIGN`

### Screenshot / Visual Shot List
1. **0–7s (Hook):** Bold news-style card: *"Lucknow: 9 Pharmacies License Suspended — UP FSDA"* with red alert badge.
2. **7–16s (Problem):** Checklist popping up over dimmed pharmacy counter photo (`assets/images/pharmacy-counter.jpg`): `Website` / `Drug License` / `Pharmacist Photo` / `Weekly Stock` / `Counter QR`.
3. **16–26s (Solution — `bento-ui.html`):** Screenshot of **Hero Bento Grid** + **Dark Emerald Compliance Spotlight** (`#license`) showing Drug License, Holder Name & Validity.
4. **26–36s (Solution — `index.html`):** Screenshot of **Registered Pharmacist card** (`#pharmacist`) + **Medicine Inventory table** (`#medicines`) with `Last Inventory Update` badge & Rx policy banner.
5. **36–46s (Solution — `admin.html` & QR):** Split screenshot of **Admin Overview KPIs** + **Bulk CSV Import** + **Billing Counter QR Standee** (`#qr-code`, Download PNG button).
6. **46–58s (CTA):** Full zoom-out collage of all 3 screens + QuantumTech Digital logo + `"Comment: DESIGN"`.

### Voiceover (ElevenLabs v3)

```text
[serious] लखनऊ में हाल ही में नौ अस्पताल फार्मेसी के लाइसेंस सस्पेंड हुए… सिर्फ इसलिए क्योंकि UP FSDA के नए डिजिटल नियम पूरे नहीं थे। [curious] तो अगर मैं आज आपके मेडिकल स्टोर की वेबसाइट डिज़ाइन करता… तो ऐसे बनाता।

[confident] सबसे पहले—होमपेज पर आपका Drug License नंबर, पता, और लाइसेंस होल्डर का नाम। एक नज़र में सब साफ।

[warmly] दूसरे सेक्शन में—Registered Pharmacist की फोटो, UPPC रजिस्ट्रेशन नंबर, और ड्यूटी टाइमिंग। [reassuring] तीसरे में—लाइव दवाई इन्वेंटरी, जिसमें ब्रांड, जेनेरिक, स्टॉक स्टेटस और Last Updated डेट दिखे।

[excited] और काउंटर के लिए रेडी QR code standee—यहीं से PNG डाउनलोड करके प्रिंट कराइए। [confident] पीछे सिंपल Admin Dashboard भी, जहाँ से एक क्लिक में पूरा स्टॉक अपडेट हो।

[warmly] QuantumTech Digital ये आपके स्टोर के नाम से बना सकता है। [excited] लाइव डेमो चाहिए? कमेंट में DESIGN लिखिए।
```

---

## Script 2 · Drug Inspector Surprise Inspection Panic

- **Angle:** Real fear moment — what happens when the Drug Inspector walks in unexpectedly and asks for your website & counter QR.
- **Target Duration:** ~50–54 sec
- **Primary Demo Pages:** `bento-ui.html` (Top bar, Compliance Spotlight, Pharmacist, QR Counter Pass)
- **On-Screen Text Hook:** *"Drug Inspector अचानक आ जाए तो?"*
- **CTA:** Comment `SAFE`

### Screenshot / Visual Shot List
1. **0–8s (Hook):** Dramatic punch-in text over `assets/images/pharmacy-exterior.jpg`: *"Drug Inspector: वेबसाइट खोलिए और QR दिखाइए!"*
2. **8–18s (Problem):** Stressed owner visual (`public/medical-shop/s7-sharma-ji-stressed.jpg` or counter shot) + flashing red ❌ tags: `Link Not Working`, `Outdated Stock`, `No Pharmacist Photo`.
3. **18–32s (Solution — `bento-ui.html`):** Clean phone mockup scanning **Dark Emerald QR Counter Pass** (`#qr-contact`), instantly revealing **Compliance Spotlight** (`#license`).
4. **32–42s (Solution — `bento-ui.html`):** Smooth scroll to **Registered Pharmacist Spotlight** (`#pharmacist`) + **Medicine Inventory Card Grid** showing `In Stock`, `Low Stock`, and `Rx Required` badges.
5. **42–54s (CTA):** QuantumTech Digital outro card: *"Tension-Free FSDA Compliance Portal — Comment: SAFE"*.

### Voiceover (ElevenLabs v3)

```text
[nervous] सोचिए—दोपहर की भीड़ में अचानक Drug Inspector काउंटर पर बोलें— [serious] "भैया, वेबसाइट का लिंक और QR code दिखाइए।"

[worried] दिल बैठ जाता है ना? क्योंकि वेबसाइट नहीं हुई… या फार्मासिस्ट फोटो और अपडेटेड स्टॉक गायब मिला… तो नोटिस और लाइसेंस सस्पेंशन का खतरा सीधा सिर पर। [sigh] उस वक्त भागादौड़ी से सिर्फ नुकसान होता है।

[calm] अब इसका सीधा हल—QuantumTech Digital का रेडी फार्मेसी पोर्टल। [confident] बस एक QR scan… और इंस्पेक्टर के फोन पर खुल जाता है आपका Drug License, लाइसेंस होल्डर, फार्मासिस्ट फोटो, रजिस्ट्रेशन नंबर, और पूरा दवाई स्टॉक—Last Updated डेट के साथ।

[reassuring] काउंटर पर मैट लैमिनेशन कराकर प्रिंट लगाइए और बिना डर के हर इंस्पेक्शन का सामना कीजिए। [warmly] अपने मेडिकल स्टोर को सेफ रखने के लिए कमेंट में SAFE लिखिए।
```

---

## Script 3 · "Dukaan Sambhalein Ya Har Hafte Website Update Karein?"

- **Angle:** Daily workload pain point — pharmacy owners already juggle customers, suppliers, expiry checks, and billing; manual weekly website updates feel impossible.
- **Target Duration:** ~50–53 sec
- **Primary Demo Pages:** `admin.html` (Overview KPIs, Bulk CSV Import/Export, Medicine Inventory) → `index.html` (Inventory Meta Bar)
- **On-Screen Text Hook:** *"हज़ारों दवाइयों का स्टॉक… हर हफ्ते कैसे अपडेट करें?"*
- **CTA:** Comment `UPDATE`

### Screenshot / Visual Shot List
1. **0–8s (Hook):** Busy counter visual + counter ticking `500... 1,200... 4,000 दवाइयाँ`.
2. **8–18s (Problem):** Frustrated text animation: *"एक-एक दवाई टाइप करें? पूरा संडे चला जाएगा!"*
3. **18–31s (Solution — `admin.html` Overview):** Screenshot of **Dashboard Overview** highlighting the 4 KPI cards (`Total Medicines Listed`, `In-Stock`, `Low-Stock Alerts ≤ 15`, `Out-of-Stock`) and `Stock Attention Needed` table.
4. **31–42s (Solution — `admin.html` Bulk CSV):** Screenshot of **Bulk CSV Import / Export** tab + highlight cursor pointing to instant upload.
5. **42–53s (Proof + CTA):** Arrow from `admin.html` → `index.html` showing the updated `Last Inventory Update` green chip automatically reflecting on the public site. `"Comment: UPDATE"`.

### Voiceover (ElevenLabs v3)

```text
[frustrated] यार, दुकान पर सुबह से रात तक ग्राहक संभालें… बिल काटें… एक्सपायरी चेक करें… [tired] या बैठकर हर हफ्ते हज़ारों दवाइयों का स्टॉक वेबसाइट पर टाइप करें?

[serious] UP FSDA का नियम कहता है कि स्टॉक अपडेटेड रहना चाहिए। पर ज़्यादातर मेडिकल स्टोर मालिक यहीं फँस जाते हैं—क्योंकि मैन्युअली एक-एक दवाई अपडेट करने में पूरा दिन चला जाता है। [sigh] और जहाँ एक हफ्ता छूटा… वहाँ टेंशन शुरू।

[confident] इसीलिए हमने इस डेमो पोर्टल में दिया है—Bulk CSV और Excel अपडेट। [excited] बस अपनी स्टॉक शीट अपलोड कीजिए… और कुछ ही सेकंड में पब्लिक वेबसाइट पर पूरा स्टॉक और Last Updated डेट अपने आप बदल जाती है।

[reassuring] साथ ही डैशबोर्ड पर खुद दिखता रहता है कि कौन-सी दवाई लो-स्टॉक है और कौन-सी खत्म। [warmly] समय भी बचेगा और नियम भी पूरा रहेगा। QuantumTech Digital का ये सिस्टम देखने के लिए कमेंट में UPDATE लिखिए।
```

---

## Script 4 · Marg ERP / Billing Software Users: "Dobara Entry Karni Padegi?"

- **Angle:** Busting the #1 objection of established chemists who already run Marg ERP or similar billing software.
- **Target Duration:** ~52–56 sec
- **Primary Demo Pages:** `admin.html` (Software Integration tab, Bulk CSV tab) → `bento-ui.html` (Public Inventory)
- **On-Screen Text Hook:** *"Marg ERP है? फिर अलग वेबसाइट में डबल मेहनत क्यों?"*
- **CTA:** Comment `ERP`

### Screenshot / Visual Shot List
1. **0–9s (Hook):** Text slam: *"दुकान में Marg ERP है… फिर वेबसाइट के लिए डबल काम?"*
2. **9–19s (Problem):** Two boxes side-by-side (`Billing PC` vs `Public Website`) with a broken link icon and red text: *"Double Entry = Mistakes + Wasted Hours"*.
3. **19–33s (Solution — `admin.html` Integration):** Clean screenshot of **Software Integration (ERP Ready)** tab showing `Marg ERP 9+`, `CSV / Excel Manual Sync (API Ready)`, Webhook/API endpoint structure, and `Sync Logs` table.
4. **33–43s (Solution — Public View):** Split view showing how synced records appear cleanly on `bento-ui.html` with search by brand, generic, or manufacturer.
5. **43–56s (CTA):** QuantumTech Digital badge: *"Aapka Billing Software + Hamara Compliance Portal — Comment: ERP"*.

### Voiceover (ElevenLabs v3)

```text
[curious] एक सच बताइए—आपके स्टोर में Marg ERP या कोई बिलिंग सॉफ्टवेयर पहले से चल रहा है ना? [frustrated] तो वेबसाइट के नाम पर डबल एंट्री की टेंशन क्यों लें?

[serious] ज़्यादातर केमिस्ट वेबसाइट इसलिए टालते हैं क्योंकि उन्हें दो जगह स्टॉक संभालने का डर है। [sigh] बिल सॉफ्टवेयर में कट रहा है, और वेबसाइट पर अलग से अपडेट करो—चूक हुई तो दिक्कत।

[confident] देखिए हमारे Admin Portal का Software Integration सेक्शन—जो पहले से ERP-ready है। [reassuring] शुरुआत में CSV या Excel से तुरंत डेटा सिंक कीजिए… और ज़रूरत पड़ने पर API या Webhook से अपने मौजूदा सॉफ्टवेयर से जोड़ने के लिए तैयार।

[warmly] काम वही, सिस्टम वही—बस अब FSDA नियमों के लिए वेबसाइट भी हमेशा अपडेटेड। [excited] सेटअप चाहिए? कमेंट में ERP लिखिए।
```

---

## Script 5 · Hospital Pharmacy vs Retail Medical Store — The Hidden PTR/PTC Trap

- **Angle:** Educating owners on a critical distinction — hospital/in-patient pharmacies have EXTRA pricing disclosure rules (Manufacturer, Brand/Generic, Purchase vs Selling price), while retail stores don't always want purchase margins public.
- **Target Duration:** ~52–55 sec
- **Primary Demo Pages:** `admin.html` (Website Settings toggle) + `index.html` (`#hospital-pricing` section)
- **On-Screen Text Hook:** *"Retail vs Hospital Pharmacy — दोनों का नियम एक जैसा नहीं है!"*
- **CTA:** Comment `HOSPITAL`

### Screenshot / Visual Shot List
1. **0–8s (Hook):** Split graphic: `Retail Medical Store` vs `Hospital Pharmacy` with warning badge: *"गलत सेटअप से नोटिस!"*
2. **8–20s (Problem):** Highlight Lucknow hospital pharmacy suspensions — missing **Company, Brand, Generic, Purchase Rate (PTR), Selling Rate (PTC/MRP)**.
3. **20–34s (Solution — `index.html` `#hospital-pricing`):** Screenshot of **Hospital Pharmacy Pricing Transparency** table showing exact columns: `Medicine Name`, `Company / Manufacturer`, `Brand`, `Generic Name`, `Purchase Price`, `Selling Price`, `Margin`, `Last Updated`.
4. **34–44s (Solution — `admin.html` Settings):** Close-up screenshot highlighting the **Toggle Switch: Show Hospital Pricing Section** (`ON` for hospital pharmacies, `OFF` for retail medical stores!).
5. **44–55s (CTA):** QuantumTech Digital outro: *"Retail हो या Hospital — 1 Click Toggle | Comment: HOSPITAL"*.

### Voiceover (ElevenLabs v3)

```text
[serious] रुकिए—रिटेल स्टोर और अस्पताल फार्मेसी के वेबसाइट नियम एक जैसे नहीं हैं। [curious] यही एक अंतर आपका लाइसेंस बचा सकता है।

[worried] अस्पताल से जुड़ी फार्मेसी में कंपनी, ब्रांड, जेनेरिक नाम, खरीद कीमत यानी PTR और बिक्री कीमत दिखाना भी ज़रूरी है। वहीं ज़्यादातर रिटेल स्टोर अपनी खरीद कीमत पब्लिक नहीं करना चाहते। [frustrated] सस्ते वेबसाइट टेम्पलेट यहीं गलती कर देते हैं—और सीधे नोटिस आ जाता है।

[confident] हमारे डेमो में देखिए—ये अलग Hospital Pharmacy Pricing टेबल है, जिसमें कंपनी, ब्रांड, खरीद, बिक्री और मार्जिन साफ दिखता है। [excited] और Admin Settings में एक सिंपल ऑन-ऑफ बटन!

[reassuring] अस्पताल फार्मेसी है तो ऑन रखिए… रिटेल स्टोर है तो एक क्लिक में हाइड कर दीजिए। [warmly] QuantumTech Digital का डेमो चाहिए? कमेंट में HOSPITAL लिखिए।
```

---

## Script 6 · Classic UI vs Modern Bento UI — Pick Your Store's Identity

- **Angle:** Visual showcase + high-engagement comparison reel — shows QuantumTech Digital doesn't give every store the same boring copy-paste template.
- **Target Duration:** ~48–52 sec
- **Primary Demo Pages:** `index.html` (Classic UI) side-by-side with `bento-ui.html` (Modern Bento UI)
- **On-Screen Text Hook:** *"मेडिकल स्टोर वेबसाइट: Classic या Modern Bento? आप कौन-सा चुनेंगे?"*
- **CTA:** Comment `CLASSIC` or `BENTO`

### Screenshot / Visual Shot List
1. **0–6s (Hook):** Fast split-screen reveal: Left = `index.html`, Right = `bento-ui.html`. Text: *"दोनों FSDA Compliant — कौन-सा बेहतर?"*
2. **6–16s (Problem):** Quick mention that ugly, clunky PDF-like websites kill trust even if they technically satisfy rules.
3. **16–28s (Classic UI — `index.html`):** Smooth vertical scroll screenshot of `index.html` showing emerald header, structured License Grid, clean Inventory Table & QR Standee. Label: **"1. Classic Clinical Trust"**.
4. **28–40s (Modern Bento UI — `bento-ui.html`):** Smooth vertical scroll screenshot of `bento-ui.html` showing floating glass nav, Bento Hero instant search, 3-tile store photo collage (`pharmacy-counter.jpg`, `pharmacy-exterior.jpg`), Dark Emerald Compliance Spotlight, Grid/Table toggle & Slide-over Detail Drawer. Label: **"2. Modern Bento Experience"**.
5. **40–52s (Bonus + CTA):** Both connected to ONE `admin.html` backend! Text: *"कमेंट करें: CLASSIC या BENTO"*.

### Voiceover (ElevenLabs v3)

```text
[curious] एक ही मेडिकल स्टोर… लेकिन दो बिल्कुल अलग वेबसाइट डिज़ाइन। [playfully] बताइए—आपके स्टोर के लिए कौन-सा ज़्यादा सही लगेगा?

[serious] देखो, बहुत लोग नियम के चक्कर में ऐसी भद्दी और उलझी हुई वेबसाइट बनवा लेते हैं, जिसे ग्राहक दो सेकंड में बंद कर देते हैं। [confident] QuantumTech Digital में हमने दोनों ज़रूरतों को मिलाकर दो प्रीमियम ऑप्शन बनाए हैं।

[warmly] पहला—Classic UI। एकदम साफ, सरकारी-स्तर का भरोसा देने वाला लेआउट, क्लियर टेबल और सीधी जानकारी—जहाँ हर उम्र का ग्राहक आसानी से दवाई और लाइसेंस देख ले।

[excited] और दूसरा—Modern Bento UI। फ्लोटिंग ग्लास नेविगेशन, इंस्टेंट हीरो सर्च, डार्क एमराल्ड लाइसेंस कार्ड, स्टोर की फोटो गैलरी, और ग्रिड या टेबल में बदलने वाला स्मार्ट व्यू। [confident] मज़े की बात? दोनों एक ही Admin Panel से चलते हैं।

[playfully] अब आपकी बारी—कमेंट में CLASSIC लिखिए या BENTO, और मैं आपको उसी का लाइव डेमो भेजूँगा।
```

---

## Script 7 · "Google Drive PDF / WhatsApp Link Ka QR" — The Shortcut Trap

- **Angle:** Calling out the cheap DIY shortcut many chemists try (uploading a scanned PDF to Drive or printing a dead link QR) vs a real downloadable Counter QR Standee.
- **Target Duration:** ~48–52 sec
- **Primary Demo Pages:** `index.html` (`#qr-code` section with 4-step standee guide) & `bento-ui.html` (`#qr-contact` Dark Emerald Pass)
- **On-Screen Text Hook:** *"काउंटर पर PDF वाला QR लगाया है? ये गलती मत कीजिए!"*
- **CTA:** Comment `QR`

### Screenshot / Visual Shot List
1. **0–8s (Hook):** Graphic of a blurry crooked Drive PDF screenshot with red stamp: `"NOT SEARCHABLE / OUTDATED ❌"`.
2. **8–18s (Problem):** Phone trying to zoom into a tiny scanned medicine list PDF at a busy billing counter while the customer gives up.
3. **18–32s (Solution — `bento-ui.html` Dark QR Pass):** Crisp screenshot of **Billing Counter Pass** showing QR code, Pharmacy Name, Live URL, and `DL: UP-DRUG-2026-001234`.
4. **32–42s (Solution — `index.html` 4-Step Guide):** Screenshot showing `Download QR Code (PNG)` and `Print Standee` buttons + the 4-step print/laminate instructions (A5/A6 matte paper!).
5. **42–52s (CTA):** Animated phone scan opening live searchable medicine list. `"Comment: QR"`.

### Voiceover (ElevenLabs v3)

```text
[sarcastic] कुछ लोग सोचते हैं—"अरे वेबसाइट छोड़ो, Google Drive पर एक PDF डालकर उसका QR काउंटर पर चिपका देते हैं, काम चल जाएगा!" [serious] सच बताऊँ? ये जुगाड़ सबसे बड़ी गलती है।

[worried] ग्राहक जब उस QR को स्कैन करता है, तो पंद्रह पेज की धुँधली PDF खुलती है। न दवाई सर्च होती है, न स्टॉक अपडेट दिखता है… और अगली बार दाम या स्टॉक बदलने पर पूरा QR पोस्टर फिर से बदलना पड़ता है।

[confident] अब देखिए असली प्रोफेशनल तरीका—हमारे डेमो का Billing Counter QR Standee। [reassuring] इसे यहीं से हाई-रिज़ॉल्यूशन PNG में डाउनलोड कीजिए, A5 या A6 मैट लैमिनेशन कराकर काउंटर पर रखिए।

[excited] ग्राहक या इंस्पेक्टर कोई भी स्कैन करे—सीधे आपकी लाइव वेबसाइट खुलेगी, जहाँ नाम, लाइसेंस, फार्मासिस्ट और ताज़ा स्टॉक सेकंड भर में सर्च होता है। [warmly] जुगाड़ बंद, प्रोफेशनल सेटअप शुरू। कमेंट में QR लिखिए।
```

---

## Script 8 · Compliance Isn't an Expense — Turn It Into Real Local Growth

- **Angle:** Reframing the mindset of pharmacy owners who hate spending money on "rules" — showing how the website brings real local customers, phone calls, and Google Maps visits.
- **Target Duration:** ~50–55 sec
- **Primary Demo Pages:** `bento-ui.html` (Hero Search, Category Chips, Medicine Detail Drawer, Contact + Call/WhatsApp/Google Maps)
- **On-Screen Text Hook:** *"वेबसाइट सिर्फ नियम के लिए नहीं… आपकी बिक्री बढ़ाने का भी मौका है!"*
- **CTA:** Comment `GROW`

### Screenshot / Visual Shot List
1. **0–8s (Hook):** Text flash: *"UP FSDA नियम = खर्चा ❌ | नया ग्राहक लाने का मौका ✅"*.
2. **8–18s (Problem):** Customer searching phone: *"क्या पास वाले स्टोर पर ये दवाई मिलेगी?"* — No online listing = goes to Apollo / chain pharmacy instead.
3. **18–32s (Solution — `bento-ui.html` Search & Chips):** Screenshot of Hero **Instant Search Bar** (`Find brand or generic medicine…`), Category Filter Chips (`Pain & Fever`, `Antibiotics`, `Diabetes Care`), and **Slide-over Medicine Detail Drawer** with MRP, stock & Rx notice.
4. **32–44s (Solution — `bento-ui.html` Contact & Maps):** Screenshot of **Contact Bento Hub** highlighting `Call Pharmacy`, `WhatsApp Us`, and `Open in Maps →` preview card.
5. **44–55s (CTA):** Comparison badge: *"Compliance + Trust + Direct Calls — Comment: GROW"*.

### Voiceover (ElevenLabs v3)

```text
[curious] ज़्यादातर मेडिकल स्टोर मालिक वेबसाइट को सिर्फ सरकारी खर्चा समझते हैं। [confident] लेकिन बिज़नेस के नज़रिए से सोचिए—ये नियम आपकी सबसे बड़ी ताकत बन सकता है।

[worried] आज मरीज़ बाहर निकलने से पहले फोन पर चेक करता है—दवाई पास वाले स्टोर पर मिलेगी या नहीं? ऑनलाइन पहचान नहीं है तो वो बड़ी चेन फार्मेसी चला जाता है।

[excited] अब QuantumTech Digital का ये डेमो पोर्टल देखिए। ग्राहक ब्रांड या जेनेरिक से दवाई सर्च करे, इन-स्टॉक स्टेटस और इंडिकेटिव रेट देखे—कोई गैर-कानूनी ऑनलाइन सेल नहीं, बल्कि एक क्लिक में सीधा Call, WhatsApp या Google Maps डायरेक्शन।

[reassuring] यानी नियम भी पूरा… भरोसा भी डबल… और पड़ोस का ग्राहक भी सीधा आपके काउंटर पर। [warmly] अपने स्टोर की ग्रोथ के लिए अभी कमेंट में GROW लिखिए।
```

---

## Script 9 · The Registered Pharmacist Section Everyone Forgets

- **Angle:** Highlighting a subtle compliance & trust gap — framed certificates fade behind shelves, while FSDA mandates visible pharmacist credentials, photo & registration number online.
- **Target Duration:** ~47–51 sec
- **Primary Demo Pages:** `index.html` (`#pharmacist`) + `bento-ui.html` (`#pharmacist`) + `admin.html` (Pharmacist tab)
- **On-Screen Text Hook:** *"फार्मासिस्ट की फोटो वेबसाइट पर नहीं? ये बड़ी चूक है!"*
- **CTA:** Comment `PHARMACIST`

### Screenshot / Visual Shot List
1. **0–8s (Hook):** Prompt visual: *"दुकान में फ्रेम किया सर्टिफिकेट है… पर वेबसाइट पर कहाँ है?"*
2. **8–18s (Problem):** Checkmark list showing 3 missing items inspectors look for: `Registered Pharmacist Photo ❌`, `UPPC Reg. No. ❌`, `Duty Availability Timing ❌`.
3. **18–32s (Solution — `bento-ui.html` & `index.html`):** Clean screenshot of **Our Registered Pharmacist** spotlight featuring `assets/images/pharmacist-portrait.jpg`, name, qualification (`M.Pharm, B.Pharm`), `UPPC/2014/48291`, authority & availability hours.
4. **32–41s (Solution — `admin.html`):** Quick shot showing the dedicated **Pharmacist tab** in the Admin sidebar — staff change? Update in 30 seconds!
5. **41–51s (CTA):** Trust badge: *"Patient Trust + Rule Ready — Comment: PHARMACIST"*.

### Voiceover (ElevenLabs v3)

```text
[serious] एक छोटा-सा सवाल—आपकी दुकान की दीवार पर फार्मासिस्ट का सर्टिफिकेट तो टंगा है… पर क्या ग्राहक और इंस्पेक्टर के फोन पर वो दिखता है?

[worried] बहुत से मेडिकल स्टोर वाले वेबसाइट बनवा तो लेते हैं, लेकिन रजिस्टर्ड फार्मासिस्ट की असली फोटो, UPPC रजिस्ट्रेशन नंबर, और ड्यूटी टाइमिंग डालना भूल जाते हैं। [frustrated] और जांच के वक्त यही अधूरी जानकारी नोटिस का कारण बन जाती है।

[confident] हमारे डेमो पोर्टल में इसके लिए खास Pharmacist Spotlight सेक्शन है—जहाँ साफ फोटो, पूरा नाम, क्वालिफिकेशन, रजिस्ट्रेशन नंबर, काउंसिल का नाम और उपलब्धता का समय, सब क्रिस्टल क्लियर दिखता है।

[reassuring] और कल को अगर आपके स्टोर का फार्मासिस्ट बदले भी, तो Admin Panel के Pharmacist टैब से तीस सेकंड में खुद अपडेट कर लीजिए। [warmly] अधूरा नहीं, पूरा भरोसेमंद सेटअप बनवाइए—कमेंट में PHARMACIST लिखिए।
```

---

## Script 10 · 60-Second Admin Tour ("Mujhe Coding / Tech Nahi Aata!")

- **Angle:** Overcoming the #1 non-technical owner hesitation ("humse ye software chalega hi nahi") with a crisp, friendly guided tour of `admin.html`.
- **Target Duration:** ~55–59 sec
- **Primary Demo Pages:** `admin.html` (Login Gate → Overview → Add/Edit Medicine Modal → Website Settings → Public Site sync)
- **On-Screen Text Hook:** *"मुझे कोडिंग नहीं आती… क्या मैं अपनी वेबसाइट संभाल पाऊँगा?"*
- **CTA:** Comment `DEMO`

### Screenshot / Visual Shot List
1. **0–8s (Hook):** Friendly text over blurred `admin.html`: *"सवाल: हमसे कंप्यूटर नहीं चलता, वेबसाइट कौन अपडेट करेगा?"*
2. **8–15s (Reassurance):** Text pop: *"अगर WhatsApp चला लेते हैं… तो ये भी चला लेंगे!"*
3. **15–25s (Step 1 — Login & Overview):** Screenshot of **Admin Sign In** gate → **Overview Dashboard** with clean KPI numbers (`Total`, `In-Stock`, `Low-Stock`, `Out-of-Stock`).
4. **25–36s (Step 2 — Add/Edit Medicine):** Screenshot of **Add New Medicine modal** highlighting simple Hindi-friendly fields: `Brand`, `Generic`, `Stock`, `MRP`, `Selling Price`, and the green **`Prescription Required (Rx)` toggle switch**.
5. **36–46s (Step 3 — Profile, Bulk & QR):** Rapid 3-shot montage of `Pharmacy Profile`, `Bulk CSV`, and `Website Settings & QR Code` tabs.
6. **46–59s (Proof + CTA):** Live side-by-side showing save → public website updated instantly. QuantumTech Digital logo + `"DM ya Comment: DEMO"`.

### Voiceover (ElevenLabs v3)

```text
[playfully] "भाई, मुझे कोडिंग नहीं आती… तो क्या मैं खुद अपनी फार्मेसी वेबसाइट संभाल पाऊँगा?" [reassuring] ये सवाल हमें हर दूसरा मेडिकल स्टोर मालिक पूछता है।

[warmly] जवाब है—अगर आप फोन पर WhatsApp चला लेते हैं, तो ये डैशबोर्ड भी आराम से चला लेंगे। [confident] साठ सेकंड से कम में खुद देख लीजिए।

[calm] लॉग इन करते ही सामने ओवरव्यू—कितनी दवाइयाँ स्टॉक में हैं, कितनी कम हो गईं, और कौन-सी खत्म हैं। नई दवाई जोड़नी हो? सिंपल फॉर्म भरिए—नाम, जेनेरिक, स्टॉक, MRP और Rx वाला बटन ऑन या ऑफ—और सेव।

[excited] सेव होते ही आपकी पब्लिक वेबसाइट पर बदलाव तुरंत दिख जाता है। यहीं से अपना लाइसेंस नंबर बदलें, फार्मासिस्ट अपडेट करें, एक बार में Excel/CSV से स्टॉक डालें, और QR code डाउनलोड करें।

[reassuring] और शुरुआत में पूरा सेटअप और ट्रेनिंग हमारी टीम देती है। [warmly] QuantumTech Digital के साथ इसे खुद चलाकर देखिए—कमेंट में DEMO लिखिए।
```

---

## Production & Posting Notes (Remotion Workflow)

- **Recommended Screenshot Sizes:** Capture desktop screenshots (`1440×900`) and mobile viewport screenshots (`390×844`) of `index.html`, `bento-ui.html`, and `admin.html` using your browser DevTools so text stays razor-sharp inside 1080×1920 vertical reels.
- **Recommended Captions Style:** Reuse your existing `HinglishCaptions` component style (as in `src/medical-shop/ms4/HinglishCaptions.tsx`) with subtle high-contrast pill backgrounds over light website screenshots.
- **Caption Disclaimer (every post):** *"Note: Screens shown use sample demonstration data (Gupta Medical Store) for preview purposes. Prescription (Rx) medicines are dispensed strictly at the pharmacy counter against a valid prescription."*
- **Suggested Posting Cadence:** Post Scripts **#1 → #2 → #3 → #6 → #10** first (strongest hook variety: News authority → Fear → Time-saving → Visual comparison → Easy tour), then roll out **#4, #5, #7, #8, #9** over the next week.
