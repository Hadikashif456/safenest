/* SafeNest app logic.
   University prototype: everything runs in the browser and saves to localStorage.
   A real product needs a server, real login security, and agents on company devices. */
"use strict";

/* ---------- Language dictionary (English + Urdu) ---------- */
const I18N = {
  en: {
    nav_login:"Log in", nav_menu:"Menu", nav_dashboard:"Dashboard",
    menu_how:"How it works", menu_features:"What SafeNest checks", menu_method:"Our method",
    menu_team:"Our team", menu_pricing:"Subscription plans", menu_contact:"Talk to us", menu_dashboard:"Open dashboard",
    hero_eyebrow:"Cybersecurity for small businesses",
    hero_tagline:"The Future of Security Operations", hero_h1a:"Security operations,", hero_h1b:"made", hero_h1c:"simple.",
    hero_sub:"One SOC dashboard for your whole business: security score out of 100, live alerts, and simple fix steps. Start free, subscribe when it helps. English or Urdu.",
    hero_cta1:"Check my business", hero_cta2:"See the demo", hero_scroll:"Scroll",
    chip_score:"Score 59 / 100", chip_2fa:"2FA on", chip_backup:"Backup OK",
    how_eyebrow:"How it works", how_h2:"Three simple steps. No technical words.",
    how_intro:"Most small businesses do not have an IT team. SafeNest is made for owners, not engineers. You answer plain questions. We do the hard part.",
    f1_eye:"Assessment", f1_h:"Answer questions about your business", f1_meta:"Business type · Size · Daily work",
    f1_p:"A shop, a clinic, and an online store face different risks. SafeNest asks questions that fit your type of business, your team size, and the tools you use every day.",
    f1_link:"Start the assessment",
    f2_eye:"Risk priority", f2_h:"See what to fix first", f2_meta:"High · Medium · Low",
    f2_p:"You get a score out of 100 and a clear list of problems. High risk items come first, so you fix the dangerous things before the small things.",
    f2_link:"See a sample score",
    f3_eye:"Improvement plan", f3_h:"Follow simple steps and watch your score grow", f3_meta:"Step by step · Progress tracker",
    f3_p:"Every problem comes with plain steps to fix it. Tick steps off, check again after some weeks, and see your old score next to your new score.",
    f3_link:"See the progress tracker",
    m1a:"Hackers do not only attack", m1b:"big companies.",
    m2a:"A small shop with weak passwords is", m2b:"an easy target.",
    m3a:"Security should be", m3b:"simple to understand.",
    m4a:"Your nest. Your business.", m4b:"Keep it safe.",
    who_eyebrow:"Who it is for", who_h2a:"Made for", who_h2b:"small teams", who_h2c:"with big dreams.",
    who_p1:"Shops, clinics, schools, small offices, and online sellers all keep customer data now. Phone numbers, payment details, and staff accounts sit on a few computers and phones.",
    who_p2:"One weak password or one fake email can stop the whole business. SafeNest helps the owner see the weak points early, in plain words, before something goes wrong.",
    who_p3:"This is our university project, built by five students in Lahore. We are testing it with real small businesses and learning from every owner who tries it.",
    svc_eyebrow:"What SafeNest checks", svc_h2:"Everything in one place.",
    s1_h:"Security assessment and score", s1_p:"Questions fit your business type, size, and daily digital work. You get a score out of 100 and risks sorted High, Medium, and Low.",
    s2_h:"Network and device watch", s2_p:"See every user and device connected to your company network, who is online, and which device looks unknown.",
    s3_h:"Logs and suspicious activity alerts", s3_p:"SafeNest records logins and access requests. Repeated failed logins or night time access raise an alert at once.",
    s4_h:"Incident management", s4_p:"Turn an alert into an incident, assign it to an analyst, add notes, and track it until it is resolved.",
    s5_h:"Threat intelligence", s5_p:"A live list of dangerous IP addresses, fake domains, and common attack methods, with plain advice for each one.",
    s6_h:"Urdu and English, progress tracking", s6_p:"Use SafeNest in Urdu or English. Check again on a set date and compare your new score with your old score.",
    method_eyebrow:"Our method", method_h2:"From first check to a safer business.", step:"Step",
    ms1_h:"Create company account", ms1_p:"The company signs up, not an employee. One account for the whole business.",
    ms2_h:"Tell us about your business", ms2_p:"Type, size, city, and what you do online. This shapes your questions.",
    ms3_h:"Get your score", ms3_p:"Answer honestly. Your score and risk list appear at once.",
    ms4_h:"Fix step by step", ms4_p:"Follow the plan. Watch logs, alerts, and incidents from your dashboard.",
    ms5_h:"Check again", ms5_p:"SafeNest reminds you on your set date. Compare scores and keep improving.",
    team_eyebrow:"Our team", team_h2:"Group G, five students, one product.",
    team_intro:"Innovation Entrepreneurship, UMT Lahore. Mentor: Sir Fahad Irshad. Each member owns one part of SafeNest, like a real small company.",
    role_ceo:"Chief Executive Officer", role_cto:"Chief Technology Officer", role_cyber:"Cybersecurity Manager",
    role_ops:"Operations Manager", role_mkt:"Marketing and Business Development Manager",
    tn1:"Leads the team and the business plan.", tn2:"Owns the product and the technology choices.",
    tn3:"Owns the security checks, risks, and alerts.", tn4:"Runs daily work, incidents, and follow ups.",
    tn5:"Talks to businesses and grows the pilot.",
    price_eyebrow:"Packages · Business model",
    price_h2:"Six packages. Pick your level of protection.",
    val_eyebrow:"Value for your business",
    val_h2:"Protection that costs less than one bad day.",
    val_day:"/day",
    val_dayword:"day",
    val4:"Demo score improvement example, tracked month by month",
    price_note:"Start with the free trial. Move to monthly monitoring when you are ready. Reactive help is there if an incident happens first.",
    pk_tag:"Most popular",
    val_intro:"One incident can close your business and cost thousands of dollars to fix (estimate). Prevention starts at about $5 a day with Basic monitoring.",
    val1:"Free Trial: SOC dashboard and sample monitoring",
    val2:"Basic Package, $149 per month",
    val3:"One reactive incident starts at $150. Prevention costs less than emergency response.",
    promo_a:"Free trial",
    cf_h:"Ask for a demo or choose a package",
    fin_h2a:"Start with a free trial.",
    q6:"Which package should we choose?",
    a6:"Start with the Free Trial. Basic ($149/month) covers monitoring and alerts. Professional ($299/month) adds advanced detection, threat intelligence and monthly audits. Enterprise ($799/month) is a managed SOC with an assigned analyst. Already attacked? Reactive help starts at $150 per incident.",
    pk1_name:"Free Trial",
    pk1_sub:"",
    pk1_per:"limited trial access",
    pk1_btn:"Start free trial",
    pk1_note:"Limited trial access. Full infrastructure and dedicated analyst services are not included.",
    pk1_f1:"Access to the SOC dashboard",
    pk1_f2:"Sample security monitoring",
    pk1_f3:"Basic threat alerts",
    pk1_f4:"Incident management demonstration",
    pk1_f5:"Preview of security reports",
    pk1_f6:"SOC analyst scoreboard demonstration",
    pk2_name:"Basic Package",
    pk2_sub:"Security Monitoring",
    pk2_per:"per month",
    pk2_btn:"Choose Basic",
    pk2_f1:"SOC dashboard access",
    pk2_f2:"Security event monitoring",
    pk2_f3:"Basic threat detection",
    pk2_f4:"Log management",
    pk2_f5:"Vulnerability assessment",
    pk2_f6:"Basic security reports",
    pk2_f7:"Email security alerts",
    pk3_name:"Professional Package",
    pk3_sub:"Advanced Security",
    pk3_per:"per month",
    pk3_btn:"Choose Professional",
    pk3_f1:"Everything in Basic",
    pk3_f2:"Advanced threat detection",
    pk3_f3:"Network monitoring",
    pk3_f4:"File integrity monitoring",
    pk3_f5:"Threat intelligence",
    pk3_f6:"Incident management",
    pk3_f7:"Compliance monitoring",
    pk3_f8:"Monthly security audits",
    pk3_f9:"Dedicated customer support",
    pk4_name:"Enterprise Package",
    pk4_sub:"Managed SOC",
    pk4_per:"per month",
    pk4_btn:"Choose Enterprise",
    pk4_f1:"Everything in Professional",
    pk4_f2:"Hosted security infrastructure",
    pk4_f3:"Secure network connectivity",
    pk4_f4:"Dedicated or assigned SOC analyst",
    pk4_f5:"24/7 security monitoring",
    pk4_f6:"Incident investigation",
    pk4_f7:"Incident response assistance",
    pk4_f8:"Customized security solutions",
    pk4_f9:"Detailed security reports",
    pk4_f10:"SOC team consultation",
    pk5_name:"Reactive Package",
    pk5_sub:"Emergency Security Response",
    pk5_per:"per incident onwards",
    pk5_btn:"Get emergency help",
    pk5_note:"Customers pay when they experience a security incident rather than subscribing to continuous monitoring.",
    pk5_f1:"Emergency security consultation",
    pk5_f2:"Investigation of reported attacks",
    pk5_f3:"Malware investigation",
    pk5_f4:"Unauthorized access investigation",
    pk5_f5:"Incident containment assistance",
    pk5_f6:"Recovery guidance",
    pk5_f7:"Post-incident security report",
    pk6_name:"Reactive-to-Proactive Package",
    pk6_sub:"Recovery & Protection",
    pk6_per:"one-time setup onwards, then $299/month onwards",
    pk6_btn:"Start recovery",
    pk6_f1:"Initial security assessment",
    pk6_f2:"Investigation of existing attacks",
    pk6_f3:"Identification of compromised systems",
    pk6_f4:"Threat containment assistance",
    pk6_f5:"Security audit after the incident",
    pk6_f6:"Vulnerability identification",
    pk6_f7:"Security infrastructure setup",
    pk6_f8:"Continuous SOC monitoring",
    pk6_f9:"SOC analyst support",
    pk6_f10:"Monthly security reports",
    faq_eyebrow:"Questions", faq_h2:"Owners ask us this.",
    q1:"I am not technical. Can I use SafeNest?", a1:"Yes. Questions are in plain words, in English or Urdu. Every fix step says exactly what to do, one step at a time.",
    q2:"Who makes the account, me or my staff?", a2:"The company makes one account. The owner or manager controls it. Staff devices and users appear inside the dashboard.",
    q3:"What does the score mean?", a3:"The score is out of 100. Higher is safer. Under 50 needs urgent work. 50 to 75 is improving. Above 75 is a strong base for a small business.",
    q4:"How often should I check again?", a4:"Every month is good for most small businesses. SafeNest lets you set a date and reminds you when it is time.",
    q5:"Is my business data safe with you?", a5:"This class demo saves data only in your own browser. A real launch will use a secure server, strong login, and clear privacy rules. We will say that plainly before any business pays.",
    fin_eyebrow:"Start today", fin_h2a:"Start with a free trial.", fin_h2b:"Start tonight.",
    st1:"Score out of 100", st2:"Security checks", st3:"Languages, Urdu + English", st4:"Students building it",
    cf_h:"Ask for a demo or choose a package", cf_name:"Your name", cf_company:"Company name",
    cf_email:"Email", cf_phone:"Phone (optional)", cf_msg:"What does your business do?", cf_btn:"Send enquiry",
    foot_note:"Simple cybersecurity for small businesses in Pakistan. English and Urdu.",
    foot_explore:"Explore", foot_project:"Project", foot_mentor:"Mentor: Sir Fahad Irshad",
    foot_legal:"University prototype for class demo.",
    a11y_pause:"Pause animations", a11y_resume:"Resume animations", a11y_text:"Larger text", a11y_text_off:"Normal text",
    menu_manifesto:"Why SafeNest", menu_faq:"Questions", menu_prefs:"Preferences",
    menu_lang:"Language", menu_theme:"Dark mode", pref_on:"On", pref_off:"Off",
    promo_a:"Free trial", promo_b:"Your score out of 100",
    works_h2a:"The product,", works_h2b:"screen by screen",
    w1_h:"Your score, at a glance", w1_meta:"Score \u00b7 High risks \u00b7 Open alerts",
    w1_seals:"Score, risks and alerts on one screen", w2_seals:"Old score next to new score",
    w3_h:"Strange activity does not hide", w3_meta:"Failed logins \u00b7 Night access \u00b7 Unknown devices",
    w3_seals:"Alerts you can act on the same day", w3_link:"See the alerts",
    w4_eye:"Urdu and English", w4_h:"Your language, your dashboard",
    w4_meta:"Urdu \u00b7 English \u00b7 Plain words",
    w4_p:"Switch the whole dashboard to Urdu with one tap. Questions, risks, and fix steps all follow. No technical words, in either language.",
    w4_seals:"Two languages, one clear score",
    manifesto_eyebrow:"Why SafeNest",
    m1_h:"One business. One score.",
    m1_p:"Hackers do not only attack big companies. Every business gets one clear number, so the owner knows where he stands.",
    m2_h:"Fix the dangerous first.",
    m2_p:"A small shop with weak passwords is an easy target. High risks come first, small things later. No long scary lists.",
    m3_h:"Plain words. No fear.",
    m3_p:"Security should be simple to understand. Urdu or English, every step says exactly what to do.",
    m4_h:"Your nest.", m4_h2:"Keep it safe.",
    m4_p:"Check again every month. Watch the score grow. Your business, protected like a nest.",
    who_p1a:"Shops, clinics, schools, small offices, and online sellers",
    who_p1b:"all keep customer data now. Phone numbers, payment details, and staff accounts sit on a few computers and phones.",
    who_p2a:"One weak password or one fake email",
    who_p2b:"can stop the whole business. SafeNest helps the owner see the weak points early, in plain words, before something goes wrong.",
    s1_pa:"Questions fit your business type, size, and daily digital work.",
    s1_pb:"You get a score out of 100 and risks sorted High, Medium, and Low.",
    s2_pa:"See every user and device",
    s2_pb:"connected to your company network, who is online, and which device looks unknown.",
    s3_pa:"Repeated failed logins or night time access",
    s3_pb:"raise an alert at once. SafeNest records every login and access request.",
    s4_pa:"Turn an alert into an incident,",
    s4_pb:"assign it to an analyst, add notes, and track it until it is resolved.",
    s5_pa:"Dangerous IP addresses, fake domains,",
    s5_pb:"and common attack methods, with plain advice for each one.",
    s6_pa:"Check again on a set date",
    s6_pb:"and compare your new score with your old score, in Urdu or English.",
    foot_photo:"Hands photo: cottonbro studio, Pexels.",
    auth_eyebrow:"Company account", auth_login_h:"Welcome back",
    auth_login_sub:"Log in with your company email to open your dashboard.",
    auth_signup_h:"Create your company account",
    auth_signup_sub:"One account for the whole company. Then tell us about your business.",
    auth_signup:"Create account", auth_or:"or",
    auth_demo:"Open demo account (for presentation)",
    auth_note:"Demo company: Noor Traders, Lahore. Sample data, clearly marked. Nothing leaves this browser.",
    auth_back:"Back to home page",
    f_company:"Company name", f_email:"Company email", f_password:"Password",
    f_pw_hint:"At least 8 characters. Use a password you do not use elsewhere.",
    show:"Show", hide:"Hide",
    d_overview:"Overview", d_assessment:"Assessment", d_plan:"Plan and progress", d_network:"Network users",
    d_logs:"Logs and alerts", d_incidents:"Incidents", d_threats:"Threat intelligence",
    d_scoreboard:"Analyst scoreboard", d_profile:"Profile and settings", d_help:"Help and support",
    d_home:"View home page", d_logout:"Log out", d_search:"Search users, logs, incidents...",
    df_all:"All dates", df_today:"Today", df_7:"Last 7 days", df_30:"Last 30 days",
    d_refresh:"Refresh", d_full:"Full screen", d_notif:"Notifications", d_mark_read:"Mark all as read",
    high:"High", medium:"Medium", low:"Low",
    save:"Save", cancel:"Cancel", export_csv:"Export CSV", add:"Add", search_none:"Nothing matches your search or date filter.",
    lb_view:"View", lb_close:"Close", lb_prev:"Previous screen", lb_next:"Next screen",
    menu_basics:"Cyber basics",
    menu_expertise:"Our expertise",
    menu_financials:"Financials",
    basics_eyebrow:"Cyber basics",
    basics_h2:"The basic words, in plain words.",
    basics_intro:"Sir asked for the basics of cyber. Here they are, the way we explain them to a shop owner. No hard words.",
    basic1_t:"SOC",
    basic1_p:"Security Operations Center. The watch room. People and screens that watch a company's security all day, like a guard room for computers.",
    basic2_t:"SIEM",
    basic2_p:"The software that collects logs from every computer and puts them in one place, so nothing is missed.",
    basic3_t:"Alert",
    basic3_p:"A warning bell. Something looks strange, for example five wrong passwords at night. A person checks it.",
    basic4_t:"Incident",
    basic4_p:"A real problem that needs action. An alert becomes an incident when we confirm something is wrong.",
    basic5_t:"Vulnerability",
    basic5_p:"A weak point. An old software version, a weak password, an open door a hacker can use.",
    basic6_t:"Endpoint",
    basic6_p:"Every device that connects: office computers, laptops, phones, and the shop counter machine.",
    flow_h:"How SafeNest works, step by step",
    flow1_t:"Collect",
    flow1_p:"Devices and logins send their logs to one dashboard.",
    flow2_t:"Detect",
    flow2_p:"Rules spot strange activity and raise an alert.",
    flow3_t:"Check",
    flow3_p:"An analyst checks: real danger, or a false alarm?",
    flow4_t:"Respond",
    flow4_p:"Real problems become incidents, with an owner and notes.",
    flow5_t:"Improve",
    flow5_p:"Fix steps raise the score. Check again next month.",
    spec_eyebrow:"Specializations",
    spec_h2:"What SafeNest specialises in.",
    spec_intro:"Fifteen areas of security work. A small business gets all of them in one subscription, instead of hiring fifteen experts.",
    spec1_t:"SOC Operations",
    spec1_p:"Watching security all day from one control room.",
    spec2_t:"SIEM Solutions",
    spec2_p:"Collecting every log in one place and searching it fast.",
    spec3_t:"Threat Intelligence",
    spec3_p:"Knowing dangerous IPs, fake domains, and new attack tricks early.",
    spec4_t:"Incident Response",
    spec4_p:"Acting fast and in order when something goes wrong.",
    spec5_t:"Vulnerability Management",
    spec5_p:"Finding weak points and fixing the worst ones first.",
    spec6_t:"Cloud Security",
    spec6_p:"Keeping online files, email, and apps safe.",
    spec7_t:"Network Security",
    spec7_p:"Guarding the office network and who can enter it.",
    spec8_t:"Endpoint Security",
    spec8_p:"Protecting every computer, laptop, and phone.",
    spec9_t:"Penetration Testing",
    spec9_p:"Testing defences the way a hacker would, with permission.",
    spec10_t:"Compliance & Security Auditing",
    spec10_p:"Checking the business against security rules and standards.",
    spec11_t:"Digital Forensics",
    spec11_p:"Finding proof after an attack: what happened, and when.",
    spec12_t:"Managed Detection & Response (MDR)",
    spec12_p:"We detect the threat and respond for you, end to end.",
    spec13_t:"Automated Threat Detection",
    spec13_p:"Rules and software that spot attacks in seconds.",
    spec14_t:"Malware Analysis",
    spec14_p:"Opening harmful software safely to learn how it works.",
    spec15_t:"Security Infrastructure Management",
    spec15_p:"Setting up and running firewalls and security tools.",
    cert_eyebrow:"Certifications",
    cert_h2:"Certified people. Certified company.",
    cert_intro:"Honest roadmap: these are the certificates our team is working towards, and the company certificates SafeNest will pursue. We do not claim them before we earn them.",
    cert_pro_h:"Professional certifications: our team roadmap",
    cert_pro_note:"Certificates our analysts aim to hold, in order. Security+ first, advanced ones as the team grows.",
    certp1_t:"CompTIA Security+",
    certp1_p:"Foundational cybersecurity knowledge and security operations.",
    certp2_t:"CompTIA CySA+",
    certp2_p:"Threat detection, security analytics, and incident response.",
    certp3_t:"CEH",
    certp3_p:"Ethical hacking and vulnerability assessment.",
    certp4_t:"GCIH",
    certp4_p:"Incident handling and cyberattack investigation.",
    certp5_t:"CISSP",
    certp5_p:"Advanced information security and security management.",
    certp6_t:"CISM",
    certp6_p:"Information security management and governance.",
    cert_org_h:"Organizational certifications: company roadmap",
    cert_org_note:"Company-level achievements, not employee certificates. SafeNest will pursue these as it grows.",
    certo1_t:"ISO/IEC 27001",
    certo1_p:"Information Security Management. The main standard for keeping data safe.",
    certo2_t:"SOC 2 Type II",
    certo2_p:"Independent assurance over security and other relevant controls.",
    certo3_t:"ISO 9001",
    certo3_p:"Quality Management. Same good service, every time.",
    certo4_t:"ISO/IEC 20000-1",
    certo4_p:"IT Service Management. Running IT services in an organised way.",
    cert_tag_roadmap:"Roadmap target",
    fw_eyebrow:"Security standards and frameworks",
    fw_h2:"Built on world standards.",
    fw_intro:"We do not invent our own rules. SafeNest follows the same frameworks big companies use, explained in simple words.",
    fw_what:"What it is",
    fw_use:"How SafeNest uses it",
    fw1_t:"ISO 27001",
    fw1_what:"The world standard for managing information security.",
    fw1_use:"Our assessment questions and fix plan follow its control areas.",
    fw2_t:"NIST CSF",
    fw2_what:"A simple framework: Identify, Protect, Detect, Respond, Recover.",
    fw2_use:"Our method steps and score areas follow these five functions.",
    fw3_t:"CIS Controls",
    fw3_what:"A practical checklist of the most important security actions.",
    fw3_use:"High-risk fixes come from its top controls: passwords, updates, backups.",
    fw4_t:"MITRE ATT&CK",
    fw4_what:"A map of how real hackers attack, step by step.",
    fw4_use:"Our alerts and threat intelligence name the attack method, so owners understand it.",
    fw5_t:"ISO 27035",
    fw5_what:"The standard for handling security incidents properly.",
    fw5_use:"Our incident flow: report, assess, respond, learn, close.",
    stats_eyebrow:"Company statistics and targets",
    stats_h2:"Numbers we will be judged by.",
    stats_note:"Targets and capacity, illustrative. These are goals we work to, not past achievements.",
    stat1_n:"99.9%",
    stat1_l:"Platform uptime target",
    stat2_n:"24/7",
    stat2_l:"Monitoring availability",
    stat3_n:"15 min",
    stat3_l:"Target initial alert acknowledgement",
    stat4_n:"100+",
    stat4_l:"Monitored endpoints capacity",
    measure_h:"What we measure, every month",
    measure_intro:"If we cannot measure it, we cannot improve it. These twelve numbers go on our own dashboard.",
    measure1:"Companies protected",
    measure2:"Monitored devices and endpoints",
    measure3:"Security events processed",
    measure4:"Incidents investigated",
    measure5:"Mean Time to Detect (MTTD)",
    measure6:"Mean Time to Respond (MTTR)",
    measure7:"Security monitoring uptime",
    measure8:"Vulnerabilities identified",
    measure9:"Security audits conducted",
    measure10:"Customer satisfaction rate",
    measure11:"% incidents resolved within SLA",
    measure12:"Certified cybersecurity professionals",
    fin_eyebrow:"Financials · Business model",
    fin_h2:"Real SOC pricing. Recurring income. Lean costs.",
    fin_intro:"Illustrative projection, with the maths shown. Package prices are the ones above. Every number below can be checked.",
    fin_model_h:"How money comes in",
    finm1_t:"Free Trial, $0",
    finm1_p:"Businesses see the SOC dashboard and sample monitoring with no risk, then upgrade.",
    finm2_t:"Basic $149 · Professional $299",
    finm2_p:"Monthly monitoring for most companies. Professional adds advanced detection and audits.",
    finm3_t:"Enterprise, $799/month",
    finm3_p:"Managed SOC with hosted infrastructure and an assigned analyst for bigger companies.",
    finm4_t:"Reactive + setup, extra",
    finm4_p:"Emergency response from $150 per incident and recovery setup from $250 are extra revenue, not counted below.",
    fin_table_h:"Revenue scenarios (illustrative)",
    fin_mix:"Assumed subscription mix: 50% Basic ($149), 35% Professional ($299), 15% Enterprise ($799). Average income per company = $299 per month.",
    fin_th_companies:"Companies",
    fin_th_mix:"Mix (Basic / Pro / Enterprise)",
    fin_th_month:"Revenue / month",
    fin_th_year:"Revenue / year",
    fin_th_profit:"Profit / month after costs",
    fin_cost_h:"Monthly costs, kept lean",
    finc1_t:"Hosting and infrastructure",
    finc1_a:"$400",
    finc2_t:"Security tools and SIEM",
    finc2_a:"$600",
    finc3_t:"Part-time SOC analyst",
    finc3_a:"$1,500",
    finc4_t:"Fixed costs total",
    finc4_a:"$2,500 / month",
    finc5_t:"Variable cost per company (support + tools)",
    finc5_a:"$40 / company",
    fin_be_h:"Break-even and margin",
    finb1_t:"Gross margin",
    finb1_p:"($299 − $40) ÷ $299 = 87% gross margin per company.",
    finb2_t:"Break-even",
    finb2_p:"$2,500 fixed ÷ $259 contribution per company = 9.65, so 10 paying companies cover all costs.",
    finb3_t:"Why it works",
    finb3_p:"Subscriptions repeat every month while infrastructure costs stay almost flat, so profit grows fast after break-even.",
    fin_note:"Illustrative projection for class. Reactive incident fees ($150 onwards) and recovery setup fees ($250 onwards) are extra revenue on top of these subscription scenarios."
  },
  ur: {
    nav_login:"لاگ ان", nav_menu:"مینیو", nav_dashboard:"ڈیش بورڈ",
    menu_how:"یہ کیسے کام کرتا ہے", menu_features:"SafeNest کیا جانچتا ہے", menu_method:"ہمارا طریقہ",
    menu_team:"ہماری ٹیم", menu_pricing:"سبسکرپشن پلانز", menu_contact:"ہم سے بات کریں", menu_dashboard:"ڈیش بورڈ کھولیں",
    hero_eyebrow:"چھوٹے کاروباروں کے لیے سائبر سیکیورٹی",
    hero_tagline:"سیکیورٹی آپریشنز کا مستقبل", hero_h1a:"سیکیورٹی آپریشنز،", hero_h1b:"اب", hero_h1c:"آسان۔",
    hero_sub:"SafeNest کو اپنے کاروبار کے بارے میں بتائیں۔ ہم آپ کی سیکیورٹی جانچتے ہیں، 100 میں سے اسکور دیتے ہیں، اور کمزوریاں ٹھیک کرنے کے آسان قدم بتاتے ہیں۔ اردو یا انگریزی میں۔",
    hero_cta1:"میرا کاروبار جانچیں", hero_cta2:"ڈیمو دیکھیں", hero_scroll:"نیچے دیکھیں",
    chip_score:"اسکور 59 / 100", chip_2fa:"2FA آن", chip_backup:"بیک اپ ٹھیک",
    how_eyebrow:"یہ کیسے کام کرتا ہے", how_h2:"تین آسان قدم۔ کوئی مشکل الفاظ نہیں۔",
    how_intro:"زیادہ تر چھوٹے کاروباروں کے پاس آئی ٹی ٹیم نہیں ہوتی۔ SafeNest مالکان کے لیے بنا ہے، انجینئرز کے لیے نہیں۔ آپ آسان سوالوں کے جواب دیں، مشکل کام ہم کرتے ہیں۔",
    f1_eye:"جانچ", f1_h:"اپنے کاروبار کے بارے میں سوالوں کے جواب دیں", f1_meta:"کاروبار کی قسم · سائز · روز کا کام",
    f1_p:"دکان، کلینک اور آن لائن اسٹور کے خطرات الگ ہوتے ہیں۔ SafeNest آپ کے کاروبار کی قسم، ٹیم کے سائز اور روز کے اوزاروں کے حساب سے سوال پوچھتا ہے۔",
    f1_link:"جانچ شروع کریں",
    f2_eye:"خطرے کی ترتیب", f2_h:"دیکھیں پہلے کیا ٹھیک کرنا ہے", f2_meta:"زیادہ · درمیانہ · کم",
    f2_p:"آپ کو 100 میں سے اسکور اور مسائل کی صاف فہرست ملتی ہے۔ زیادہ خطرے والی چیزیں پہلے آتی ہیں، تاکہ آپ خطرناک چیزیں پہلے ٹھیک کریں۔",
    f2_link:"نمونہ اسکور دیکھیں",
    f3_eye:"بہتری کا پلان", f3_h:"آسان قدموں پر چلیں اور اسکور بڑھتا دیکھیں", f3_meta:"قدم بہ قدم · پیش رفت",
    f3_p:"ہر مسئلے کے ساتھ آسان قدم ملتے ہیں۔ قدم مکمل کریں، کچھ ہفتوں بعد دوبارہ جانچیں، اور پرانا اسکور نئے اسکور کے ساتھ دیکھیں۔",
    f3_link:"پیش رفت دیکھیں",
    m1a:"ہیکر صرف", m1b:"بڑی کمپنیوں پر حملہ نہیں کرتے۔",
    m2a:"کمزور پاس ورڈ والی چھوٹی دکان", m2b:"آسان ہدف ہے۔",
    m3a:"سیکیورٹی سمجھنا", m3b:"آسان ہونا چاہیے۔",
    m4a:"آپ کا گھونسلا۔ آپ کا کاروبار۔", m4b:"اسے محفوظ رکھیں۔",
    who_eyebrow:"یہ کس کے لیے ہے", who_h2a:"بڑے خوابوں والی", who_h2b:"چھوٹی ٹیموں", who_h2c:"کے لیے بنا ہے۔",
    who_p1:"دکانیں، کلینک، اسکول، چھوٹے دفتر اور آن لائن بیچنے والے، سب اب گاہکوں کا ڈیٹا رکھتے ہیں۔ فون نمبر، ادائیگی کی تفصیل اور عملے کے اکاؤنٹ چند کمپیوٹروں اور فونوں پر ہوتے ہیں۔",
    who_p2:"ایک کمزور پاس ورڈ یا ایک جعلی ای میل پورا کاروبار روک سکتی ہے۔ SafeNest مالک کو کمزوریاں پہلے، آسان الفاظ میں، دکھاتا ہے۔",
    who_p3:"یہ ہمارا یونیورسٹی پروجیکٹ ہے، لاہور کے پانچ طلبہ نے بنایا ہے۔ ہم اسے اصل چھوٹے کاروباروں کے ساتھ آزما رہے ہیں۔",
    svc_eyebrow:"SafeNest کیا جانچتا ہے", svc_h2:"سب کچھ ایک جگہ۔",
    s1_h:"سیکیورٹی جانچ اور اسکور", s1_p:"سوال آپ کے کاروبار کی قسم، سائز اور روز کے ڈیجیٹل کام کے حساب سے ہوتے ہیں۔ اسکور 100 میں سے ملتا ہے اور خطرات زیادہ، درمیانے اور کم میں بٹے ہوتے ہیں۔",
    s2_h:"نیٹ ورک اور ڈیوائس کی نگرانی", s2_p:"اپنے نیٹ ورک سے جڑے ہر صارف اور ڈیوائس کو دیکھیں، کون آن لائن ہے اور کون سی ڈیوائس نامعلوم لگتی ہے۔",
    s3_h:"لاگز اور مشکوک سرگرمی کے الرٹ", s3_p:"SafeNest لاگ ان اور رسائی کی درخواستیں ریکارڈ کرتا ہے۔ بار بار ناکام لاگ ان یا رات کی رسائی پر فوراً الرٹ آتا ہے۔",
    s4_h:"واقعات کا انتظام", s4_p:"الرٹ کو واقعہ بنائیں، کسی تجزیہ کار کو دیں، نوٹ لکھیں، اور حل ہونے تک نظر رکھیں۔",
    s5_h:"خطرات کی معلومات", s5_p:"خطرناک آئی پی ایڈریس، جعلی ڈومین اور عام حملوں کی فہرست، ہر ایک کے ساتھ آسان مشورہ۔",
    s6_h:"اردو اور انگریزی، پیش رفت", s6_p:"SafeNest اردو یا انگریزی میں استعمال کریں۔ مقررہ تاریخ پر دوبارہ جانچیں اور نیا اسکور پرانے سے ملائیں۔",
    method_eyebrow:"ہمارا طریقہ", method_h2:"پہلی جانچ سے محفوظ کاروبار تک۔", step:"قدم",
    ms1_h:"کمپنی اکاؤنٹ بنائیں", ms1_p:"کمپنی سائن اپ کرتی ہے، ملازم نہیں۔ پورے کاروبار کے لیے ایک اکاؤنٹ۔",
    ms2_h:"اپنے کاروبار کے بارے میں بتائیں", ms2_p:"قسم، سائز، شہر اور آن لائن کام۔ اس سے آپ کے سوال بنتے ہیں۔",
    ms3_h:"اپنا اسکور لیں", ms3_p:"ایمانداری سے جواب دیں۔ اسکور اور خطرات کی فہرست فوراً آتی ہے۔",
    ms4_h:"قدم بہ قدم ٹھیک کریں", ms4_p:"پلان پر چلیں۔ ڈیش بورڈ سے لاگز، الرٹ اور واقعات دیکھیں۔",
    ms5_h:"دوبارہ جانچیں", ms5_p:"SafeNest مقررہ تاریخ پر یاد دلاتا ہے۔ اسکور ملائیں اور بہتر ہوتے رہیں۔",
    team_eyebrow:"ہماری ٹیم", team_h2:"گروپ G، پانچ طلبہ، ایک پروڈکٹ۔",
    team_intro:"انوویشن انٹرپرینیورشپ، UMT لاہور۔ رہنما: سر فہد ارشاد۔ ہر رکن SafeNest کے ایک حصے کا ذمہ دار ہے، اصل چھوٹی کمپنی کی طرح۔",
    role_ceo:"چیف ایگزیکٹو آفیسر", role_cto:"چیف ٹیکنالوجی آفیسر", role_cyber:"سائبر سیکیورٹی مینیجر",
    role_ops:"آپریشنز مینیجر", role_mkt:"مارکیٹنگ اور بزنس ڈیولپمنٹ مینیجر",
    tn1:"ٹیم اور بزنس پلان کی قیادت کرتا ہے۔", tn2:"پروڈکٹ اور ٹیکنالوجی کے فیصلوں کی ذمہ دار ہے۔",
    tn3:"سیکیورٹی جانچ، خطرات اور الرٹ کا ذمہ دار ہے۔", tn4:"روز کا کام، واقعات اور فالو اپ چلاتا ہے۔",
    tn5:"کاروباروں سے بات کرتی ہے اور پائلٹ بڑھاتی ہے۔",
    price_eyebrow:"پیکیجز · بزنس ماڈل",
    price_h2:"چھ پیکیجز۔ اپنی حفاظت کی سطح منتخب کریں۔",
    val_eyebrow:"آپ کے کاروبار کی قدر",
    val_h2:"حفاظت، ایک برے دن سے سستی۔",
    val_day:"/دن",
    val_dayword:"دن",
    val4:"ڈیمو اسکور بہتری کی مثال، ہر مہینے ٹریک ہوتی ہے",
    price_note:"مفت ٹرائل سے شروع کریں۔ تیار ہوں تو ماہانہ مانیٹرنگ لیں۔ واقعہ پہلے ہو جائے تو ری ایکٹو مدد موجود ہے۔",
    pk_tag:"سب سے مقبول",
    val_intro:"ایک واقعہ کاروبار بند کر سکتا ہے اور ہزاروں ڈالر کا خرچ لا سکتا ہے (اندازہ)۔ بیسک مانیٹرنگ سے حفاظت تقریباً $5 روزانہ سے شروع ہوتی ہے۔",
    val1:"مفت ٹرائل: SOC ڈیش بورڈ اور نمونہ مانیٹرنگ",
    val2:"بیسک پیکیج، ماہانہ $149",
    val3:"ایک ری ایکٹو واقعہ $150 سے شروع ہوتا ہے۔ حفاظت ایمرجنسی رسپانس سے سستی ہے۔",
    promo_a:"مفت ٹرائل",
    cf_h:"ڈیمو مانگیں یا پیکیج منتخب کریں",
    fin_h2a:"مفت ٹرائل سے شروع کریں۔",
    q6:"ہمیں کون سا پیکیج منتخب کرنا چاہیے؟",
    a6:"مفت ٹرائل سے شروع کریں۔ بیسک ($149 ماہانہ) مانیٹرنگ اور الرٹ دیتا ہے۔ پروفیشنل ($299 ماہانہ) ایڈوانسڈ ڈیٹیکشن، خطرات کی معلومات اور ماہانہ آڈٹ دیتا ہے۔ انٹرپرائز ($799 ماہانہ) مقرر تجزیہ کار کے ساتھ مینیجڈ SOC ہے۔ حملہ ہو چکا ہے؟ ری ایکٹو مدد فی واقعہ $150 سے شروع ہوتی ہے۔",
    pk1_name:"مفت ٹرائل",
    pk1_sub:"",
    pk1_per:"محدود ٹرائل رسائی",
    pk1_btn:"مفت ٹرائل شروع کریں",
    pk1_note:"محدود ٹرائل رسائی۔ مکمل انفراسٹرکچر اور مخصوص تجزیہ کار کی خدمات شامل نہیں ہیں۔",
    pk1_f1:"SOC ڈیش بورڈ تک رسائی",
    pk1_f2:"نمونہ سیکیورٹی مانیٹرنگ",
    pk1_f3:"بنیادی خطرے کے الرٹ",
    pk1_f4:"واقعات کے انتظام کا ڈیمو",
    pk1_f5:"سیکیورٹی رپورٹس کی جھلک",
    pk1_f6:"SOC تجزیہ کار اسکور بورڈ کا ڈیمو",
    pk2_name:"بیسک پیکیج",
    pk2_sub:"سیکیورٹی مانیٹرنگ",
    pk2_per:"فی مہینہ",
    pk2_btn:"بیسک منتخب کریں",
    pk2_f1:"SOC ڈیش بورڈ تک رسائی",
    pk2_f2:"سیکیورٹی واقعات کی مانیٹرنگ",
    pk2_f3:"بنیادی خطرہ پکڑنا",
    pk2_f4:"لاگ مینجمنٹ",
    pk2_f5:"کمزوریوں کی جانچ",
    pk2_f6:"بنیادی سیکیورٹی رپورٹس",
    pk2_f7:"ای میل سیکیورٹی الرٹ",
    pk3_name:"پروفیشنل پیکیج",
    pk3_sub:"ایڈوانسڈ سیکیورٹی",
    pk3_per:"فی مہینہ",
    pk3_btn:"پروفیشنل منتخب کریں",
    pk3_f1:"بیسک کی سب چیزیں",
    pk3_f2:"ایڈوانسڈ خطرہ پکڑنا",
    pk3_f3:"نیٹ ورک مانیٹرنگ",
    pk3_f4:"فائل انٹیگریٹی مانیٹرنگ",
    pk3_f5:"خطرات کی معلومات",
    pk3_f6:"واقعات کا انتظام",
    pk3_f7:"کمپلائنس مانیٹرنگ",
    pk3_f8:"ماہانہ سیکیورٹی آڈٹ",
    pk3_f9:"مخصوص کسٹمر سپورٹ",
    pk4_name:"انٹرپرائز پیکیج",
    pk4_sub:"مینیجڈ SOC",
    pk4_per:"فی مہینہ",
    pk4_btn:"انٹرپرائز منتخب کریں",
    pk4_f1:"پروفیشنل کی سب چیزیں",
    pk4_f2:"ہوسٹڈ سیکیورٹی انفراسٹرکچر",
    pk4_f3:"محفوظ نیٹ ورک کنیکٹیویٹی",
    pk4_f4:"مخصوص یا مقرر SOC تجزیہ کار",
    pk4_f5:"24/7 سیکیورٹی مانیٹرنگ",
    pk4_f6:"واقعات کی تحقیقات",
    pk4_f7:"واقعے کے جواب میں مدد",
    pk4_f8:"ضرورت کے مطابق سیکیورٹی حل",
    pk4_f9:"تفصیلی سیکیورٹی رپورٹس",
    pk4_f10:"SOC ٹیم سے مشورہ",
    pk5_name:"ری ایکٹو پیکیج",
    pk5_sub:"ایمرجنسی سیکیورٹی رسپانس",
    pk5_per:"فی واقعہ سے شروع",
    pk5_btn:"ایمرجنسی مدد لیں",
    pk5_note:"گاہک تب ادائیگی کرتے ہیں جب سیکیورٹی واقعہ ہو، مسلسل مانیٹرنگ کی سبسکرپشن کے بجائے۔",
    pk5_f1:"ایمرجنسی سیکیورٹی مشورہ",
    pk5_f2:"رپورٹ شدہ حملوں کی تحقیقات",
    pk5_f3:"مالویئر کی تحقیقات",
    pk5_f4:"غیر مجاز رسائی کی تحقیقات",
    pk5_f5:"واقعہ روکنے میں مدد",
    pk5_f6:"بحالی کی رہنمائی",
    pk5_f7:"واقعے کے بعد سیکیورٹی رپورٹ",
    pk6_name:"ری ایکٹو سے پرو ایکٹو پیکیج",
    pk6_sub:"بحالی اور حفاظت",
    pk6_per:"ایک بار سیٹ اپ $250 سے شروع، پھر ماہانہ $299 سے شروع",
    pk6_btn:"بحالی شروع کریں",
    pk6_f1:"ابتدائی سیکیورٹی جانچ",
    pk6_f2:"موجودہ حملوں کی تحقیقات",
    pk6_f3:"متاثرہ سسٹمز کی شناخت",
    pk6_f4:"خطرہ روکنے میں مدد",
    pk6_f5:"واقعے کے بعد سیکیورٹی آڈٹ",
    pk6_f6:"کمزوریوں کی شناخت",
    pk6_f7:"سیکیورٹی انفراسٹرکچر سیٹ اپ",
    pk6_f8:"مسلسل SOC مانیٹرنگ",
    pk6_f9:"SOC تجزیہ کار کی مدد",
    pk6_f10:"ماہانہ سیکیورٹی رپورٹس",
    faq_eyebrow:"سوالات", faq_h2:"مالکان ہم سے یہ پوچھتے ہیں۔",
    q1:"میں ٹیکنیکل نہیں ہوں۔ کیا میں SafeNest استعمال کر سکتا ہوں؟", a1:"جی ہاں۔ سوال آسان الفاظ میں ہیں، اردو یا انگریزی میں۔ ہر قدم صاف بتاتا ہے کہ کیا کرنا ہے، ایک وقت میں ایک قدم۔",
    q2:"اکاؤنٹ کون بنائے، میں یا میرا عملہ؟", a2:"کمپنی ایک اکاؤنٹ بناتی ہے۔ مالک یا مینیجر اسے چلاتا ہے۔ عملے کی ڈیوائس اور صارف ڈیش بورڈ کے اندر نظر آتے ہیں۔",
    q3:"اسکور کا کیا مطلب ہے؟", a3:"اسکور 100 میں سے ہوتا ہے۔ زیادہ مطلب زیادہ محفوظ۔ 50 سے کم پر فوری کام چاہیے۔ 50 سے 75 بہتری ہے۔ 75 سے اوپر چھوٹے کاروبار کے لیے مضبوط بنیاد ہے۔",
    q4:"دوبارہ کب جانچوں؟", a4:"زیادہ تر چھوٹے کاروباروں کے لیے ہر مہینہ اچھا ہے۔ SafeNest تاریخ مقرر کرنے دیتا ہے اور وقت پر یاد دلاتا ہے۔",
    q5:"کیا میرے کاروبار کا ڈیٹا آپ کے پاس محفوظ ہے؟", a5:"یہ کلاس ڈیمو ڈیٹا صرف آپ کے اپنے براؤزر میں رکھتا ہے۔ اصل لانچ میں محفوظ سرور، مضبوط لاگ ان اور صاف پرائیویسی اصول ہوں گے۔ کوئی کاروبار ادائیگی کرے، اس سے پہلے ہم یہ صاف بتائیں گے۔",
    fin_eyebrow:"آج شروع کریں", fin_h2a:"مفت ٹرائل سے شروع کریں۔", fin_h2b:"آج رات شروع کریں۔",
    st1:"اسکور، 100 میں سے", st2:"سیکیورٹی جانچیں", st3:"زبانیں، اردو + انگریزی", st4:"طلبہ بنا رہے ہیں",
    cf_h:"ڈیمو مانگیں یا پیکیج منتخب کریں", cf_name:"آپ کا نام", cf_company:"کمپنی کا نام",
    cf_email:"ای میل", cf_phone:"فون (اختیاری)", cf_msg:"آپ کا کاروبار کیا کرتا ہے؟", cf_btn:"درخواست بھیجیں",
    foot_note:"پاکستان کے چھوٹے کاروباروں کے لیے آسان سائبر سیکیورٹی۔ اردو اور انگریزی۔",
    foot_explore:"دیکھیں", foot_project:"پروجیکٹ", foot_mentor:"رہنما: سر فہد ارشاد",
    foot_legal:"کلاس ڈیمو کے لیے یونیورسٹی پروٹوٹائپ۔",
    a11y_pause:"حرکت روکیں", a11y_resume:"حرکت جاری کریں", a11y_text:"بڑا متن", a11y_text_off:"عام متن",
    menu_manifesto:"SafeNest کیوں", menu_faq:"سوالات", menu_prefs:"ترجیحات",
    menu_lang:"زبان", menu_theme:"ڈارک موڈ", pref_on:"آن", pref_off:"آف",
    promo_a:"مفت ٹرائل", promo_b:"آپ کا اسکور، کل 100",
    works_h2a:"پروڈکٹ،", works_h2b:"اسکرین بہ اسکرین",
    w1_h:"آپ کا اسکور، ایک نظر میں", w1_meta:"اسکور · زیادہ خطرات · کھلے الرٹ",
    w1_seals:"اسکور، خطرات اور الرٹ ایک اسکرین پر", w2_seals:"پرانا اسکور نئے اسکور کے ساتھ",
    w3_h:"مشکوک سرگرمی چھپ نہیں سکتی", w3_meta:"ناکام لاگ ان · رات کی رسائی · نامعلوم ڈیوائس",
    w3_seals:"وہ الرٹ جن پر اسی دن عمل ہو", w3_link:"الرٹ دیکھیں",
    w4_eye:"اردو اور انگریزی", w4_h:"آپ کی زبان، آپ کا ڈیش بورڈ",
    w4_meta:"اردو · انگریزی · آسان الفاظ",
    w4_p:"ایک ٹیپ سے پورا ڈیش بورڈ اردو میں کریں۔ سوال، خطرات اور قدم سب بدل جاتے ہیں۔ کسی بھی زبان میں مشکل الفاظ نہیں۔",
    w4_seals:"دو زبانیں، ایک صاف اسکور",
    manifesto_eyebrow:"SafeNest کیوں",
    m1_h:"ایک کاروبار۔ ایک اسکور۔",
    m1_p:"ہیکر صرف بڑی کمپنیوں پر حملہ نہیں کرتے۔ ہر کاروبار کو ایک صاف نمبر ملتا ہے، تاکہ مالک کو پتا ہو وہ کہاں کھڑا ہے۔",
    m2_h:"خطرناک چیز پہلے ٹھیک کریں۔",
    m2_p:"کمزور پاس ورڈ والی چھوٹی دکان آسان ہدف ہے۔ زیادہ خطرات پہلے، چھوٹی چیزیں بعد میں۔ لمبی ڈراؤنی فہرست نہیں۔",
    m3_h:"آسان الفاظ۔ کوئی خوف نہیں۔",
    m3_p:"سیکیورٹی سمجھنا آسان ہونا چاہیے۔ اردو یا انگریزی، ہر قدم صاف بتاتا ہے کہ کیا کرنا ہے۔",
    m4_h:"آپ کا گھونسلا۔", m4_h2:"اسے محفوظ رکھیں۔",
    m4_p:"ہر مہینے دوبارہ جانچیں۔ اسکور بڑھتا دیکھیں۔ آپ کا کاروبار، گھونسلے کی طرح محفوظ۔",
    who_p1a:"دکانیں، کلینک، اسکول، چھوٹے دفتر اور آن لائن بیچنے والے",
    who_p1b:"سب اب گاہکوں کا ڈیٹا رکھتے ہیں۔ فون نمبر، ادائیگی کی تفصیل اور عملے کے اکاؤنٹ چند کمپیوٹروں اور فونوں پر ہوتے ہیں۔",
    who_p2a:"ایک کمزور پاس ورڈ یا ایک جعلی ای میل",
    who_p2b:"پورا کاروبار روک سکتی ہے۔ SafeNest مالک کو کمزوریاں پہلے، آسان الفاظ میں، دکھاتا ہے۔",
    s1_pa:"سوال آپ کے کاروبار کی قسم، سائز اور روز کے ڈیجیٹل کام کے حساب سے ہوتے ہیں۔",
    s1_pb:"اسکور 100 میں سے ملتا ہے اور خطرات زیادہ، درمیانے اور کم میں بٹے ہوتے ہیں۔",
    s2_pa:"ہر صارف اور ڈیوائس کو دیکھیں",
    s2_pb:"جو آپ کے نیٹ ورک سے جڑی ہے، کون آن لائن ہے اور کون سی ڈیوائس نامعلوم لگتی ہے۔",
    s3_pa:"بار بار ناکام لاگ ان یا رات کی رسائی",
    s3_pb:"پر فوراً الرٹ آتا ہے۔ SafeNest ہر لاگ ان اور رسائی کی درخواست ریکارڈ کرتا ہے۔",
    s4_pa:"الرٹ کو واقعہ بنائیں،",
    s4_pb:"کسی تجزیہ کار کو دیں، نوٹ لکھیں، اور حل ہونے تک نظر رکھیں۔",
    s5_pa:"خطرناک آئی پی ایڈریس، جعلی ڈومین",
    s5_pb:"اور عام حملوں کے طریقے، ہر ایک کے ساتھ آسان مشورہ۔",
    s6_pa:"مقررہ تاریخ پر دوبارہ جانچیں",
    s6_pb:"اور نیا اسکور پرانے سے ملائیں، اردو یا انگریزی میں۔",
    foot_photo:"ہاتھوں کی تصویر: cottonbro studio، Pexels۔",
    auth_eyebrow:"کمپنی اکاؤنٹ", auth_login_h:"خوش آمدید",
    auth_login_sub:"ڈیش بورڈ کھولنے کے لیے کمپنی ای میل سے لاگ ان کریں۔",
    auth_signup_h:"اپنی کمپنی کا اکاؤنٹ بنائیں",
    auth_signup_sub:"پورے کاروبار کے لیے ایک اکاؤنٹ۔ پھر ہمیں اپنے کاروبار کے بارے میں بتائیں۔",
    auth_signup:"اکاؤنٹ بنائیں", auth_or:"یا",
    auth_demo:"ڈیمو اکاؤنٹ کھولیں (پریزنٹیشن کے لیے)",
    auth_note:"ڈیمو کمپنی: نور ٹریڈرز، لاہور۔ نمونہ ڈیٹا، صاف لکھا ہوا۔ کچھ بھی اس براؤزر سے باہر نہیں جاتا۔",
    auth_back:"ہوم پیج پر واپس",
    f_company:"کمپنی کا نام", f_email:"کمپنی ای میل", f_password:"پاس ورڈ",
    f_pw_hint:"کم از کم 8 حروف۔ وہ پاس ورڈ استعمال کریں جو کہیں اور نہیں کرتے۔",
    show:"دکھائیں", hide:"چھپائیں",
    d_overview:"جائزہ", d_assessment:"جانچ", d_plan:"پلان اور پیش رفت", d_network:"نیٹ ورک صارف",
    d_logs:"لاگز اور الرٹ", d_incidents:"واقعات", d_threats:"خطرات کی معلومات",
    d_scoreboard:"تجزیہ کار اسکور بورڈ", d_profile:"پروفائل اور سیٹنگز", d_help:"مدد اور سپورٹ",
    d_home:"ہوم پیج دیکھیں", d_logout:"لاگ آؤٹ", d_search:"صارف، لاگز، واقعات تلاش کریں...",
    df_all:"تمام تاریخیں", df_today:"آج", df_7:"آخری 7 دن", df_30:"آخری 30 دن",
    d_refresh:"تازہ کریں", d_full:"فل اسکرین", d_notif:"اطلاعات", d_mark_read:"سب پڑھی ہوئی کریں",
    high:"زیادہ", medium:"درمیانہ", low:"کم",
    save:"محفوظ کریں", cancel:"منسوخ", export_csv:"CSV نکالیں", add:"شامل کریں", search_none:"آپ کی تلاش یا تاریخ سے کچھ نہیں ملا۔",
    lb_view:"دیکھیں", lb_close:"بند کریں", lb_prev:"پچھلی اسکرین", lb_next:"اگلی اسکرین",
    menu_basics:"سائبر کی بنیادی باتیں",
    menu_expertise:"ہماری مہارت",
    menu_financials:"مالی منصوبہ",
    basics_eyebrow:"سائبر کی بنیادی باتیں",
    basics_h2:"بنیادی الفاظ، آسان الفاظ میں۔",
    basics_intro:"سر نے سائبر کی بنیادی باتیں مانگیں۔ یہ وہی ہیں، جس طرح ہم دکان کے مالک کو سمجھاتے ہیں۔ کوئی مشکل لفظ نہیں۔",
    basic1_t:"SOC",
    basic1_p:"سیکیورٹی آپریشنز سینٹر۔ نگرانی والا کمرہ۔ لوگ اور اسکرینیں جو سارا دن کمپنی کی سیکیورٹی دیکھتے ہیں، جیسے کمپیوٹروں کے لیے گارڈ روم۔",
    basic2_t:"SIEM",
    basic2_p:"وہ سافٹ ویئر جو ہر کمپیوٹر کے لاگز اکٹھے کر کے ایک جگہ رکھتا ہے، تاکہ کچھ چھوٹ نہ جائے۔",
    basic3_t:"Alert",
    basic3_p:"انتباہ کی گھنٹی۔ کچھ عجیب لگتا ہے، مثلاً رات کو پانچ غلط پاس ورڈ۔ ایک انسان اسے چیک کرتا ہے۔",
    basic4_t:"Incident",
    basic4_p:"اصل مسئلہ جس پر کام کرنا پڑے۔ الرٹ اس وقت واقعہ بنتا ہے جب تصدیق ہو جائے کہ کچھ غلط ہے۔",
    basic5_t:"Vulnerability",
    basic5_p:"کمزور جگہ۔ پرانا سافٹ ویئر، کمزور پاس ورڈ، یا کھلا دروازہ جسے ہیکر استعمال کر سکے۔",
    basic6_t:"Endpoint",
    basic6_p:"ہر جڑنے والا آلہ: دفتر کے کمپیوٹر، لیپ ٹاپ، فون، اور دکان کی کاؤنٹر مشین۔",
    flow_h:"SafeNest کیسے کام کرتا ہے، قدم بہ قدم",
    flow1_t:"اکٹھا کریں",
    flow1_p:"آلے اور لاگ ان اپنے لاگز ایک ڈیش بورڈ پر بھیجتے ہیں۔",
    flow2_t:"پکڑیں",
    flow2_p:"قواعد عجیب سرگرمی پکڑ کر الرٹ اٹھاتے ہیں۔",
    flow3_t:"چیک کریں",
    flow3_p:"تجزیہ کار چیک کرتا ہے: اصل خطرہ ہے یا جھوٹا الرٹ؟",
    flow4_t:"جواب دیں",
    flow4_p:"اصل مسئلے واقعہ بنتے ہیں، ذمہ دار اور نوٹس کے ساتھ۔",
    flow5_t:"بہتر کریں",
    flow5_p:"ٹھیک کرنے کے قدم اسکور بڑھاتے ہیں۔ اگلے مہینے پھر جانچیں۔",
    spec_eyebrow:"مہارت کے شعبے",
    spec_h2:"SafeNest کن شعبوں میں مہارت رکھتا ہے۔",
    spec_intro:"سیکیورٹی کے پندرہ شعبے۔ چھوٹے کاروبار کو یہ سب ایک سبسکرپشن میں ملتے ہیں، پندرہ ماہر رکھنے کے بجائے۔",
    spec1_t:"SOC Operations",
    spec1_p:"ایک کنٹرول روم سے سارا دن سیکیورٹی کی نگرانی۔",
    spec2_t:"SIEM Solutions",
    spec2_p:"ہر لاگ ایک جگہ اکٹھا کرنا اور تیزی سے تلاش کرنا۔",
    spec3_t:"Threat Intelligence",
    spec3_p:"خطرناک آئی پی، جعلی ڈومین اور نئے حملے پہلے سے جاننا۔",
    spec4_t:"Incident Response",
    spec4_p:"کچھ غلط ہو تو تیزی اور ترتیب سے کام کرنا۔",
    spec5_t:"Vulnerability Management",
    spec5_p:"کمزور جگہیں ڈھونڈنا اور سب سے بری پہلے ٹھیک کرنا۔",
    spec6_t:"Cloud Security",
    spec6_p:"آن لائن فائلیں، ای میل اور ایپس محفوظ رکھنا۔",
    spec7_t:"Network Security",
    spec7_p:"دفتر کے نیٹ ورک اور اس میں داخلے کی حفاظت۔",
    spec8_t:"Endpoint Security",
    spec8_p:"ہر کمپیوٹر، لیپ ٹاپ اور فون کی حفاظت۔",
    spec9_t:"Penetration Testing",
    spec9_p:"اجازت کے ساتھ ہیکر کی طرح دفاع آزمانا۔",
    spec10_t:"Compliance & Security Auditing",
    spec10_p:"کاروبار کو سیکیورٹی قواعد اور معیار پر جانچنا۔",
    spec11_t:"Digital Forensics",
    spec11_p:"حملے کے بعد ثبوت ڈھونڈنا: کیا ہوا اور کب ہوا۔",
    spec12_t:"Managed Detection & Response (MDR)",
    spec12_p:"ہم خطرہ پکڑتے ہیں اور آپ کے لیے جواب بھی دیتے ہیں۔",
    spec13_t:"Automated Threat Detection",
    spec13_p:"قواعد اور سافٹ ویئر جو سیکنڈوں میں حملہ پکڑتے ہیں۔",
    spec14_t:"Malware Analysis",
    spec14_p:"نقصان دہ سافٹ ویئر کو محفوظ طریقے سے کھول کر سمجھنا۔",
    spec15_t:"Security Infrastructure Management",
    spec15_p:"فائر وال اور سیکیورٹی ٹولز لگانا اور چلانا۔",
    cert_eyebrow:"سرٹیفیکیشنز",
    cert_h2:"سرٹیفائیڈ لوگ۔ سرٹیفائیڈ کمپنی۔",
    cert_intro:"ایماندار منصوبہ: یہ وہ سرٹیفکیٹ ہیں جن کی طرف ہماری ٹیم بڑھ رہی ہے، اور کمپنی کے سرٹیفکیٹ جو SafeNest حاصل کرے گا۔ حاصل کرنے سے پہلے دعویٰ نہیں کرتے۔",
    cert_pro_h:"پیشہ ورانہ سرٹیفیکیشنز: ہماری ٹیم کا منصوبہ",
    cert_pro_note:"وہ سرٹیفکیٹ جو ہمارے تجزیہ کار حاصل کرنا چاہتے ہیں، ترتیب سے۔ پہلے Security+، پھر بڑے سرٹیفکیٹ جیسے ٹیم بڑھے۔",
    certp1_t:"CompTIA Security+",
    certp1_p:"بنیادی سائبر سیکیورٹی علم اور سیکیورٹی آپریشنز۔",
    certp2_t:"CompTIA CySA+",
    certp2_p:"خطرہ پکڑنا، سیکیورٹی تجزیہ اور واقعے کا جواب۔",
    certp3_t:"CEH",
    certp3_p:"اخلاقی ہیکنگ اور کمزوریوں کی جانچ۔",
    certp4_t:"GCIH",
    certp4_p:"واقعے کو سنبھالنا اور سائبر حملے کی تفتیش۔",
    certp5_t:"CISSP",
    certp5_p:"اعلیٰ معلوماتی سیکیورٹی اور سیکیورٹی انتظام۔",
    certp6_t:"CISM",
    certp6_p:"معلوماتی سیکیورٹی کا انتظام اور نگرانی۔",
    cert_org_h:"ادارے کی سرٹیفیکیشنز: کمپنی کا منصوبہ",
    cert_org_note:"یہ کمپنی کی سطح کی کامیابیاں ہیں، ملازموں کے سرٹیفکیٹ نہیں۔ SafeNest بڑھتے ہوئے یہ حاصل کرے گا۔",
    certo1_t:"ISO/IEC 27001",
    certo1_p:"معلوماتی سیکیورٹی کا انتظام۔ ڈیٹا محفوظ رکھنے کا مرکزی معیار۔",
    certo2_t:"SOC 2 Type II",
    certo2_p:"سیکیورٹی اور دیگر کنٹرولز پر آزاد تصدیق۔",
    certo3_t:"ISO 9001",
    certo3_p:"معیار کا انتظام۔ ہر بار ایک جیسی اچھی سروس۔",
    certo4_t:"ISO/IEC 20000-1",
    certo4_p:"آئی ٹی سروس کا انتظام۔ آئی ٹی خدمات منظم طریقے سے چلانا۔",
    cert_tag_roadmap:"منصوبے کا ہدف",
    fw_eyebrow:"سیکیورٹی معیار اور فریم ورک",
    fw_h2:"عالمی معیار پر بنایا گیا۔",
    fw_intro:"ہم اپنے قواعد نہیں بناتے۔ SafeNest وہی فریم ورک استعمال کرتا ہے جو بڑی کمپنیاں کرتی ہیں، آسان الفاظ میں۔",
    fw_what:"یہ کیا ہے",
    fw_use:"SafeNest اسے کیسے استعمال کرتا ہے",
    fw1_t:"ISO 27001",
    fw1_what:"معلوماتی سیکیورٹی کے انتظام کا عالمی معیار۔",
    fw1_use:"ہماری جانچ کے سوال اور ٹھیک کرنے کا پلان اسی کے شعبوں پر چلتے ہیں۔",
    fw2_t:"NIST CSF",
    fw2_what:"آسان فریم ورک: پہچانو، بچاؤ، پکڑو، جواب دو، بحال کرو۔",
    fw2_use:"ہمارے طریقے کے قدم اور اسکور کے شعبے انہی پانچ کاموں پر ہیں۔",
    fw3_t:"CIS Controls",
    fw3_what:"سب سے اہم سیکیورٹی کاموں کی عملی چیک لسٹ۔",
    fw3_use:"زیادہ خطرے والے حل اسی کے اہم کنٹرولز سے آتے ہیں: پاس ورڈ، اپڈیٹ، بیک اپ۔",
    fw4_t:"MITRE ATT&CK",
    fw4_what:"اصل ہیکر کیسے حملہ کرتے ہیں، قدم بہ قدم نقشہ۔",
    fw4_use:"ہمارے الرٹ اور خطرات کی معلومات حملے کا طریقہ بتاتے ہیں، تاکہ مالک سمجھے۔",
    fw5_t:"ISO 27035",
    fw5_what:"سیکیورٹی واقعات کو درست سنبھالنے کا معیار۔",
    fw5_use:"ہمارا واقعے کا بہاؤ: اطلاع، جانچ، جواب، سیکھنا، بند کرنا۔",
    stats_eyebrow:"کمپنی کے اعداد اور اہداف",
    stats_h2:"وہ اعداد جن پر ہمیں جانچا جائے گا۔",
    stats_note:"اہداف اور گنجائش، مثالی۔ یہ ہمارے مقصد ہیں، پچھلی کامیابیاں نہیں۔",
    stat1_n:"99.9%",
    stat1_l:"پلیٹ فارم اپ ٹائم کا ہدف",
    stat2_n:"24/7",
    stat2_l:"نگرانی کی دستیابی",
    stat3_n:"15 min",
    stat3_l:"الرٹ کی پہلی تصدیق کا ہدف",
    stat4_n:"100+",
    stat4_l:"نگرانی والے آلات کی گنجائش",
    measure_h:"ہم ہر مہینے کیا ناپتے ہیں",
    measure_intro:"جو ناپ نہیں سکتے، وہ بہتر نہیں کر سکتے۔ یہ بارہ اعداد ہمارے اپنے ڈیش بورڈ پر ہوں گے۔",
    measure1:"کاروبار جن کی حفاظت کی",
    measure2:"نگرانی والے آلات",
    measure3:"پروسیس شدہ سیکیورٹی واقعات",
    measure4:"تفتیش شدہ واقعات",
    measure5:"پکڑنے کا اوسط وقت (MTTD)",
    measure6:"جواب کا اوسط وقت (MTTR)",
    measure7:"نگرانی کا اپ ٹائم",
    measure8:"ملی ہوئی کمزوریاں",
    measure9:"کیے گئے سیکیورٹی آڈٹ",
    measure10:"گاہک کی تسلی کی شرح",
    measure11:"SLA کے اندر حل شدہ واقعات %",
    measure12:"سرٹیفائیڈ سائبر ماہرین",
    fin_eyebrow:"مالی منصوبہ · بزنس ماڈل",
    fin_h2:"اصل SOC قیمتیں۔ ہر مہینے آمدنی۔ کم خرچ۔",
    fin_intro:"مثالی منصوبہ، حساب کے ساتھ۔ پیکیج قیمتیں اوپر والی ہیں۔ نیچے ہر عدد چیک کیا جا سکتا ہے۔",
    fin_model_h:"پیسہ کیسے آتا ہے",
    finm1_t:"مفت ٹرائل، $0",
    finm1_p:"کاروبار بغیر خطرے کے SOC ڈیش بورڈ اور نمونہ مانیٹرنگ دیکھتے ہیں، پھر اپ گریڈ کرتے ہیں۔",
    finm2_t:"بیسک $149 · پروفیشنل $299",
    finm2_p:"زیادہ تر کمپنیوں کے لیے ماہانہ مانیٹرنگ۔ پروفیشنل میں ایڈوانسڈ ڈیٹیکشن اور آڈٹ شامل ہیں۔",
    finm3_t:"انٹرپرائز، $799 ماہانہ",
    finm3_p:"بڑی کمپنیوں کے لیے ہوسٹڈ انفراسٹرکچر اور مقرر تجزیہ کار کے ساتھ مینیجڈ SOC۔",
    finm4_t:"ری ایکٹو + سیٹ اپ، اضافی",
    finm4_p:"فی واقعہ $150 سے ایمرجنسی رسپانس اور $250 سے بحالی سیٹ اپ اضافی آمدنی ہے، نیچے شامل نہیں۔",
    fin_table_h:"آمدنی کے منظر (مثالی)",
    fin_mix:"فرض کیا گیا سبسکرپشن تناسب: 50% بیسک ($149)، 35% پروفیشنل ($299)، 15% انٹرپرائز ($799)۔ فی کمپنی اوسط آمدنی = $299 ماہانہ۔",
    fin_th_companies:"کمپنیاں",
    fin_th_mix:"تناسب (بیسک / پرو / انٹرپرائز)",
    fin_th_month:"آمدنی / مہینہ",
    fin_th_year:"آمدنی / سال",
    fin_th_profit:"خرچ کے بعد منافع / مہینہ",
    fin_cost_h:"ماہانہ خرچ، کم رکھا گیا",
    finc1_t:"ہوسٹنگ اور انفراسٹرکچر",
    finc1_a:"$400",
    finc2_t:"سیکیورٹی ٹولز اور SIEM",
    finc2_a:"$600",
    finc3_t:"جز وقتی SOC تجزیہ کار",
    finc3_a:"$1,500",
    finc4_t:"مقررہ خرچ کل",
    finc4_a:"$2,500 / مہینہ",
    finc5_t:"فی کمپنی خرچ (مدد + ٹولز)",
    finc5_a:"$40 / کمپنی",
    fin_be_h:"برابری کا نقطہ اور منافع کی شرح",
    finb1_t:"مجموعی منافع",
    finb1_p:"($299 − $40) ÷ $299 = فی کمپنی 87% مجموعی مارجن۔",
    finb2_t:"برابری کا نقطہ",
    finb2_p:"$2,500 مقررہ خرچ ÷ فی کمپنی $259 = 9.65، یعنی 10 ادائیگی والی کمپنیاں سارا خرچ پورا کرتی ہیں۔",
    finb3_t:"یہ کیوں کام کرتا ہے",
    finb3_p:"سبسکرپشن ہر مہینے آتی ہے اور انفراسٹرکچر خرچ تقریباً ثابت رہتا ہے، اس لیے بریک ایون کے بعد منافع تیزی سے بڑھتا ہے۔",
    fin_note:"کلاس کے لیے مثالی منصوبہ۔ ری ایکٹو واقعہ فیس ($150 سے شروع) اور بحالی سیٹ اپ فیس ($250 سے شروع) ان سبسکرپشن مناظر کے علاوہ اضافی آمدنی ہے۔"
  }
};

/* Dashboard-only strings, kept separate so the landing dictionary stays readable. */
const D = {
  en:{
    overview_h:"Overview", overview_p:"Your security at a glance. Fix high risks first, then work down the list.",
    score_title:"Security score", score_sub:"From your latest assessment",
    no_assessment:"No assessment yet. Answer the questions and your score will appear here.",
    start_assessment:"Start assessment", retake:"Check again",
    verdict_low:"Needs urgent work", verdict_mid:"Improving, keep going", verdict_high:"Strong base, stay alert",
    verdict_low_p:"Fix the high risks this week. Start with passwords and two-step verification.",
    verdict_mid_p:"Good progress. Work through the plan and check again on your set date.",
    verdict_high_p:"Well done. Keep watching logs and alerts, and check again every month.",
    risks_title:"Top risks", risks_sub:"Sorted by priority, dangerous first",
    no_risks:"No open risks from your last assessment. Keep it that way.",
    alerts_title:"Open alerts", alerts_sub:"Suspicious activity that needs a look",
    no_alerts:"No open alerts right now.",
    network_title:"Network now", network_sub:"Users and devices connected to your company",
    progress_title:"Score progress", progress_sub:"Previous scores next to your current score",
    plan_title:"Improvement plan", plan_sub:"Tick each step when it is done",
    plan_done_of:"steps done", view_plan:"Open full plan",
    kpi_score:"Security score", kpi_high:"High risks", kpi_alerts:"Open alerts", kpi_online:"Devices online",
    customize:"Customize dashboard", customize_sub:"Choose which boxes show on the overview. Saved for your account.",
    w_score:"Score box", w_risks:"Top risks box", w_alerts:"Open alerts box",
    w_network:"Network box", w_progress:"Progress chart", w_plan:"Plan progress box",
    activity_title:"Activity history", activity_sub:"What you and your team did in SafeNest",
    assessment_h:"Security assessment",
    assessment_p:"Questions fit your business type, size, and daily digital work. Answer honestly. Nobody is judging, the score is for you.",
    business_h:"About your business", business_sub:"This shapes your questions. Change it any time and the assessment updates.",
    biz_type:"Business type", biz_size:"Team size", biz_city:"City", biz_activities:"What do you do digitally?",
    type_retail:"Retail shop", type_clinic:"Clinic or health", type_school:"School or training",
    type_office:"Office or services", type_online:"Online store or seller", type_restaurant:"Restaurant or food", type_other:"Other",
    act_website:"Business website", act_website_s:"Customers visit your site",
    act_payments:"Online payments", act_payments_s:"Card, bank, or wallet payments",
    act_customerData:"Customer data", act_customerData_s:"Names, numbers, orders, records",
    act_staffDevices:"Staff computers and phones", act_staffDevices_s:"Team devices with company accounts",
    act_cloud:"Cloud tools", act_cloud_s:"Google Drive, email, accounting apps",
    act_wifi:"Office Wi-Fi for guests", act_wifi_s:"Customers or visitors use your Wi-Fi",
    act_social:"Social media selling", act_social_s:"Facebook, Instagram, or WhatsApp orders",
    save_business:"Save business details", questions_h:"Your questions",
    questions_sub:"Yes means fully done. Partly means started or done for some people. No means not done yet.",
    yes:"Yes", partly:"Partly", no:"No",
    submit_assessment:"See my score", answer_all:"Please answer every question first. Unanswered questions are marked.",
    result_h:"Your result", result_score:"Your score is",
    risks_h:"Your risks, in priority order", plan_h:"Your step-by-step plan",
    plan_p:"Do high risk steps first. Tick steps off as you finish them. Then check again and watch the score move.",
    progress_h:"Progress tracker", progress_p:"Every assessment is saved. Compare your previous score with your current score.",
    prev_score:"Previous", curr_score:"Current", change:"Change",
    schedule_h:"Scheduled reassessment", schedule_p:"Pick a date. SafeNest will remind you here and in notifications when it is due.",
    next_date:"Next check date", save_date:"Save date", date_saved:"Reminder date saved.",
    reminder_due:"Your reassessment is due. Take ten minutes and check again.",
    reminder_soon:"Your reassessment is coming up on",
    network_h:"Network users and devices", network_p:"Everyone and every device connected to your company network. Block anything you do not recognize.",
    th_user:"User", th_device:"Device", th_ip:"IP address", th_status:"Status", th_last:"Last seen", th_note:"Note", th_action:"Action",
    online:"Online", offline:"Offline", blocked:"Blocked", block:"Block", unblock:"Unblock",
    logs_h:"System logs and alerts", logs_p:"Logins and access requests across your network. SafeNest watches these and raises alerts for suspicious activity.",
    alerts_h:"Suspicious activity alerts", th_time:"Time", th_event:"Event", th_result:"Result",
    ev_success:"Successful login", ev_failed:"Failed login", ev_access:"Access request",
    res_ok:"Allowed", res_denied:"Denied", res_pending:"Waiting",
    alert_new:"New", alert_acknowledged:"Acknowledged", alert_resolved:"Resolved",
    make_incident:"Make incident", acknowledge:"Acknowledge", resolve:"Resolve", reopen:"Reopen",
    incidents_h:"Incident management", incidents_p:"Assign each incident to an analyst, add notes while you investigate, and update the status until it is resolved.",
    new_incident:"New incident", inc_title:"Incident title", inc_priority:"Priority", inc_assign:"Assign to",
    th_incident:"Incident", th_priority:"Priority", th_assigned:"Assigned to", th_created:"Created",
    st_open:"Open", st_investigating:"Investigating", st_resolved:"Resolved",
    notes:"Notes", add_note:"Add note", note_ph:"Write what you found or did...",
    threats_h:"Threat intelligence", threats_p:"Dangerous IP addresses, fake domains, and attack methods seen against small businesses. Block what you can, teach your team the rest.",
    th_threat:"Threat", th_kind:"Type", th_severity:"Severity", th_advice:"What to do", th_seen:"Last seen",
    kind_ip:"IP address", kind_domain:"Domain", kind_method:"Attack method",
    scoreboard_h:"SOC analyst scoreboard", scoreboard_p:"Analyst performance from real incident work: assigned, resolved, still open, and points for finished work.",
    th_analyst:"Analyst", th_assigned2:"Assigned", th_resolved2:"Resolved", th_open2:"Still open", th_points:"Points",
    profile_h:"Profile and settings", profile_p:"Your company account, picture, password, and dashboard settings.",
    company_name:"Company name", email_label:"Company email", save_profile:"Save profile",
    pic_h:"Profile picture", pic_sub:"Upload your company logo or a photo. It stays in this browser.",
    pic_upload:"Upload picture", change_pw_h:"Change password",
    current_pw:"Current password", new_pw:"New password", confirm_pw:"Repeat new password",
    change_pw_btn:"Change password",
    settings_h:"Settings", language:"Language", theme:"Dark mode", theme_s:"Navy night version of SafeNest",
    timeout:"Automatic session timeout", timeout_s:"Log out after this much inactivity",
    timeout_never:"Never", minutes:"minutes", minute:"minute",
    fullscreen:"Full-screen mode", fullscreen_s:"Good for presenting in class",
    pause_anim:"Pause animations", big_text:"Larger text",
    reset_h:"Demo data", reset_p:"Reset the sample company data back to the start. Your account stays.",
    reset_btn:"Reset demo data",
    help_h:"Help and support", help_p:"Plain answers first. If you are stuck, our student team replies like humans, not robots.",
    help_contact_h:"Talk to the SafeNest team",
    help_contact_p:"Group G, Innovation Entrepreneurship, UMT Lahore. For the pilot, use the enquiry form on the home page and Jawaria will reply.",
    help_guide_h:"Quick guide",
    guide1:"1. Tell SafeNest about your business on the Assessment page.",
    guide2:"2. Answer the questions and get your score out of 100.",
    guide3:"3. Fix high risks first using the step-by-step plan.",
    guide4:"4. Watch logs and alerts. Turn serious alerts into incidents.",
    guide5:"5. Set a date and check again. Compare old and new scores.",
    help_limits_h:"Honest limits of this prototype",
    help_limits_p:"This class version runs only in your browser with sample monitoring data. It does not really watch your live network yet. The real product needs a secure server, real login protection, and small agents on company devices. We say this plainly because trust is the product.",
    export_logs:"Export logs CSV", export_incidents:"Export incidents CSV", export_assessment:"Export assessment CSV",
    refreshed:"Refreshed. New activity checked for suspicious patterns.",
    new_alert:"New suspicious activity alert",
    welcome:"Welcome", logged_out:"You are logged out. See you soon.",
    session_timeout_msg:"You were logged out after inactivity. Log in again to continue.",
    demo_on:"Demo account open. This is sample data for presentation.",
    account_made:"Company account created. Now tell us about your business.",
    profile_saved:"Profile saved.", pw_changed:"Password changed. Use the new one next time.",
    business_saved:"Business details saved. Your questions are updated.",
    assessment_saved:"Assessment saved. Here is your score.",
    incident_made:"Incident created and assigned.",
    data_reset:"Demo data reset to the start.",
    enquiry_sent:"Thank you. Your enquiry is saved and our team will reply soon.",
    err_fill:"Please fill every required field.",
    err_email:"Please write a correct email address.",
    err_pw_short:"Password must be at least 8 characters.",
    err_email_used:"An account with this email already exists. Log in instead.",
    err_login:"Email or password is wrong. Check and try again.",
    err_pw_current:"Current password is wrong.",
    err_pw_match:"New passwords do not match.",
    last_seen_now:"Just now", demo_tag:"Demo data", teach_team:"Teach team",
    ago_min:"min ago", ago_hour:"h ago", ago_day:"d ago"
  },
  ur:{
    overview_h:"جائزہ", overview_p:"آپ کی سیکیورٹی ایک نظر میں۔ پہلے زیادہ خطرے ٹھیک کریں، پھر فہرست میں نیچے جائیں۔",
    score_title:"سیکیورٹی اسکور", score_sub:"آپ کی آخری جانچ سے",
    no_assessment:"ابھی کوئی جانچ نہیں۔ سوالوں کے جواب دیں اور اسکور یہاں آئے گا۔",
    start_assessment:"جانچ شروع کریں", retake:"دوبارہ جانچیں",
    verdict_low:"فوری کام چاہیے", verdict_mid:"بہتری ہو رہی ہے، جاری رکھیں", verdict_high:"مضبوط بنیاد، ہوشیار رہیں",
    verdict_low_p:"اس ہفتے زیادہ خطرے ٹھیک کریں۔ پاس ورڈ اور دو مرحلہ تصدیق سے شروع کریں۔",
    verdict_mid_p:"اچھی پیش رفت۔ پلان پر چلیں اور مقررہ تاریخ پر دوبارہ جانچیں۔",
    verdict_high_p:"شاباش۔ لاگز اور الرٹ دیکھتے رہیں، اور ہر مہینے دوبارہ جانچیں۔",
    risks_title:"بڑے خطرات", risks_sub:"ترتیب سے، خطرناک پہلے",
    no_risks:"آخری جانچ سے کوئی کھلا خطرہ نہیں۔ ایسا ہی رکھیں۔",
    alerts_title:"کھلے الرٹ", alerts_sub:"مشکوک سرگرمی جسے دیکھنا چاہیے",
    no_alerts:"اس وقت کوئی کھلا الرٹ نہیں۔",
    network_title:"نیٹ ورک ابھی", network_sub:"آپ کی کمپنی سے جڑے صارف اور ڈیوائس",
    progress_title:"اسکور کی پیش رفت", progress_sub:"پرانے اسکور موجودہ اسکور کے ساتھ",
    plan_title:"بہتری کا پلان", plan_sub:"ہر قدم مکمل ہونے پر نشان لگائیں",
    plan_done_of:"قدم مکمل", view_plan:"پورا پلان کھولیں",
    kpi_score:"سیکیورٹی اسکور", kpi_high:"زیادہ خطرات", kpi_alerts:"کھلے الرٹ", kpi_online:"آن لائن ڈیوائس",
    customize:"ڈیش بورڈ اپنی مرضی سے", customize_sub:"چنیں کہ جائزے پر کون سے خانے دکھیں۔ آپ کے اکاؤنٹ کے لیے محفوظ۔",
    w_score:"اسکور خانہ", w_risks:"بڑے خطرات خانہ", w_alerts:"کھلے الرٹ خانہ",
    w_network:"نیٹ ورک خانہ", w_progress:"پیش رفت چارٹ", w_plan:"پلان پیش رفت خانہ",
    activity_title:"سرگرمی کی تاریخ", activity_sub:"آپ نے اور آپ کی ٹیم نے SafeNest میں کیا کیا",
    assessment_h:"سیکیورٹی جانچ",
    assessment_p:"سوال آپ کے کاروبار کی قسم، سائز اور روز کے ڈیجیٹل کام کے حساب سے ہیں۔ ایمانداری سے جواب دیں۔ اسکور آپ کے لیے ہے۔",
    business_h:"آپ کے کاروبار کے بارے میں", business_sub:"اس سے آپ کے سوال بنتے ہیں۔ کبھی بھی بدلیں، جانچ تازہ ہو جائے گی۔",
    biz_type:"کاروبار کی قسم", biz_size:"ٹیم کا سائز", biz_city:"شہر", biz_activities:"آپ ڈیجیٹل کیا کرتے ہیں؟",
    type_retail:"ریٹیل دکان", type_clinic:"کلینک یا صحت", type_school:"اسکول یا تربیت",
    type_office:"دفتر یا خدمات", type_online:"آن لائن اسٹور یا بیچنے والا", type_restaurant:"ریسٹورنٹ یا کھانا", type_other:"دیگر",
    act_website:"کاروباری ویب سائٹ", act_website_s:"گاہک آپ کی سائٹ پر آتے ہیں",
    act_payments:"آن لائن ادائیگی", act_payments_s:"کارڈ، بینک یا والیٹ ادائیگی",
    act_customerData:"گاہکوں کا ڈیٹا", act_customerData_s:"نام، نمبر، آرڈر، ریکارڈ",
    act_staffDevices:"عملے کے کمپیوٹر اور فون", act_staffDevices_s:"کمپنی اکاؤنٹ والی ٹیم ڈیوائس",
    act_cloud:"کلاؤڈ اوزار", act_cloud_s:"گوگل ڈرائیو، ای میل، اکاؤنٹنگ ایپس",
    act_wifi:"مہمانوں کے لیے دفتر وائی فائی", act_wifi_s:"گاہک یا مہمان آپ کا وائی فائی استعمال کرتے ہیں",
    act_social:"سوشل میڈیا پر فروخت", act_social_s:"فیس بک، انسٹاگرام یا واٹس ایپ آرڈر",
    save_business:"کاروبار کی تفصیل محفوظ کریں", questions_h:"آپ کے سوال",
    questions_sub:"ہاں مطلب مکمل ہو گیا۔ کچھ حد تک مطلب شروع ہوا یا کچھ لوگوں کے لیے ہوا۔ نہیں مطلب ابھی نہیں ہوا۔",
    yes:"ہاں", partly:"کچھ حد تک", no:"نہیں",
    submit_assessment:"میرا اسکور دیکھیں", answer_all:"پہلے ہر سوال کا جواب دیں۔ بغیر جواب سوال نشان زد ہیں۔",
    result_h:"آپ کا نتیجہ", result_score:"آپ کا اسکور ہے",
    risks_h:"آپ کے خطرات، ترتیب سے", plan_h:"آپ کا قدم بہ قدم پلان",
    plan_p:"پہلے زیادہ خطرے کے قدم کریں۔ مکمل قدموں پر نشان لگائیں۔ پھر دوبارہ جانچیں اور اسکور بڑھتا دیکھیں۔",
    progress_h:"پیش رفت دیکھیں", progress_p:"ہر جانچ محفوظ ہوتی ہے۔ پرانا اسکور نئے اسکور سے ملائیں۔",
    prev_score:"پچھلا", curr_score:"موجودہ", change:"فرق",
    schedule_h:"مقررہ دوبارہ جانچ", schedule_p:"تاریخ چنیں۔ وقت آنے پر SafeNest یہاں اور اطلاعات میں یاد دلائے گا۔",
    next_date:"اگلی جانچ کی تاریخ", save_date:"تاریخ محفوظ کریں", date_saved:"یاد دہانی کی تاریخ محفوظ ہو گئی۔",
    reminder_due:"آپ کی دوبارہ جانچ کا وقت آ گیا ہے۔ دس منٹ نکالیں اور دوبارہ جانچیں۔",
    reminder_soon:"آپ کی دوبارہ جانچ آ رہی ہے، تاریخ",
    network_h:"نیٹ ورک صارف اور ڈیوائس", network_p:"آپ کی کمپنی کے نیٹ ورک سے جڑا ہر شخص اور ہر ڈیوائس۔ جسے نہ پہچانیں اسے بلاک کریں۔",
    th_user:"صارف", th_device:"ڈیوائس", th_ip:"آئی پی ایڈریس", th_status:"حالت", th_last:"آخری بار دیکھا", th_note:"نوٹ", th_action:"عمل",
    online:"آن لائن", offline:"آف لائن", blocked:"بلاک", block:"بلاک کریں", unblock:"بلاک کھولیں",
    logs_h:"سسٹم لاگز اور الرٹ", logs_p:"آپ کے نیٹ ورک پر لاگ ان اور رسائی کی درخواستیں۔ SafeNest ان پر نظر رکھتا ہے اور مشکوک سرگرمی پر الرٹ دیتا ہے۔",
    alerts_h:"مشکوک سرگرمی کے الرٹ", th_time:"وقت", th_event:"واقعہ", th_result:"نتیجہ",
    ev_success:"کامیاب لاگ ان", ev_failed:"ناکام لاگ ان", ev_access:"رسائی کی درخواست",
    res_ok:"اجازت ملی", res_denied:"انکار ہوا", res_pending:"انتظار میں",
    alert_new:"نیا", alert_acknowledged:"دیکھ لیا", alert_resolved:"حل ہو گیا",
    make_incident:"واقعہ بنائیں", acknowledge:"دیکھ لیا", resolve:"حل کریں", reopen:"دوبارہ کھولیں",
    incidents_h:"واقعات کا انتظام", incidents_p:"ہر واقعہ کسی تجزیہ کار کو دیں، جانچ کے دوران نوٹ لکھیں، اور حل ہونے تک حالت بدلتے رہیں۔",
    new_incident:"نیا واقعہ", inc_title:"واقعے کا عنوان", inc_priority:"ترجیح", inc_assign:"کس کو دیں",
    th_incident:"واقعہ", th_priority:"ترجیح", th_assigned:"کس کو دیا", th_created:"بنا",
    st_open:"کھلا", st_investigating:"جانچ جاری", st_resolved:"حل ہو گیا",
    notes:"نوٹ", add_note:"نوٹ شامل کریں", note_ph:"لکھیں آپ کو کیا ملا یا آپ نے کیا کیا...",
    threats_h:"خطرات کی معلومات", threats_p:"خطرناک آئی پی ایڈریس، جعلی ڈومین اور چھوٹے کاروباروں پر حملوں کے طریقے۔ جو بلاک ہو سکے کریں، باقی ٹیم کو سکھائیں۔",
    th_threat:"خطرہ", th_kind:"قسم", th_severity:"شدت", th_advice:"کیا کریں", th_seen:"آخری بار دیکھا",
    kind_ip:"آئی پی ایڈریس", kind_domain:"ڈومین", kind_method:"حملے کا طریقہ",
    scoreboard_h:"SOC تجزیہ کار اسکور بورڈ", scoreboard_p:"اصل واقعاتی کام سے تجزیہ کار کی کارکردگی: دیے گئے، حل شدہ، ابھی کھلے، اور مکمل کام کے نمبر۔",
    th_analyst:"تجزیہ کار", th_assigned2:"دیے گئے", th_resolved2:"حل شدہ", th_open2:"ابھی کھلے", th_points:"نمبر",
    profile_h:"پروفائل اور سیٹنگز", profile_p:"آپ کی کمپنی کا اکاؤنٹ، تصویر، پاس ورڈ اور ڈیش بورڈ سیٹنگز۔",
    company_name:"کمپنی کا نام", email_label:"کمپنی ای میل", save_profile:"پروفائل محفوظ کریں",
    pic_h:"پروفائل تصویر", pic_sub:"کمپنی کا لوگو یا تصویر لگائیں۔ یہ اسی براؤزر میں رہتی ہے۔",
    pic_upload:"تصویر لگائیں", change_pw_h:"پاس ورڈ بدلیں",
    current_pw:"موجودہ پاس ورڈ", new_pw:"نیا پاس ورڈ", confirm_pw:"نیا پاس ورڈ دوبارہ",
    change_pw_btn:"پاس ورڈ بدلیں",
    settings_h:"سیٹنگز", language:"زبان", theme:"ڈارک موڈ", theme_s:"SafeNest کا رات والا نیلا روپ",
    timeout:"خودکار سیشن ٹائم آؤٹ", timeout_s:"اتنی دیر خاموشی کے بعد لاگ آؤٹ",
    timeout_never:"کبھی نہیں", minutes:"منٹ", minute:"منٹ",
    fullscreen:"فل اسکرین موڈ", fullscreen_s:"کلاس میں پیش کرنے کے لیے اچھا",
    pause_anim:"حرکت روکیں", big_text:"بڑا متن",
    reset_h:"ڈیمو ڈیٹا", reset_p:"نمونہ کمپنی کا ڈیٹا شروع پر واپس لے جائیں۔ آپ کا اکاؤنٹ رہے گا۔",
    reset_btn:"ڈیمو ڈیٹا ری سیٹ کریں",
    help_h:"مدد اور سپورٹ", help_p:"پہلے آسان جواب۔ اگر پھنس جائیں تو ہماری طلبہ ٹیم انسانوں کی طرح جواب دیتی ہے، روبوٹ کی طرح نہیں۔",
    help_contact_h:"SafeNest ٹیم سے بات کریں",
    help_contact_p:"گروپ G، انوویشن انٹرپرینیورشپ، UMT لاہور۔ پائلٹ کے لیے ہوم پیج کا فارم استعمال کریں، جویریا جواب دے گی۔",
    help_guide_h:"مختصر رہنمائی",
    guide1:"1۔ جانچ والے صفحے پر SafeNest کو اپنے کاروبار کے بارے میں بتائیں۔",
    guide2:"2۔ سوالوں کے جواب دیں اور 100 میں سے اسکور لیں۔",
    guide3:"3۔ قدم بہ قدم پلان سے پہلے زیادہ خطرے ٹھیک کریں۔",
    guide4:"4۔ لاگز اور الرٹ دیکھیں۔ سنجیدہ الرٹ کو واقعہ بنائیں۔",
    guide5:"5۔ تاریخ مقرر کریں اور دوبارہ جانچیں۔ پرانا اور نیا اسکور ملائیں۔",
    help_limits_h:"اس پروٹوٹائپ کی سچی حدیں",
    help_limits_p:"یہ کلاس والا روپ صرف آپ کے براؤزر میں نمونہ نگرانی ڈیٹا کے ساتھ چلتا ہے۔ یہ ابھی آپ کے اصل نیٹ ورک کو واقعی نہیں دیکھتا۔ اصل پروڈکٹ کو محفوظ سرور، اصل لاگ ان حفاظت، اور کمپنی ڈیوائس پر چھوٹے ایجنٹ چاہئیں۔ ہم یہ صاف کہتے ہیں کیونکہ اعتماد ہی پروڈکٹ ہے۔",
    export_logs:"لاگز CSV نکالیں", export_incidents:"واقعات CSV نکالیں", export_assessment:"جانچ CSV نکالیں",
    refreshed:"تازہ ہو گیا۔ نئی سرگرمی مشکوک نمونوں کے لیے جانچی گئی۔",
    new_alert:"مشکوک سرگرمی کا نیا الرٹ",
    welcome:"خوش آمدید", logged_out:"آپ لاگ آؤٹ ہو گئے۔ جلد ملیں گے۔",
    session_timeout_msg:"خاموشی کے بعد آپ لاگ آؤٹ ہو گئے۔ جاری رکھنے کے لیے دوبارہ لاگ ان کریں۔",
    demo_on:"ڈیمو اکاؤنٹ کھل گیا۔ یہ پیش کرنے کے لیے نمونہ ڈیٹا ہے۔",
    account_made:"کمپنی اکاؤنٹ بن گیا۔ اب ہمیں اپنے کاروبار کے بارے میں بتائیں۔",
    profile_saved:"پروفائل محفوظ ہو گئی۔", pw_changed:"پاس ورڈ بدل گیا۔ اگلی بار نیا استعمال کریں۔",
    business_saved:"کاروبار کی تفصیل محفوظ ہو گئی۔ آپ کے سوال تازہ ہیں۔",
    assessment_saved:"جانچ محفوظ ہو گئی۔ یہ رہا آپ کا اسکور۔",
    incident_made:"واقعہ بن گیا اور دے دیا گیا۔",
    data_reset:"ڈیمو ڈیٹا شروع پر واپس آ گیا۔",
    enquiry_sent:"شکریہ۔ آپ کی درخواست محفوظ ہو گئی، ہماری ٹیم جلد جواب دے گی۔",
    err_fill:"براہ کرم ہر ضروری خانہ بھریں۔",
    err_email:"براہ کرم درست ای میل لکھیں۔",
    err_pw_short:"پاس ورڈ کم از کم 8 حروف کا ہو۔",
    err_email_used:"اس ای میل کا اکاؤنٹ پہلے سے ہے۔ لاگ ان کریں۔",
    err_login:"ای میل یا پاس ورڈ غلط ہے۔ جانچ کر دوبارہ کوشش کریں۔",
    err_pw_current:"موجودہ پاس ورڈ غلط ہے۔",
    err_pw_match:"نئے پاس ورڈ آپس میں نہیں ملتے۔",
    last_seen_now:"ابھی", demo_tag:"ڈیمو ڈیٹا", teach_team:"ٹیم کو سکھائیں",
    ago_min:"منٹ پہلے", ago_hour:"گھنٹے پہلے", ago_day:"دن پہلے"
  }
};

/* ---------- Assessment questions ----------
   w = weight. applies: "all", an activity key, or "team" (more than 5 staff). */
const QUESTIONS = [
  {id:"passwords", cat:"Accounts", w:10, applies:"all",
   en:"Does every person use a strong, different password for company accounts?",
   ur:"کیا ہر شخص کمپنی اکاؤنٹ کے لیے مضبوط اور الگ پاس ورڈ استعمال کرتا ہے؟",
   why:"One leaked password should not open email, banking, and social accounts together.",
   whyUr:"ایک لیک ہوا پاس ورڈ ای میل، بینک اور سوشل اکاؤنٹ سب نہ کھولے۔",
   risk:"Weak or repeated passwords", riskUr:"کمزور یا دہرائے ہوئے پاس ورڈ",
   fix:["Make every person change company passwords to long phrases only they know.",
        "Turn on a free password manager for the team so nobody writes passwords on paper."],
   fixUr:["ہر شخص سے کمپنی پاس ورڈ لمبے جملے میں بدلوائیں جو صرف اسے معلوم ہو۔",
          "ٹیم کے لیے مفت پاس ورڈ مینیجر آن کریں تاکہ کوئی کاغذ پر پاس ورڈ نہ لکھے۔"]},
  {id:"twostep", cat:"Accounts", w:10, applies:"all",
   en:"Is two-step verification on for email, banking, and important accounts?",
   ur:"کیا ای میل، بینک اور اہم اکاؤنٹ پر دو مرحلہ تصدیق آن ہے؟",
   why:"Even if a password leaks, a code on the phone stops the hacker.",
   whyUr:"پاس ورڈ لیک بھی ہو جائے تو فون کا کوڈ ہیکر کو روک دیتا ہے۔",
   risk:"No two-step verification", riskUr:"دو مرحلہ تصدیق نہیں ہے",
   fix:["Turn on two-step verification on the company email today. It takes five minutes.",
        "Do the same for banking, social, and cloud accounts this week."],
   fixUr:["آج کمپنی ای میل پر دو مرحلہ تصدیق آن کریں۔ پانچ منٹ لگتے ہیں۔",
          "اس ہفتے بینک، سوشل اور کلاؤڈ اکاؤنٹ پر بھی آن کریں۔"]},
  {id:"leavers", cat:"Accounts", w:7, applies:"team",
   en:"When a staff member leaves, do you remove their accounts the same day?",
   ur:"جب عملے کا کوئی فرد جائے تو کیا اسی دن اس کے اکاؤنٹ بند کرتے ہیں؟",
   why:"Old accounts are an open door that nobody watches.",
   whyUr:"پرانے اکاؤنٹ کھلا دروازہ ہیں جس پر کوئی نظر نہیں رکھتا۔",
   risk:"Old staff accounts still open", riskUr:"پرانے عملے کے اکاؤنٹ ابھی کھلے ہیں",
   fix:["Make a leaving checklist: email, cloud, social, and Wi-Fi password change.",
        "Check the user list now and remove anyone who no longer works with you."],
   fixUr:["جانے کی فہرست بنائیں: ای میل، کلاؤڈ، سوشل اور وائی فائی پاس ورڈ بدلیں۔",
          "ابھی صارف فہرست دیکھیں اور جو اب کام نہیں کرتا اسے نکالیں۔"]},
  {id:"updates", cat:"Devices", w:8, applies:"all",
   en:"Are phones, computers, and apps updated regularly?",
   ur:"کیا فون، کمپیوٹر اور ایپس باقاعدگی سے اپ ڈیٹ ہوتی ہیں؟",
   why:"Updates close known holes that hackers use every day.",
   whyUr:"اپ ڈیٹ وہ معلوم سوراخ بند کرتی ہیں جو ہیکر روز استعمال کرتے ہیں۔",
   risk:"Outdated software with known holes", riskUr:"پرانا سافٹ ویئر جس میں معلوم سوراخ ہیں",
   fix:["Turn on automatic updates on every company phone and computer.",
        "Remove apps and programs nobody uses anymore."],
   fixUr:["ہر کمپنی فون اور کمپیوٹر پر خودکار اپ ڈیٹ آن کریں۔",
          "جو ایپس اور پروگرام کوئی استعمال نہیں کرتا، ہٹا دیں۔"]},
  {id:"antivirus", cat:"Devices", w:7, applies:"all",
   en:"Does every company computer have antivirus protection turned on?",
   ur:"کیا ہر کمپنی کمپیوٹر پر اینٹی وائرس حفاظت آن ہے؟",
   why:"One bad file from an email or USB can lock all your files.",
   whyUr:"ای میل یا یو ایس بی کی ایک خراب فائل آپ کی ساری فائلیں بند کر سکتی ہے۔",
   risk:"Computers without antivirus", riskUr:"بغیر اینٹی وائرس کمپیوٹر",
   fix:["Check each computer. Windows Security is free and already installed.",
        "Run a full scan on every machine this week."],
   fixUr:["ہر کمپیوٹر دیکھیں۔ ونڈوز سیکیورٹی مفت ہے اور پہلے سے موجود ہے۔",
          "اس ہفتے ہر مشین پر مکمل اسکین چلائیں۔"]},
  {id:"backups", cat:"Data", w:10, applies:"all",
   en:"Do you keep a backup copy of important business files?",
   ur:"کیا آپ اہم کاروباری فائلوں کی بیک اپ کاپی رکھتے ہیں؟",
   why:"Ransomware, theft, or a dead hard disk should not end the business.",
   whyUr:"رینسم ویئر، چوری یا خراب ہارڈ ڈسک کاروبار ختم نہ کرے۔",
   risk:"No backup of business files", riskUr:"کاروباری فائلوں کا بیک اپ نہیں",
   fix:["Copy important files to cloud storage or an external drive every week.",
        "Keep one copy away from the office, so fire or theft cannot take both."],
   fixUr:["اہم فائلیں ہر ہفتے کلاؤڈ یا بیرونی ڈرائیو پر کاپی کریں۔",
          "ایک کاپی دفتر سے دور رکھیں، تاکہ آگ یا چوری دونوں نہ لے جائے۔"]},
  {id:"backup_test", cat:"Data", w:6, applies:"all",
   en:"Have you ever tested that your backup actually restores?",
   ur:"کیا آپ نے کبھی آزمایا ہے کہ بیک اپ اصل میں واپس آتا ہے؟",
   why:"Many businesses learn their backup was broken on the worst day.",
   whyUr:"بہت سے کاروبار سب سے برے دن جانتے ہیں کہ بیک اپ خراب تھا۔",
   risk:"Backup never tested", riskUr:"بیک اپ کبھی آزمایا نہیں",
   fix:["Restore one folder from backup today and open the files.",
        "Put a monthly reminder to test one restore."],
   fixUr:["آج بیک اپ سے ایک فولڈر واپس لائیں اور فائلیں کھولیں۔",
          "ہر مہینے ایک بار آزمانے کی یاد دہانی لگائیں۔"]},
  {id:"training", cat:"People", w:8, applies:"team",
   en:"Does your team know how to spot fake emails and fake payment requests?",
   ur:"کیا آپ کی ٹیم جعلی ای میل اور جعلی ادائیگی کی درخواست پہچانتی ہے؟",
   why:"Most attacks start with one person clicking one believable message.",
   whyUr:"زیادہ تر حملے ایک شخص کے ایک قابل یقین پیغام پر کلک سے شروع ہوتے ہیں۔",
   risk:"Team not trained against fake messages", riskUr:"ٹیم جعلی پیغامات کے خلاف تربیت یافتہ نہیں",
   fix:["Hold a 20 minute team talk. Show two real fake email examples.",
        "Make one rule: confirm any payment change by phone call, never by email alone."],
   fixUr:["20 منٹ کی ٹیم بات کریں۔ جعلی ای میل کی دو اصل مثالیں دکھائیں۔",
          "ایک اصول بنائیں: ادائیگی کی تبدیلی فون کال سے تصدیق کریں، صرف ای میل سے نہیں۔"]},
  {id:"customer_data", cat:"Data", w:9, applies:"customerData",
   en:"Can only the right people see customer data like numbers and orders?",
   ur:"کیا گاہکوں کا ڈیٹا، جیسے نمبر اور آرڈر، صرف درست لوگ دیکھ سکتے ہیں؟",
   why:"Customer trust is your business. One leak can end it.",
   whyUr:"گاہک کا اعتماد آپ کا کاروبار ہے۔ ایک لیک اسے ختم کر سکتا ہے۔",
   risk:"Customer data open to too many people", riskUr:"گاہکوں کا ڈیٹا بہت سے لوگوں کے لیے کھلا ہے",
   fix:["List who can see customer data. Remove everyone who does not need it.",
        "Never keep full card numbers in files, chats, or notebooks."],
   fixUr:["فہرست بنائیں کون گاہکوں کا ڈیٹا دیکھ سکتا ہے۔ جسے ضرورت نہیں اسے نکالیں۔",
          "مکمل کارڈ نمبر فائلوں، چیٹ یا نوٹ بک میں کبھی نہ رکھیں۔"]},
  {id:"website", cat:"Online", w:8, applies:"website",
   en:"Is your website on HTTPS and updated by someone responsible?",
   ur:"کیا آپ کی ویب سائٹ HTTPS پر ہے اور کوئی ذمہ دار اسے اپ ڈیٹ رکھتا ہے؟",
   why:"An old website is the easiest door into a small business.",
   whyUr:"پرانی ویب سائٹ چھوٹے کاروبار میں داخلے کا آسان ترین دروازہ ہے۔",
   risk:"Website not secure or not maintained", riskUr:"ویب سائٹ محفوظ نہیں یا دیکھ بھال نہیں ہوتی",
   fix:["Check the padlock in the browser. If it is missing, ask your host for HTTPS.",
        "Name one person who updates the website every month."],
   fixUr:["براؤزر میں تالا دیکھیں۔ نہ ہو تو ہوسٹ سے HTTPS مانگیں۔",
          "ایک شخص مقرر کریں جو ہر مہینے ویب سائٹ اپ ڈیٹ کرے۔"]},
  {id:"payments", cat:"Online", w:9, applies:"payments",
   en:"Do online payments go through a trusted provider, with no card details stored by you?",
   ur:"کیا آن لائن ادائیگی قابل اعتماد ادارے سے ہوتی ہے، اور آپ کارڈ کی تفصیل نہیں رکھتے؟",
   why:"Storing card details yourself brings big legal and trust risk.",
   whyUr:"خود کارڈ کی تفصیل رکھنا بڑا قانونی اور اعتماد کا خطرہ لاتا ہے۔",
   risk:"Unsafe online payment handling", riskUr:"آن لائن ادائیگی کا غیر محفوظ طریقہ",
   fix:["Use a known payment provider page instead of collecting card details yourself.",
        "Delete any old files or chats that contain customer card numbers."],
   fixUr:["خود کارڈ تفصیل لینے کے بجائے معروف ادائیگی ادارے کا صفحہ استعمال کریں۔",
          "گاہکوں کے کارڈ نمبر والی پرانی فائلیں یا چیٹ مٹا دیں۔"]},
  {id:"wifi", cat:"Network", w:7, applies:"wifi",
   en:"Is your office Wi-Fi password strong, and separate for guests?",
   ur:"کیا دفتر وائی فائی کا پاس ورڈ مضبوط ہے، اور مہمانوں کے لیے الگ ہے؟",
   why:"Guests on the same network can reach your office computers.",
   whyUr:"ایک ہی نیٹ ورک پر مہمان آپ کے دفتر کمپیوٹروں تک پہنچ سکتے ہیں۔",
   risk:"Weak or shared Wi-Fi network", riskUr:"کمزور یا مشترکہ وائی فائی نیٹ ورک",
   fix:["Change the Wi-Fi password to a long phrase and share it only with staff.",
        "Turn on the guest network in router settings for customers and visitors."],
   fixUr:["وائی فائی پاس ورڈ لمبا جملہ رکھیں اور صرف عملے کو دیں۔",
          "راؤٹر سیٹنگز میں گاہکوں اور مہمانوں کے لیے مہمان نیٹ ورک آن کریں۔"]},
  {id:"social", cat:"Online", w:6, applies:"social",
   en:"Are your social media and WhatsApp business accounts locked with two-step verification?",
   ur:"کیا آپ کے سوشل میڈیا اور واٹس ایپ کاروباری اکاؤنٹ دو مرحلہ تصدیق سے بند ہیں؟",
   why:"A stolen page can scam your own customers in your name.",
   whyUr:"چوری شدہ صفحہ آپ کے نام سے آپ کے گاہکوں کو دھوکا دے سکتا ہے۔",
   risk:"Social accounts easy to steal", riskUr:"سوشل اکاؤنٹ آسانی سے چوری ہو سکتے ہیں",
   fix:["Turn on two-step verification on WhatsApp, Facebook, and Instagram.",
        "Remove old admins from pages who no longer work with you."],
   fixUr:["واٹس ایپ، فیس بک اور انسٹاگرام پر دو مرحلہ تصدیق آن کریں۔",
          "صفحات سے پرانے ایڈمن نکالیں جو اب آپ کے ساتھ کام نہیں کرتے۔"]},
  {id:"devices_lock", cat:"Devices", w:6, applies:"staffDevices",
   en:"Do staff devices lock with a PIN or fingerprint, with a plan if one is lost?",
   ur:"کیا عملے کی ڈیوائس پن یا فنگر پرنٹ سے بند ہوتی ہیں، اور گم ہونے کا پلان ہے؟",
   why:"A lost phone with company email is a key to the business.",
   whyUr:"کمپنی ای میل والا گم شدہ فون کاروبار کی چابی ہے۔",
   risk:"Unlocked staff devices", riskUr:"بغیر تالے عملے کی ڈیوائس",
   fix:["Make screen lock with PIN or fingerprint compulsory on staff devices.",
        "Write down the lost-device steps: change passwords, sign out accounts, inform the owner."],
   fixUr:["عملے کی ڈیوائس پر پن یا فنگر پرنٹ تالا لازمی کریں۔",
          "گم شدہ ڈیوائس کے قدم لکھیں: پاس ورڈ بدلیں، اکاؤنٹ بند کریں، مالک کو بتائیں۔"]},
  {id:"cloud_share", cat:"Data", w:7, applies:"cloud",
   en:"Are cloud files shared only with named people, not open links?",
   ur:"کیا کلاؤڈ فائلیں صرف نامزد لوگوں کے ساتھ شیئر ہیں، کھلے لنک سے نہیں؟",
   why:"An open link can be forwarded to anyone, forever.",
   whyUr:"کھلا لنک کسی کو بھی، ہمیشہ کے لیے، بھیجا جا سکتا ہے۔",
   risk:"Cloud files open to anyone with a link", riskUr:"کلاؤڈ فائلیں لنک والے ہر شخص کے لیے کھلی ہیں",
   fix:["Check sharing settings on important folders. Switch open links to named people.",
        "Remove access for people who left the company."],
   fixUr:["اہم فولڈروں کی شیئرنگ دیکھیں۔ کھلے لنک نامزد لوگوں میں بدلیں۔",
          "کمپنی چھوڑنے والوں کی رسائی ختم کریں۔"]},
  {id:"incident_plan", cat:"People", w:7, applies:"all",
   en:"If something goes wrong, does everyone know who to call first?",
   ur:"اگر کچھ غلط ہو جائے تو کیا سب کو معلوم ہے پہلے کسے کال کرنی ہے؟",
   why:"The first hour of an incident decides how much damage happens.",
   whyUr:"واقعے کا پہلا گھنٹہ طے کرتا ہے کتنا نقصان ہوگا۔",
   risk:"No incident response plan", riskUr:"واقعے سے نمٹنے کا پلان نہیں",
   fix:["Write one page: who to call, what to switch off, what not to touch.",
        "Print it and keep it near the main computer."],
   fixUr:["ایک صفحہ لکھیں: کسے کال کریں، کیا بند کریں، کسے نہ چھوئیں۔",
          "چھاپ کر مرکزی کمپیوٹر کے پاس رکھیں۔"]}
];
const ANALYSTS = ["Hadi Kashif","Aneeza Yousaf","Monaim Khalil","Arham Sarfraz"];

/* ---------- Small helpers ---------- */
const $ = (s, r=document) => r.querySelector(s);
const $$ = (s, r=document) => [...r.querySelectorAll(s)];
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const uid = () => Math.random().toString(36).slice(2,9) + Date.now().toString(36).slice(-4);
/* Demo-only password hash. Real product must hash on a server. */
const hashPw = pw => { let h=5381; const s="safenest-demo:"+pw; for(let i=0;i<s.length;i++) h=((h<<5)+h+s.charCodeAt(i))>>>0; return "h"+h.toString(36); };
const HOUR = 3600e3, DAY = 24*HOUR;
const isoAgo = (days, hours=0) => new Date(Date.now() - days*DAY - hours*HOUR).toISOString();
const dateLocale = () => (typeof state!=="undefined" && state && state.prefs.lang==="ur") ? "ur-PK-u-nu-latn" : "en-GB";
const fmtDate = iso => new Date(iso).toLocaleDateString(dateLocale(),{day:"numeric",month:"short",year:"numeric"});
const fmtDateTime = iso => new Date(iso).toLocaleString(dateLocale(),{day:"numeric",month:"short",hour:"numeric",minute:"2-digit"});
function timeAgo(iso){
  const diff = Date.now() - new Date(iso).getTime();
  if(diff < 2*60e3) return t("last_seen_now");
  if(diff < HOUR) return Math.round(diff/60e3) + " " + t("ago_min");
  if(diff < DAY) return Math.round(diff/HOUR) + " " + t("ago_hour");
  return Math.round(diff/DAY) + " " + t("ago_day");
}

/* ---------- State ---------- */
const STORE_KEY = "safenest_v1";
let state = null;
const ui = { view:"landing", panel:"overview", search:"", dateFilter:"all",
             sort:{table:"logs", key:"time", dir:-1}, answers:{}, authMode:"login" };

function save(){ localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
function load(){
  try{ state = JSON.parse(localStorage.getItem(STORE_KEY)); }catch(e){ state = null; }
  if(!state || !state.accounts){
    state = { accounts:{}, session:null, enquiries:[],
              prefs:{theme:"light", lang:"en", pause:false, bigText:false} };
    state.accounts["demo@safenest.pk"] = makeDemoAccount();
    save();
  }
}
const lang = () => state.prefs.lang || "en";
function lookup(key){ return (D[lang()] && D[lang()][key]) || (I18N[lang()] && I18N[lang()][key]) || D.en[key] || I18N.en[key] || null; }
function t(key, fallback){ const v = lookup(key); return v != null ? v : (fallback != null ? fallback : ""); }
const me = () => state.session ? state.accounts[state.session.email] : null;
/* ---------- Seeded demo text in both languages ----------
   Demo records (devices, alerts, incidents, threats, notes, activity) are
   stored once, in English. locText() shows them in the selected language:
   English mode always shows English, Urdu mode shows the Urdu below.
   Proper nouns, usernames, IPs and domains stay as they are. This also
   fixes old saved demo data, because translation happens at display time. */
const SEED_UR = {
  "Noor Traders (Demo)":"نور ٹریڈرز (ڈیمو)",
  "Owner (Noor Traders)":"مالک (نور ٹریڈرز)",
  "Warehouse PC":"گودام کا کمپیوٹر",
  "Office Printer":"دفتر کا پرنٹر",
  "Unknown device":"نامعلوم ڈیوائس",
  "Guest Wi-Fi":"مہمان وائی فائی",
  "Office PC - Windows":"دفتر کا کمپیوٹر - ونڈوز",
  "Office PC":"دفتر کا کمپیوٹر",
  "Laptop - Windows":"لیپ ٹاپ - ونڈوز",
  "Phone - Android":"فون - اینڈرائیڈ",
  "Phone - iPhone":"فون - آئی فون",
  "Tablet - Android":"ٹیبلٹ - اینڈرائیڈ",
  "Desktop - Windows":"ڈیسک ٹاپ - ونڈوز",
  "HP LaserJet":"HP LaserJet پرنٹر",
  "Unknown - Android":"نامعلوم - اینڈرائیڈ",
  "Unknown browser":"نامعلوم براؤزر",
  "Router guest network":"راؤٹر مہمان نیٹ ورک",
  "Main counter computer":"مرکزی کاؤنٹر کمپیوٹر",
  "Sales":"فروخت",
  "WhatsApp orders":"واٹس ایپ آرڈر",
  "Accounts":"اکاؤنٹس",
  "Social media":"سوشل میڈیا",
  "Stock checking":"اسٹاک جانچ",
  "Old machine, slow updates":"پرانی مشین، سست اپ ڈیٹ",
  "Shared printer":"مشترکہ پرنٹر",
  "Not recognized, blocked by owner":"پہچانی نہیں گئی، مالک نے بلاک کی",
  "For customers":"گاہکوں کے لیے",
  /* Threat names (attack methods; IPs and domains stay) */
  "Fake invoice email with attachment":"جعلی انوائس ای میل، نقصان دہ فائل کے ساتھ",
  "WhatsApp account takeover message":"واٹس ایپ اکاؤنٹ چوری کا پیغام",
  "QR code payment sticker swap":"QR کوڈ ادائیگی اسٹیکر کی تبدیلی",
  /* Threat advice (also stored as adviceUr on new seeds; this covers old saves) */
  "This address tried many passwords against a staff account. Keep it blocked and make sure two-step verification is on.":"اس ایڈریس نے عملے کے اکاؤنٹ پر بہت سے پاس ورڈ آزمائے۔ اسے بلاک رکھیں اور دو مرحلہ تصدیق آن رکھیں۔",
  "Fake payment page using a name like yours. Tell customers your only real payment link, and report the domain.":"آپ جیسے نام والا جعلی ادائیگی صفحہ۔ گاہکوں کو اپنا اصل ادائیگی لنک بتائیں اور ڈومین رپورٹ کریں۔",
  "Emails that look like supplier invoices but carry a harmful file. Teach staff: check the sender address, never rush.":"سپلائر انوائس جیسی ای میل جس میں نقصان دہ فائل ہو۔ عملے کو سکھائیں: بھیجنے والے کا ایڈریس دیکھیں، جلدی نہ کریں۔",
  "Scans small business websites looking for old plugins. Keep your website updated.":"چھوٹے کاروباروں کی ویب سائٹ پر پرانے پلگ ان ڈھونڈتا ہے۔ ویب سائٹ اپ ڈیٹ رکھیں۔",
  "A message asks for the 6-digit code sent to your phone. Never share that code with anyone, even family.":"پیغام آپ کے فون پر آیا 6 ہندسوں کا کوڈ مانگتا ہے۔ وہ کوڈ کسی کو نہ دیں، خاندان کو بھی نہیں۔",
  "Fake bank login page sent by SMS. Banks never ask for passwords by message.":"ایس ایم ایس سے آیا جعلی بینک لاگ ان صفحہ۔ بینک پیغام سے پاس ورڈ کبھی نہیں مانگتے۔",
  "Seen probing office routers. Change the router admin password from the default.":"دفتر راؤٹر آزماتا دیکھا گیا۔ راؤٹر ایڈمن پاس ورڈ ڈیفالٹ سے بدلیں۔",
  "Someone sticks their own QR code over yours at the counter. Check your QR sticker every morning.":"کوئی کاؤنٹر پر آپ کے QR پر اپنا QR چپکا دیتا ہے۔ ہر صبح اپنا QR اسٹیکر دیکھیں۔",
  /* Incidents and notes */
  "Repeated failed logins on ali.raza account":"ali.raza اکاؤنٹ پر بار بار ناکام لاگ ان",
  "Unknown device joined office Wi-Fi":"نامعلوم ڈیوائس دفتر وائی فائی سے جڑی",
  "Night time access request from stock tablet":"اسٹاک ٹیبلٹ سے رات کی رسائی کی درخواست",
  "Fake payment domain using company name":"کمپنی کے نام والا جعلی ادائیگی ڈومین",
  "Warehouse PC missing security updates":"گودام کمپیوٹر پر سیکیورٹی اپ ڈیٹ نہیں",
  "Four failed logins from 185.220.14.9 in one hour. IP blocked. Asked Ali to change password and turn on two-step verification.":"ایک گھنٹے میں 185.220.14.9 سے چار ناکام لاگ ان۔ آئی پی بلاک کر دی۔ علی سے پاس ورڈ بدلنے اور دو مرحلہ تصدیق آن کرنے کو کہا۔",
  "Ali confirmed he was not trying to log in at that time.":"علی نے تصدیق کی کہ اس وقت وہ لاگ ان نہیں کر رہا تھا۔",
  "Device blocked. Checking if it belongs to a customer or staff family member.":"ڈیوائس بلاک کر دی۔ جانچ رہے ہیں کہ یہ گاہک کی ہے یا عملے کے خاندان کی۔",
  "Reported domain to host and posted the real payment link on our page.":"ڈومین ہوسٹ کو رپورٹ کیا اور اصل ادائیگی لنک اپنے صفحے پر لگا دیا۔",
  "Customers informed in store. Closing this one.":"دکان میں گاہکوں کو بتا دیا۔ یہ واقعہ بند کر رہے ہیں۔",
  "Updates installed and automatic updates turned on.":"اپ ڈیٹ لگا دیں اور خودکار اپ ڈیٹ آن کر دی۔",
  /* Notifications */
  "Suspicious activity alert":"مشکوک سرگرمی کا الرٹ",
  "Repeated failed logins on ali.raza account.":"ali.raza اکاؤنٹ پر بار بار ناکام لاگ ان۔",
  "Reassessment coming up":"دوبارہ جانچ آنے والی ہے",
  "Your next security check is due soon. Ten minutes is enough.":"آپ کی اگلی سیکیورٹی جانچ جلد مقرر ہے۔ دس منٹ کافی ہیں۔",
  "Incident resolved":"واقعہ حل ہو گیا",
  "Fake payment domain using company name was resolved.":"کمپنی کے نام والا جعلی ادائیگی ڈومین حل ہو گیا۔",
  "Welcome to SafeNest":"SafeNest میں خوش آمدید",
  "Tell us about your business, then take your first free assessment.":"اپنے کاروبار کے بارے میں بتائیں، پھر پہلی مفت جانچ لیں۔",
  /* Activity history */
  "Unknown device blocked on office Wi-Fi":"دفتر وائی فائی پر نامعلوم ڈیوائس بلاک کی",
  "Demo account opened":"ڈیمو اکاؤنٹ کھولا",
  "Logged in":"لاگ ان ہوا",
  "Logged out":"لاگ آؤٹ ہوا",
  "Company account created":"کمپنی اکاؤنٹ بنایا",
  "Profile updated":"پروفائل تازہ کی",
  "Profile picture updated":"پروفائل تصویر تازہ کی",
  "Password changed":"پاس ورڈ بدلا",
  "Business details updated":"کاروبار کی تفصیل تازہ کی",
  "Exported logs CSV":"لاگز CSV نکالی",
  "Exported incidents CSV":"واقعات CSV نکالی",
  "Exported assessment CSV":"جانچ CSV نکالی",
  "Refreshed monitoring data":"نگرانی ڈیٹا تازہ کیا",
  /* Assessment question categories */
  "People":"لوگ",
  "Devices":"ڈیوائس",
  "Data":"ڈیٹا",
  "Online":"آن لائن",
  "Network":"نیٹ ورک",
  "Plan":"پلان"
};
const SEED_EN = {};
Object.entries(SEED_UR).forEach(([en,ur]) => { if(!(ur in SEED_EN)) SEED_EN[ur] = en; });
function locText(s){
  if(s == null) return "";
  s = String(s);
  if(lang() !== "ur") return SEED_EN[s] || s;
  if(SEED_UR[s]) return SEED_UR[s];
  let m;
  if((m = s.match(/^Repeated failed logins on (.+) account$/)))
    return m[1] + " اکاؤنٹ پر بار بار ناکام لاگ ان";
  if((m = s.match(/^(\d+) failed attempts within one hour from (.+)\. This can be a password guessing attack\.$/)))
    return "ایک گھنٹے میں " + m[2] + " سے " + m[1] + " ناکام کوششیں۔ یہ پاس ورڈ اندازہ لگانے کا حملہ ہو سکتا ہے۔";
  if((m = s.match(/^Night time access request by (.+)$/)))
    return m[1] + " کی طرف سے رات کی رسائی کی درخواست";
  if((m = s.match(/^Access requested at (.+) from (.+)\. Confirm this was really your staff\.$/)))
    return locText(m[2]) + " سے " + m[1] + " پر رسائی مانگی گئی۔ تصدیق کریں کہ یہ واقعی آپ کا عملہ تھا۔";
  if((m = s.match(/^Login from unknown device: (.+)$/)))
    return "نامعلوم ڈیوائس سے لاگ ان: " + m[1];
  if((m = s.match(/^Successful login from (.+) at (.+) on (.+)\. If this was not your staff, change the password now\.$/)))
    return locText(m[1]) + " سے " + m[2] + " پر " + m[3] + " کو کامیاب لاگ ان۔ اگر یہ آپ کا عملہ نہیں تھا تو پاس ورڈ ابھی بدلیں۔";
  if(s === "Unknown device asked for network access")
    return "نامعلوم ڈیوائس نے نیٹ ورک رسائی مانگی";
  if((m = s.match(/^Device at (.+) asked to join on (.+) and was denied\.$/)))
    return m[1] + " والی ڈیوائس نے " + m[2] + " کو جڑنے کی درخواست کی اور انکار ہوا۔";
  if((m = s.match(/^Assessment completed, score (\d+) out of 100$/)))
    return "جانچ مکمل، اسکور 100 میں سے " + m[1];
  if((m = s.match(/^Incident created from alert: (.+)$/)))
    return "الرٹ سے واقعہ بنایا: " + locText(m[1]);
  if((m = s.match(/^Incident created: (.+)$/)))
    return "واقعہ بنایا: " + locText(m[1]);
  if((m = s.match(/^Note added to incident: (.+)$/)))
    return "واقعے پر نوٹ شامل کیا: " + locText(m[1]);
  if((m = s.match(/^Incident (open|investigating|resolved): (.+)$/)))
    return "واقعہ " + t("st_"+m[1]) + ": " + locText(m[2]);
  if((m = s.match(/^Incident assigned to (.+): (.+)$/)))
    return "واقعہ " + m[1] + " کو دیا: " + locText(m[2]);
  if((m = s.match(/^Alert (new|acknowledged|resolved): (.+)$/)))
    return "الرٹ " + t("alert_"+m[1]) + ": " + locText(m[2]);
  if((m = s.match(/^Blocked device: (.+)$/))) return "ڈیوائس بلاک کی: " + locText(m[1]);
  if((m = s.match(/^Unblocked device: (.+)$/))) return "ڈیوائس کا بلاک کھولا: " + locText(m[1]);
  if((m = s.match(/^Blocked threat: (.+)$/))) return "خطرہ بلاک کیا: " + locText(m[1]);
  if((m = s.match(/^Unblocked threat: (.+)$/))) return "خطرے کا بلاک کھولا: " + locText(m[1]);
  if((m = s.match(/^Plan step done: (.+)$/))) return "پلان قدم مکمل: " + m[1];
  if((m = s.match(/^Plan step reopened: (.+)$/))) return "پلان قدم دوبارہ کھولا: " + m[1];
  if((m = s.match(/^Reassessment scheduled for (.+)$/))) return "دوبارہ جانچ مقرر: " + m[1];
  if((m = s.match(/^Session timeout set to (.+)$/))) return "سیشن ٹائم آؤٹ مقرر: " + (m[1]==="never" ? t("timeout_never") : m[1]);
  if((m = s.match(/^Refreshed monitoring data, (\d+) new alert\(s\)$/)))
    return "نگرانی ڈیٹا تازہ کیا، " + m[1] + " نئے الرٹ";
  return s;
}
const alertTitle = al => lang()==="ur" && al.titleUr ? al.titleUr : locText(al.title);
const alertDetail = al => lang()==="ur" && al.detailUr ? al.detailUr : locText(al.detail);


function logActivity(text){
  const a = me(); if(!a) return;
  a.activity.unshift({id:uid(), text, time:new Date().toISOString()});
  a.activity = a.activity.slice(0,80);
}
function notify(title, body){
  const a = me(); if(!a) return;
  a.notifications.unshift({id:uid(), title, body, time:new Date().toISOString(), read:false});
  a.notifications = a.notifications.slice(0,40);
}

/* ---------- Seed data (sample company, clearly demo) ---------- */
function seedNetwork(){
  return [
    {id:uid(),user:"owner",name:"Owner (Noor Traders)",device:"Office PC - Windows",ip:"192.168.1.10",status:"online",last:isoAgo(0,0.2),note:"Main counter computer"},
    {id:uid(),user:"ahmed.khan",name:"Ahmed Khan",device:"Laptop - Windows",ip:"192.168.1.14",status:"online",last:isoAgo(0,0.5),note:"Sales"},
    {id:uid(),user:"fatima.noor",name:"Fatima Noor",device:"Phone - Android",ip:"192.168.1.21",status:"online",last:isoAgo(0,1),note:"WhatsApp orders"},
    {id:uid(),user:"ali.raza",name:"Ali Raza",device:"Laptop - Windows",ip:"192.168.1.17",status:"online",last:isoAgo(0,2),note:"Accounts"},
    {id:uid(),user:"sara.ahmed",name:"Sara Ahmed",device:"Phone - iPhone",ip:"192.168.1.23",status:"online",last:isoAgo(0,3),note:"Social media"},
    {id:uid(),user:"bilal.hussain",name:"Bilal Hussain",device:"Tablet - Android",ip:"192.168.1.30",status:"offline",last:isoAgo(1,4),note:"Stock checking"},
    {id:uid(),user:"warehouse.pc",name:"Warehouse PC",device:"Desktop - Windows",ip:"192.168.1.40",status:"offline",last:isoAgo(2,2),note:"Old machine, slow updates"},
    {id:uid(),user:"printer",name:"Office Printer",device:"HP LaserJet",ip:"192.168.1.50",status:"online",last:isoAgo(0,6),note:"Shared printer"},
    {id:uid(),user:"unknown",name:"Unknown device",device:"Unknown - Android",ip:"192.168.1.87",status:"blocked",last:isoAgo(1,9),note:"Not recognized, blocked by owner"},
    {id:uid(),user:"guest.wifi",name:"Guest Wi-Fi",device:"Router guest network",ip:"192.168.2.1",status:"online",last:isoAgo(0,4),note:"For customers"}
  ];
}
function seedLogs(){
  const L = [];
  const add = (days,hours,user,type,ip,device,result) =>
    L.push({id:uid(),time:isoAgo(days,hours),user,type,ip,device,result});
  add(0,0.4,"owner","success","192.168.1.10","Office PC","allowed");
  add(0,1.2,"fatima.noor","success","192.168.1.21","Phone - Android","allowed");
  add(0,2.5,"ahmed.khan","success","192.168.1.14","Laptop - Windows","allowed");
  add(0,5,"sara.ahmed","access","192.168.1.23","Phone - iPhone","allowed");
  add(1,1,"ali.raza","failed","185.220.14.9","Unknown browser","denied");
  add(1,1.2,"ali.raza","failed","185.220.14.9","Unknown browser","denied");
  add(1,1.4,"ali.raza","failed","185.220.14.9","Unknown browser","denied");
  add(1,1.6,"ali.raza","failed","185.220.14.9","Unknown browser","denied");
  add(1,3,"ali.raza","success","192.168.1.17","Laptop - Windows","allowed");
  add(1,9,"unknown","access","192.168.1.87","Unknown - Android","denied");
  add(2,0.8,"owner","success","192.168.1.10","Office PC","allowed");
  add(2,6,"bilal.hussain","access","192.168.1.30","Tablet - Android","pending");
  add(3,14.2,"bilal.hussain","access","192.168.1.30","Tablet - Android","pending"); /* night time */
  add(3,4,"fatima.noor","failed","192.168.1.21","Phone - Android","denied");
  add(3,3.8,"fatima.noor","success","192.168.1.21","Phone - Android","allowed");
  add(4,2,"sara.ahmed","success","203.99.44.18","Unknown - Android","allowed");
  add(4,7,"ahmed.khan","success","192.168.1.14","Laptop - Windows","allowed");
  add(5,3,"owner","access","192.168.1.10","Office PC","allowed");
  add(5,9,"warehouse.pc","failed","192.168.1.40","Desktop - Windows","denied");
  add(6,2,"ali.raza","success","192.168.1.17","Laptop - Windows","allowed");
  add(6,8,"fatima.noor","success","192.168.1.21","Phone - Android","allowed");
  return L.sort((a,b)=> new Date(b.time)-new Date(a.time));
}
function seedThreats(){
  return [
    {id:uid(),value:"185.220.14.9",kind:"ip",severity:"high",seen:isoAgo(1,1),
     advice:"This address tried many passwords against a staff account. Keep it blocked and make sure two-step verification is on.",
     adviceUr:"اس ایڈریس نے عملے کے اکاؤنٹ پر بہت سے پاس ورڈ آزمائے۔ اسے بلاک رکھیں اور دو مرحلہ تصدیق آن رکھیں۔",blocked:true},
    {id:uid(),value:"noortraders-payments.example.pk",kind:"domain",severity:"high",seen:isoAgo(2,5),
     advice:"Fake payment page using a name like yours. Tell customers your only real payment link, and report the domain.",
     adviceUr:"آپ جیسے نام والا جعلی ادائیگی صفحہ۔ گاہکوں کو اپنا اصل ادائیگی لنک بتائیں اور ڈومین رپورٹ کریں۔",blocked:false},
    {id:uid(),value:"Fake invoice email with attachment",valueUr:"جعلی انوائس ای میل، نقصان دہ فائل کے ساتھ",kind:"method",severity:"high",seen:isoAgo(3,2),
     advice:"Emails that look like supplier invoices but carry a harmful file. Teach staff: check the sender address, never rush.",
     adviceUr:"سپلائر انوائس جیسی ای میل جس میں نقصان دہ فائل ہو۔ عملے کو سکھائیں: بھیجنے والے کا ایڈریس دیکھیں، جلدی نہ کریں۔",blocked:false},
    {id:uid(),value:"45.155.204.77",kind:"ip",severity:"medium",seen:isoAgo(4,6),
     advice:"Scans small business websites looking for old plugins. Keep your website updated.",
     adviceUr:"چھوٹے کاروباروں کی ویب سائٹ پر پرانے پلگ ان ڈھونڈتا ہے۔ ویب سائٹ اپ ڈیٹ رکھیں۔",blocked:false},
    {id:uid(),value:"WhatsApp account takeover message",valueUr:"واٹس ایپ اکاؤنٹ چوری کا پیغام",kind:"method",severity:"medium",seen:isoAgo(5,3),
     advice:"A message asks for the 6-digit code sent to your phone. Never share that code with anyone, even family.",
     adviceUr:"پیغام آپ کے فون پر آیا 6 ہندسوں کا کوڈ مانگتا ہے۔ وہ کوڈ کسی کو نہ دیں، خاندان کو بھی نہیں۔",blocked:false},
    {id:uid(),value:"secure-bank-verify.example.com",kind:"domain",severity:"medium",seen:isoAgo(6,4),
     advice:"Fake bank login page sent by SMS. Banks never ask for passwords by message.",
     adviceUr:"ایس ایم ایس سے آیا جعلی بینک لاگ ان صفحہ۔ بینک پیغام سے پاس ورڈ کبھی نہیں مانگتے۔",blocked:false},
    {id:uid(),value:"193.32.162.40",kind:"ip",severity:"low",seen:isoAgo(8,2),
     advice:"Seen probing office routers. Change the router admin password from the default.",
     adviceUr:"دفتر راؤٹر آزماتا دیکھا گیا۔ راؤٹر ایڈمن پاس ورڈ ڈیفالٹ سے بدلیں۔",blocked:false},
    {id:uid(),value:"QR code payment sticker swap",valueUr:"QR کوڈ ادائیگی اسٹیکر کی تبدیلی",kind:"method",severity:"low",seen:isoAgo(9,5),
     advice:"Someone sticks their own QR code over yours at the counter. Check your QR sticker every morning.",
     adviceUr:"کوئی کاؤنٹر پر آپ کے QR پر اپنا QR چپکا دیتا ہے۔ ہر صبح اپنا QR اسٹیکر دیکھیں۔",blocked:false}
  ];
}
function seedIncidents(){
  return [
    {id:uid(),title:"Repeated failed logins on ali.raza account",priority:"high",assignee:"Hadi Kashif",
     status:"investigating",created:isoAgo(1,0.8),
     notes:[{by:"Hadi Kashif",text:"Four failed logins from 185.220.14.9 in one hour. IP blocked. Asked Ali to change password and turn on two-step verification.",time:isoAgo(1,0.5)},
            {by:"Monaim Khalil",text:"Ali confirmed he was not trying to log in at that time.",time:isoAgo(0,20)}]},
    {id:uid(),title:"Unknown device joined office Wi-Fi",priority:"medium",assignee:"Monaim Khalil",
     status:"open",created:isoAgo(1,8),
     notes:[{by:"Monaim Khalil",text:"Device blocked. Checking if it belongs to a customer or staff family member.",time:isoAgo(1,7)}]},
    {id:uid(),title:"Night time access request from stock tablet",priority:"medium",assignee:"Aneeza Yousaf",
     status:"open",created:isoAgo(3,13),
     notes:[]},
    {id:uid(),title:"Fake payment domain using company name",priority:"high",assignee:"Hadi Kashif",
     status:"resolved",created:isoAgo(6,4),
     notes:[{by:"Hadi Kashif",text:"Reported domain to host and posted the real payment link on our page.",time:isoAgo(5,20)},
            {by:"Arham Sarfraz",text:"Customers informed in store. Closing this one.",time:isoAgo(5,18)}]},
    {id:uid(),title:"Warehouse PC missing security updates",priority:"low",assignee:"Aneeza Yousaf",
     status:"resolved",created:isoAgo(9,3),
     notes:[{by:"Aneeza Yousaf",text:"Updates installed and automatic updates turned on.",time:isoAgo(8,6)}]}
  ];
}
function baseWorkspace(){
  return {
    profile:{type:"retail",size:"11-25",city:"",activities:["website","payments","customerData","staffDevices","cloud","social"]},
    assessments:[], planDone:{}, nextAssessment:null,
    network:seedNetwork(), logs:seedLogs(), alerts:[], incidents:seedIncidents(), threats:seedThreats(),
    notifications:[], activity:[],
    widgets:{score:true,risks:true,alerts:true,network:true,progress:true,plan:true},
    settings:{timeoutMin:15}
  };
}
function makeDemoAccount(){
  const a = Object.assign({
    company:"Noor Traders (Demo)", email:"demo@safenest.pk", passHash:hashPw("demo1234"),
    pic:null, isDemo:true, created:isoAgo(95)
  }, baseWorkspace());
  a.profile = {type:"retail",size:"11-25",city:"Lahore",
               activities:["website","payments","customerData","staffDevices","cloud","social","wifi"]};
  a.settings.timeoutMin = 30;
  const answers = {passwords:.5,twostep:0,leavers:.5,updates:1,antivirus:1,backups:.5,backup_test:0,
                   training:.5,customer_data:.5,website:1,payments:1,wifi:.5,social:1,devices_lock:.5,
                   cloud_share:1,incident_plan:0};
  const latest = buildAssessment(a.profile, answers, isoAgo(7,3));
  a.assessments = [
    {id:uid(),date:isoAgo(90),score:38,answers:{},risks:[]},
    {id:uid(),date:isoAgo(45),score:52,answers:{},risks:[]},
    latest
  ];
  a.planDone = {"backups-0":true,"updates-0":true};
  const next = new Date(Date.now()+DAY); a.nextAssessment = next.toISOString().slice(0,10);
  a.notifications = [
    {id:uid(),title:"Suspicious activity alert",body:"Repeated failed logins on ali.raza account.",time:isoAgo(1,0.9),read:false},
    {id:uid(),title:"Reassessment coming up",body:"Your next security check is due soon. Ten minutes is enough.",time:isoAgo(0,5),read:false},
    {id:uid(),title:"Incident resolved",body:"Fake payment domain using company name was resolved.",time:isoAgo(5,18),read:true}
  ];
  a.activity = [
    {id:uid(),text:"Assessment completed, score " + latest.score + " out of 100",time:isoAgo(7,3)},
    {id:uid(),text:"Incident created: Repeated failed logins on ali.raza account",time:isoAgo(1,0.8)},
    {id:uid(),text:"Unknown device blocked on office Wi-Fi",time:isoAgo(1,8)}
  ];
  runDetection(a, true);
  return a;
}
function makeAccount(company,email,password){
  const a = Object.assign({
    company, email, passHash:hashPw(password), pic:null, isDemo:false,
    created:new Date().toISOString()
  }, baseWorkspace());
  a.profile = {type:"retail",size:"6-10",city:"",activities:["customerData","staffDevices"]};
  a.notifications = [{id:uid(),title:"Welcome to SafeNest",
    body:"Tell us about your business, then take your first free assessment.",
    time:new Date().toISOString(),read:false}];
  runDetection(a, true);
  return a;
}

/* ---------- Assessment engine ---------- */
function applicableQuestions(profile){
  return QUESTIONS.filter(q => {
    if(q.applies === "all") return true;
    if(q.applies === "team") return !["1-5"].includes(profile.size);
    return profile.activities.includes(q.applies);
  });
}
function buildAssessment(profile, answers, dateISO){
  const qs = applicableQuestions(profile);
  let earned = 0, total = 0; const risks = [];
  qs.forEach(q => {
    const a = answers[q.id] ?? 0;
    total += q.w; earned += q.w * a;
    if(a < 1){
      const priority = (a === 0 && q.w >= 8) ? "high"
                     : (a === 0 || q.w >= 8) ? "medium" : "low";
      risks.push({qid:q.id, priority, impact:q.w*(1-a), answer:a});
    }
  });
  risks.sort((x,y) => y.impact - x.impact);
  return { id:uid(), date:dateISO || new Date().toISOString(),
           score: total ? Math.round(100*earned/total) : 0,
           answers:Object.assign({},answers), risks,
           profile:Object.assign({},profile,{activities:[...profile.activities]}) };
}
const latestAssessment = a => a.assessments.length ? a.assessments[a.assessments.length-1] : null;
function planSteps(a){
  const latest = latestAssessment(a); if(!latest) return [];
  const steps = [];
  latest.risks.forEach(r => {
    const q = QUESTIONS.find(x => x.id === r.qid); if(!q) return;
    q.fix.forEach((text,i) => steps.push({
      id:r.qid+"-"+i, qid:r.qid, priority:r.priority,
      title: lang()==="ur" ? q.riskUr : q.risk,
      text: lang()==="ur" ? q.fixUr[i] : text,
      done: !!a.planDone[r.qid+"-"+i]
    }));
  });
  return steps;
}

/* ---------- Suspicious activity detection over the logs ---------- */
function runDetection(account, silent){
  const found = [];
  const logs = [...account.logs].sort((a,b)=> new Date(a.time)-new Date(b.time));
  /* Rule 1: 3+ failed logins for one user within 60 minutes */
  const failedByUser = {};
  logs.filter(l=>l.type==="failed").forEach(l=>{
    (failedByUser[l.user] = failedByUser[l.user] || []).push(l);
  });
  Object.entries(failedByUser).forEach(([user,list])=>{
    for(let i=0;i<list.length;i++){
      const window = list.filter(l => Math.abs(new Date(l.time)-new Date(list[i].time)) <= HOUR);
      if(window.length >= 3){
        found.push({key:"failed-"+user+"-"+list[i].time.slice(0,13),
          title:"Repeated failed logins on " + user + " account",
          titleUr:user + " اکاؤنٹ پر بار بار ناکام لاگ ان",
          detail:window.length + " failed attempts within one hour from " + window[0].ip + ". This can be a password guessing attack.",
          detailUr:"ایک گھنٹے میں " + window[0].ip + " سے " + window.length + " ناکام کوششیں۔ یہ پاس ورڈ اندازہ لگانے کا حملہ ہو سکتا ہے۔",
          severity:"high", created:window[window.length-1].time});
        break;
      }
    }
  });
  /* Rule 2: access request at night (before 7am or after 9pm) */
  logs.filter(l=>l.type==="access").forEach(l=>{
    const h = new Date(l.time).getHours();
    if(h < 7 || h >= 21){
      found.push({key:"night-"+l.id,
        title:"Night time access request by " + l.user,
        titleUr:l.user + " کی طرف سے رات کی رسائی کی درخواست",
        detail:"Access requested at " + fmtDateTime(l.time) + " from " + l.device + ". Confirm this was really your staff.",
        detailUr:(SEED_UR[l.device]||l.device) + " سے رسائی مانگی گئی۔ تصدیق کریں کہ یہ واقعی آپ کا عملہ تھا۔",
        severity:"medium", created:l.time});
    }
  });
  /* Rule 3: successful login from an unknown device */
  logs.filter(l=>l.type==="success" && /unknown/i.test(l.device)).forEach(l=>{
      found.push({key:"unknowndev-"+l.id,
      title:"Login from unknown device: " + l.user,
        titleUr:"نامعلوم ڈیوائس سے لاگ ان: " + l.user,
      detail:"Successful login from " + l.device + " at " + l.ip + " on " + fmtDateTime(l.time) + ". If this was not your staff, change the password now.",
        detailUr:(SEED_UR[l.device]||l.device) + " سے " + l.ip + " پر کامیاب لاگ ان۔ اگر یہ آپ کا عملہ نہیں تھا تو پاس ورڈ ابھی بدلیں۔",
      severity:"high", created:l.time});
  });
  /* Rule 4: access request from an unknown device */
  logs.filter(l=>l.type==="access" && /unknown/i.test(l.device)).forEach(l=>{
      found.push({key:"unknownacc-"+l.id,
      title:"Unknown device asked for network access",
        titleUr:"نامعلوم ڈیوائس نے نیٹ ورک رسائی مانگی",
      detail:"Device at " + l.ip + " asked to join on " + fmtDateTime(l.time) + " and was denied.",
        detailUr:l.ip + " والی ڈیوائس نے جڑنے کی درخواست کی اور انکار ہوا۔",
      severity:"medium", created:l.time});
  });
  let added = 0;
  found.forEach(f=>{
    if(!account.alerts.some(al => al.key === f.key)){
      account.alerts.unshift(Object.assign({id:uid(), status:"new"}, f));
      added++;
      if(!silent && me() === account) notify(t("new_alert"), alertTitle(f));
    }
  });
  account.alerts.sort((a,b)=> new Date(b.created)-new Date(a.created));
  return added;
}

/* ---------- Toast ---------- */
let toastTimer = null;
function toast(msg){
  const el = $("#toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=>{ el.hidden = true; }, 4200);
}

/* ---------- Language / theme / accessibility prefs ---------- */
function applyI18n(){
  document.documentElement.lang = lang();
  document.documentElement.dir = lang()==="ur" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(el => { const v = lookup(el.dataset.i18n); if(v != null) el.textContent = v; });
  $$("[data-i18n-ph]").forEach(el => { const v = lookup(el.dataset.i18nPh); if(v != null) el.placeholder = v; });
  $$("[data-i18n-aria]").forEach(el => { const v = lookup(el.dataset.i18nAria); if(v != null) el.setAttribute("aria-label", v); });
  $$("[data-pw-toggle]").forEach(b => {
    const input = document.getElementById(b.dataset.pwToggle);
    if(input) b.textContent = input.type === "password" ? t("show") : t("hide");
  });
  if(typeof refreshLightboxCaption === "function") refreshLightboxCaption();
  $("#langBtn").textContent = lang()==="ur" ? "EN" : "اردو";
  const pab = $("#pauseAnimBtn"), btb = $("#bigTextBtn");
  if(pab){ pab.textContent = state.prefs.pause ? t("a11y_resume") : t("a11y_pause"); pab.classList.toggle("is-on", !!state.prefs.pause); }
  if(btb){ btb.textContent = state.prefs.bigText ? t("a11y_text_off") : t("a11y_text"); btb.classList.toggle("is-on", !!state.prefs.bigText); }
  syncA11y();
  updateHeaderAuth();
  if(ui.view === "app") renderApp();
}
function syncA11y(){
  const pauseBtn = $("#pauseBtn"), textBtn = $("#textBtn");
  if(pauseBtn){
    pauseBtn.classList.toggle("is-paused", !!state.prefs.pause);
    pauseBtn.title = state.prefs.pause ? t("a11y_resume") : t("a11y_pause");
    pauseBtn.setAttribute("aria-label", pauseBtn.title);
  }
  if(textBtn){
    textBtn.textContent = state.prefs.bigText ? "A-" : "A+";
    textBtn.classList.toggle("is-on", !!state.prefs.bigText);
    textBtn.title = state.prefs.bigText ? t("a11y_text_off") : t("a11y_text");
    textBtn.setAttribute("aria-label", textBtn.title);
  }
  const setVal = (id,v)=>{ const el=$(id); if(el) el.textContent = v; };
  setVal("#menuLangVal", lang()==="ur" ? "اردو" : "English");
  setVal("#menuThemeVal", state.prefs.theme==="dark" ? t("pref_on") : t("pref_off"));
  setVal("#menuPauseVal", state.prefs.pause ? t("pref_on") : t("pref_off"));
  setVal("#menuTextVal", state.prefs.bigText ? t("pref_on") : t("pref_off"));
}
function toggleLang(){ state.prefs.lang = lang()==="ur" ? "en" : "ur"; save(); applyI18n(); }
function toggleTheme(){
  state.prefs.theme = state.prefs.theme==="dark" ? "light" : "dark";
  save(); applyPrefs(); syncA11y();
  if(ui.view==="app") renderApp();
}
function togglePause(){ state.prefs.pause = !state.prefs.pause; save(); applyPrefs(); applyI18n(); }
function toggleBigText(){ state.prefs.bigText = !state.prefs.bigText; save(); applyPrefs(); applyI18n(); }
function applyPrefs(){
  document.documentElement.dataset.theme = state.prefs.theme;
  document.body.classList.toggle("pause-anim", !!state.prefs.pause);
  document.documentElement.classList.toggle("big-text", !!state.prefs.bigText);
  if(state.prefs.pause) cancelInertia();
}

/* ---------- Views ---------- */
function showView(view){
  ui.view = view;
  $("#landingView").hidden = view !== "landing";
  $("#authView").hidden = view !== "auth";
  $("#appView").hidden = view !== "app";
  document.body.classList.toggle("in-app", view !== "landing");
  cancelInertia(); smoothY = 0;
  window.scrollTo({top:0,behavior:"instant"});
  updateHeaderAuth();
  if(view === "app") renderApp();
  if(view === "landing") requestAnimationFrame(observeReveals);
}
function updateHeaderAuth(){
  const btn = $("#headerAuthBtn");
  btn.textContent = me() ? t("nav_dashboard") : t("nav_login");
}

/* ---------- Landing motion v2: inertia scroll + scrub engine ----------
   Wheel scrolling is lerped (buttery), every reveal is scrubbed to
   scroll position, hero scene drifts under the rising sheet.
   Touch, keyboard, scrollbar, pause and reduced-motion stay native. */
const reducedMQ = matchMedia("(prefers-reduced-motion: reduce)");
let smoothY = 0, scrubEls = [], scrubCleared = false;
const inertia = {target:0, raf:0, active:false, expected:0};
const clamp01 = v => Math.max(0, Math.min(1, v));
function motionOff(){ return !!state.prefs.pause || reducedMQ.matches; }
function maxScroll(){ return Math.max(0, document.documentElement.scrollHeight - innerHeight); }
function cancelInertia(){
  if(inertia.raf) cancelAnimationFrame(inertia.raf);
  inertia.raf = 0; inertia.active = false; inertia.target = scrollY;
}
function animateScroll(){
  if(inertia.raf) return;
  const step = ()=>{
    const d = inertia.target - scrollY;
    if(Math.abs(d) < .6){ scrollTo(0, inertia.target); inertia.raf = 0; inertia.active = false; return; }
    inertia.expected = scrollY + d * .085;
    scrollTo(0, inertia.expected);
    inertia.raf = requestAnimationFrame(step);
  };
  inertia.raf = requestAnimationFrame(step);
}
function smoothScrollTo(y){
  y = Math.max(0, Math.min(maxScroll(), y));
  if(window.__lenis && !motionOff()){ window.__lenis.scrollTo(y,{duration:1.25}); return; }
  if(motionOff()){ cancelInertia(); scrollTo(0, y); return; }
  if(!inertia.active) inertia.target = scrollY;
  inertia.active = true; inertia.target = y; animateScroll();
}
function smoothScrollToEl(el){
  if(!el) return;
  smoothScrollTo(el.getBoundingClientRect().top + scrollY - 92);
}
function onWheel(e){
  if(window.__lenis) return;
  if(ui.view !== "landing" || motionOff() || e.ctrlKey) return;
  if(!$("#menuOverlay").hidden) return;
  if(matchMedia("(pointer: coarse)").matches) return;
  if(e.target.closest("input,textarea,select,.menu-overlay,.notif-panel")) return;
  e.preventDefault();
  const unit = e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? innerHeight : 1;
  if(!inertia.active) inertia.target = scrollY;
  inertia.active = true;
  inertia.target = Math.max(0, Math.min(maxScroll(), inertia.target + e.deltaY * unit));
  animateScroll();
}
function onScroll(){
  $("#siteHeader").classList.toggle("is-scrolled", scrollY > 40);
  if(inertia.active && Math.abs(scrollY - inertia.expected) > 70 && Math.abs(scrollY - inertia.target) > 70){
    cancelInertia(); /* scrollbar drag or find-in-page took over */
  }
  if(!inertia.active) inertia.target = scrollY;
}
function cacheScrub(){
  scrubEls = $$("[data-scrub]").map(el=>({
    el, type:el.dataset.scrub,
    dir:+(el.dataset.dir || 0), speed:parseFloat(el.dataset.speed || 0)
  }));
}
let counterIO = null;
function observeReveals(){
  cacheScrub();
  if(!counterIO){
    counterIO = new IntersectionObserver(entries=>{
      entries.forEach(e=>{
        if(e.isIntersecting){ countUp(e.target); counterIO.unobserve(e.target); }
      });
    },{threshold:.35});
  }
  $$("[data-count]").forEach(el=>counterIO.observe(el));
}
function clearScrub(){
  scrubEls.forEach(({el})=>{ el.style.transform = ""; el.style.opacity = ""; el.style.filter = ""; });
  ["#heroScene","#heroInner","#eclipse"].forEach(sel=>{
    const el = $(sel); if(el){ el.style.transform = ""; el.style.opacity = ""; }
  });
  $$(".scene-chip").forEach(el=>{ el.style.transform = ""; });
  const draw = $("#methodDraw"); if(draw) draw.style.strokeDashoffset = "0";
  const core = $("#methodCore"); if(core) core.style.strokeDashoffset = "0";
}
function scrubFrame(){
  requestAnimationFrame(scrubFrame);
  if(ui.view !== "landing") return;
  const vh = innerHeight, max = maxScroll();
  smoothY += (scrollY - smoothY) * (motionOff() ? 1 : .17);
  if(Math.abs(scrollY - smoothY) < .08) smoothY = scrollY;
  const pct = max > 0 ? clamp01(smoothY / max) : 0;
  $("#tubeFill").style.height = (pct * 100) + "%";
  $("#tubeNode").style.top = (pct * 100) + "%";
  const tube = $(".scroll-tube");
  if(tube){
    let tubeOp = clamp01((smoothY - vh * .62) / (vh * .3));
    const finEl = $("#contact");
    if(finEl){ const fr2 = finEl.getBoundingClientRect(); tubeOp *= clamp01((fr2.top - vh * .25) / (vh * .45)); }
    tube.style.opacity = String(tubeOp);
  }
  const finale = $("#contact");
  if(finale){
    const fr = finale.getBoundingClientRect();
    $("#siteHeader").classList.toggle("is-dark", fr.top < 84 && fr.bottom > 84);
  }
  if(motionOff()){
    if(!scrubCleared){ clearScrub(); scrubCleared = true; }
    return;
  }
  scrubCleared = false;
  /* Hero: shield scene drifts up slower than headline under the sheet */
  const hp = clamp01(smoothY / (vh * .92));
  const scene = $("#heroScene"), inner = $("#heroInner");
  if(scene){
    scene.style.transform = `translate3d(0, ${-hp * 64}px, 0) scale(${1 - hp * .045})`;
    scene.style.opacity = String(1 - hp * .88);
    scene.querySelectorAll(".scene-chip").forEach(chip=>{
      chip.style.transform = `translate3d(0, ${-hp * (+chip.dataset.depth || 50)}px, 0)`;
    });
  }
  if(inner){
    inner.style.transform = `translate3d(0, ${hp * 86}px, 0) scale(${1 - hp * .055})`;
    inner.style.opacity = String(1 - hp * .94);
  }
  ["#scrollPill","#promoPill"].forEach(sel=>{
    const el = $(sel); if(!el) return;
    el.style.opacity = String(clamp01(1 - hp * 3.2));
    el.style.pointerEvents = hp > .3 ? "none" : "";
  });
  /* Section elements */
  const rtl = document.documentElement.dir === "rtl" ? -1 : 1;
  scrubEls.forEach(({el, type, dir, speed})=>{
    const r = el.getBoundingClientRect();
    /* Already scrolled past: always end clean, never stuck ghosted
       (jump scrolls used to skip the update and freeze mid-fade). */
    if(r.bottom < 0){
      if(el.style.opacity !== "1" || el.style.transform !== "none"){
        el.style.opacity = "1"; el.style.transform = "none"; el.style.filter = "none";
      }
      return;
    }
    if(r.top > vh + 240) return;
    el.style.filter = "none";
    if(type === "parallax"){
      const delta = (r.top + r.height / 2 - vh / 2) * speed;
      el.style.transform = `translate3d(0, ${delta.toFixed(1)}px, 0)`;
      el.style.opacity = "1";
      return;
    }
    const enter = clamp01((vh - r.top) / (vh * .35)); /* fully clean by 65% viewport height */
    const e = 1 - Math.pow(1 - enter, 2.2);
    if(type === "slide"){
      const x = dir * rtl * (1 - e) * 170;
      const y = (1 - e) * 34; /* no exit drift: passed headings stay clean */
      el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    }else{
      el.style.transform = `translate3d(0, ${((1 - e) * 82).toFixed(1)}px, 0)`;
    }
    el.style.opacity = String(Math.max(0, Math.min(1, e * 1.15)));
  });
  /* Method tube draws across and down the right side */
  const frame = $("#methodFrame"), draw = $("#methodDraw");
  if(frame){
    const r = frame.getBoundingClientRect();
    const p = clamp01((vh * .88 - r.top) / Math.max(240, r.height * .95));
    if(draw) draw.style.strokeDashoffset = String(100 * (1 - p));
    const core = $("#methodCore"); if(core) core.style.strokeDashoffset = String(100 * (1 - p));
    frame.style.setProperty("--method-p", (p * 100) + "%");
  }
  /* Finale eclipse drift */
  if(finale){
    const r = finale.getBoundingClientRect();
    const p = clamp01((vh - r.top) / (vh + r.height));
    const eclipse = $("#eclipse");
    if(eclipse) eclipse.style.transform =
      `translateX(-50%) translateY(${((.5 - p) * 36).toFixed(1)}px) scale(${(1 + p * .07).toFixed(3)})`;
  }
}
function countUp(el){
  if(el.dataset.done) return; el.dataset.done = "1";
  const target = +el.dataset.count, dur = 1600, start = performance.now();
  const tick = now => {
    const p = Math.min(1,(now-start)/dur), ease = 1-Math.pow(1-p,3);
    el.textContent = Math.round(target*ease);
    if(p<1 && !state.prefs.pause) requestAnimationFrame(tick); else el.textContent = target;
  };
  requestAnimationFrame(tick);
}
function startStarfield(){
  const canvas = $("#starfield"); if(!canvas) return;
  const ctx = canvas.getContext("2d");
  let stars = [], W = 0, H = 0;
  function resize(){
    const r = canvas.parentElement.getBoundingClientRect();
    W = canvas.width = Math.max(300, r.width);
    H = canvas.height = Math.max(300, canvas.parentElement.offsetHeight);
    stars = Array.from({length:Math.min(260, W/6)},()=>({
      x:Math.random()*W, y:Math.random()*H, r:Math.random()*1.5+.4,
      p:Math.random()*Math.PI*2, s:.4+Math.random()*1.1
    }));
  }
  resize(); addEventListener("resize", resize);
  (function draw(now){
    ctx.clearRect(0,0,W,H);
    stars.forEach(s=>{
      const tw = state.prefs.pause ? .8 : .55 + .45*Math.sin(now/900*s.s + s.p);
      ctx.beginPath(); ctx.arc(s.x,s.y,s.r,0,7);
      ctx.fillStyle = "rgba(247,243,234," + (0.75*tw) + ")"; ctx.fill();
    });
    requestAnimationFrame(draw);
  })(0);
}

/* ---------- Auth ---------- */
function setAuthMode(mode){
  ui.authMode = mode;
  $("#tabLogin").classList.toggle("is-active", mode==="login");
  $("#tabSignup").classList.toggle("is-active", mode==="signup");
  $("#loginForm").hidden = mode !== "login";
  $("#signupForm").hidden = mode !== "signup";
  $("#authTitle").textContent = t(mode==="login" ? "auth_login_h" : "auth_signup_h");
  $("#authSub").textContent = t(mode==="login" ? "auth_login_sub" : "auth_signup_sub");
}
function startSession(email){
  state.session = {email, lastActive:Date.now()};
  save(); updateHeaderAuth();
}
function doLogout(msg){
  const a = me(); if(a){ logActivity("Logged out"); }
  state.session = null; save();
  showView("landing");
  if(msg) toast(msg);
}
function enterApp(panel){
  if(!me()){ showView("auth"); return; }
  ui.panel = panel || "overview";
  showView("app");
}
const validEmail = e => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);

/* ---------- Dashboard shell ---------- */
function openAlerts(a){ return a.alerts.filter(al=>al.status!=="resolved"); }
function renderApp(){
  const a = me(); if(!a) return;
  runDetection(a, true);
  $("#sideCompany").textContent = locText(a.company);
  const latest = latestAssessment(a);
  $("#sideMeta").textContent = (a.isDemo ? t("demo_tag") + " · " : "") +
    (latest ? t("kpi_score") + " " + latest.score + "/100" : t("no_assessment").split(".")[0]);
  const pic = $("#sidePic"), fb = $("#sidePicFallback");
  if(a.pic){ pic.src = a.pic; pic.hidden = false; fb.hidden = true; }
  else { pic.hidden = true; fb.hidden = false;
         fb.textContent = a.company.replace(/\(.*?\)/g,"").trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase() || "SN"; }
  $$("#appNav button").forEach(b=>b.classList.toggle("is-active", b.dataset.panel===ui.panel));
  const activeNav = $("#appNav button.is-active"), navBox = $("#appNav");
  if(activeNav && navBox && innerWidth<=980)
    navBox.scrollLeft = activeNav.offsetLeft - (navBox.clientWidth - activeNav.offsetWidth)/2;
  const ab = $("#alertBadge"), open = openAlerts(a).length;
  ab.hidden = open===0; ab.textContent = open;
  renderNotifications();
  renderReminder();
  const host = $("#panelHost");
  const renderers = {overview:renderOverview, assessment:renderAssessment, plan:renderPlan,
    network:renderNetwork, logs:renderLogs, incidents:renderIncidents,
    threats:renderThreats, scoreboard:renderScoreboard, profile:renderProfile, help:renderHelp};
  host.innerHTML = (renderers[ui.panel] || renderOverview)(a);
  bindPanel(a);
}
function renderNotifications(){
  const a = me(); if(!a) return;
  const unread = a.notifications.filter(n=>!n.read).length;
  const badge = $("#notifBadge");
  badge.hidden = unread===0; badge.textContent = unread;
  $("#notifList").innerHTML = a.notifications.length ? a.notifications.map(n=>`
    <div class="notif-item ${n.read?"":"is-unread"}">
      <strong>${esc(locText(n.title))}</strong><br>${esc(locText(n.body))}
      <small>${fmtDateTime(n.time)}</small>
      ${n.read?"":`<button type="button" data-notif-read="${n.id}">${esc(t("d_mark_read"))}</button>`}
    </div>`).join("") : `<p class="empty-note">${esc(t("no_alerts"))}</p>`;
}
function renderReminder(){
  const a = me(), banner = $("#reminderBanner");
  if(!a || !a.nextAssessment){ banner.hidden = true; return; }
  const due = new Date(a.nextAssessment + "T09:00:00");
  const days = Math.ceil((due - Date.now())/DAY);
  if(days > 7){ banner.hidden = true; return; }
  banner.hidden = false;
  banner.innerHTML = `<span>${days<=0 ? esc(t("reminder_due"))
      : esc(t("reminder_soon")) + " <strong>" + fmtDate(a.nextAssessment) + "</strong>."}</span>
    <button class="mini-btn" type="button" data-goto-panel="assessment">${esc(t("retake"))}</button>`;
}

/* Filtering and sorting shared by record tables */
function matchesSearch(obj){
  if(!ui.search) return true;
  return JSON.stringify(obj).toLowerCase().includes(ui.search.toLowerCase());
}
function matchesDate(iso){
  if(ui.dateFilter==="all" || !iso) return true;
  const d = new Date(iso), now = new Date();
  if(ui.dateFilter==="today") return d.toDateString() === now.toDateString();
  return (now - d) <= (+ui.dateFilter)*DAY;
}
function sortRows(rows, table){
  if(ui.sort.table !== table) return rows;
  const {key, dir} = ui.sort;
  return [...rows].sort((x,y)=>{
    const a = x[key], b = y[key];
    if(typeof a === "number" && typeof b === "number") return (a-b)*dir;
    return String(a??"").localeCompare(String(b??""))*dir;
  });
}
function th(label, table, key){
  const active = ui.sort.table===table && ui.sort.key===key;
  return `<th class="sortable" data-sort-table="${table}" data-sort-key="${key}">${esc(label)}${active?`<span class="sort-arrow">${ui.sort.dir===1?"▲":"▼"}</span>`:""}</th>`;
}
const tagFor = p => `<span class="tag tag-${p}">${esc(t(p))}</span>`;
function scoreDial(score){
  const circ = 2*Math.PI*62, filled = circ*score/100;
  const color = score<50 ? "var(--crimson)" : score<75 ? "var(--orange)" : "var(--good)";
  return `<svg class="score-dial" viewBox="0 0 150 150" aria-label="${score} / 100">
    <circle cx="75" cy="75" r="62" fill="none" stroke="var(--hairline)" stroke-width="11"/>
    <circle cx="75" cy="75" r="62" fill="none" stroke="${color}" stroke-width="11" stroke-linecap="round"
      stroke-dasharray="${filled} ${circ}" transform="rotate(-90 75 75)"/>
    <text x="75" y="90" text-anchor="middle" class="dial-num">${score}</text></svg>`;
}
function progressChart(a){
  const list = a.assessments;
  if(list.length < 2) return `<p class="empty-note">${esc(t("no_assessment"))}</p>`;
  const W=640,H=250,padL=44,padR=30,padT=42,padB=44;
  const x = i => padL + i*(W-padL-padR)/(list.length-1);
  const y = s => padT + (100-s)/100*(H-padT-padB);
  const points = list.map((as,i)=> x(i)+","+y(as.score)).join(" ");
  const grid = [0,25,50,75,100].map(g=>`
    <line x1="${padL}" y1="${y(g)}" x2="${W-padR}" y2="${y(g)}" stroke="var(--hairline)" stroke-dasharray="3 5"/>
    <text x="${padL-10}" y="${y(g)+5}" text-anchor="end">${g}</text>`).join("");
  const dots = list.map((as,i)=>`
    <circle cx="${x(i)}" cy="${y(as.score)}" r="${i===list.length-1?8:6}"
      fill="${i===list.length-1?"var(--orange)":"var(--card)"}" stroke="var(--terracotta)" stroke-width="2.5"/>
    <text class="chart-score" x="${x(i)}" y="${y(as.score)-18}" text-anchor="middle">${as.score}</text>
    <text x="${x(i)}" y="${H-14}" text-anchor="middle">${fmtDate(as.date)}</text>`).join("");
  return `<svg class="chart-svg" viewBox="0 0 ${W} ${H}" role="img" aria-label="Score progress chart">
    ${grid}
    <polyline points="${points}" fill="none" stroke="var(--orange)" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    ${dots}</svg>`;
}

/* ---------- Overview ---------- */
function renderOverview(a){
  const latest = latestAssessment(a);
  const steps = planSteps(a);
  const doneSteps = steps.filter(s=>s.done).length;
  const high = latest ? latest.risks.filter(r=>r.priority==="high").length : 0;
  const verdict = !latest ? null : latest.score<50 ? ["verdict_low","verdict_low_p"]
                 : latest.score<75 ? ["verdict_mid","verdict_mid_p"] : ["verdict_high","verdict_high_p"];
  const w = a.widgets;
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(locText(a.company))}</p>
    <h2>${esc(t("overview_h"))}</h2><p>${esc(t("overview_p"))}</p></div>
  <div class="kpi-row">
    <div class="kpi"><p class="kpi-num">${latest?latest.score:"-"}</p><p class="kpi-label">${esc(t("kpi_score"))} / 100</p></div>
    <div class="kpi"><p class="kpi-num">${high}</p><p class="kpi-label">${esc(t("kpi_high"))}</p></div>
    <div class="kpi"><p class="kpi-num">${openAlerts(a).length}</p><p class="kpi-label">${esc(t("kpi_alerts"))}</p></div>
    <div class="kpi"><p class="kpi-num">${a.network.filter(n=>n.status==="online").length}</p><p class="kpi-label">${esc(t("kpi_online"))}</p></div>
  </div>
  <div class="widget-grid">
    ${w.score?`<div class="widget"><h3>${esc(t("score_title"))}</h3><p class="widget-sub">${esc(t("score_sub"))}</p>
      ${latest?`<div class="score-big">${scoreDial(latest.score)}
        <div class="score-words"><p class="score-verdict">${esc(t(verdict[0]))}</p><p>${esc(t(verdict[1]))}</p>
        <button class="arrow-link" type="button" data-goto-panel="assessment">${esc(t("retake"))}</button></div></div>`
      :`<p class="empty-note">${esc(t("no_assessment"))}</p>
        <button class="pill-btn pill-solid" type="button" data-goto-panel="assessment">${esc(t("start_assessment"))}</button>`}
    </div>`:""}
    ${w.risks?`<div class="widget"><h3>${esc(t("risks_title"))}</h3><p class="widget-sub">${esc(t("risks_sub"))}</p>
      ${latest && latest.risks.length ? latest.risks.slice(0,4).map(r=>{
        const q = QUESTIONS.find(x=>x.id===r.qid);
        return `<div class="risk-item"><span class="risk-dot risk-${r.priority}"></span>
          <div><h4>${esc(lang()==="ur"?q.riskUr:q.risk)}</h4>
          <p>${esc(lang()==="ur"?q.fixUr[0]:q.fix[0])}</p></div>${tagFor(r.priority)}</div>`;
      }).join("") : `<p class="empty-note">${esc(t("no_risks"))}</p>`}
    </div>`:""}
    ${w.alerts?`<div class="widget"><h3>${esc(t("alerts_title"))}</h3><p class="widget-sub">${esc(t("alerts_sub"))}</p>
      ${openAlerts(a).length ? openAlerts(a).slice(0,4).map(al=>`
        <div class="risk-item"><span class="risk-dot risk-${al.severity}"></span>
          <div><h4>${esc(alertTitle(al))}</h4><p>${fmtDateTime(al.created)} · ${esc(t("alert_"+al.status))}</p></div>
          ${tagFor(al.severity)}</div>`).join("")
      : `<p class="empty-note">${esc(t("no_alerts"))}</p>`}
      <button class="arrow-link" type="button" data-goto-panel="logs">${esc(t("d_logs"))}</button>
    </div>`:""}
    ${w.network?`<div class="widget"><h3>${esc(t("network_title"))}</h3><p class="widget-sub">${esc(t("network_sub"))}</p>
      ${a.network.slice(0,5).map(n=>`
        <div class="risk-item"><span class="status-dot dot-${n.status}" style="margin-top:9px"></span>
          <div><h4>${esc(locText(n.name))}</h4><p>${esc(locText(n.device))} · ${esc(n.ip)}</p></div>
          <span class="tag ${n.status==="online"?"tag-good":n.status==="blocked"?"tag-high":"tag-grey"}">${esc(t(n.status))}</span></div>`).join("")}
      <button class="arrow-link" type="button" data-goto-panel="network">${esc(t("d_network"))}</button>
    </div>`:""}
    ${w.progress?`<div class="widget widget-wide"><h3>${esc(t("progress_title"))}</h3>
      <p class="widget-sub">${esc(t("progress_sub"))}</p>${progressChart(a)}</div>`:""}
    ${w.plan?`<div class="widget widget-wide"><h3>${esc(t("plan_title"))}</h3><p class="widget-sub">${esc(t("plan_sub"))}</p>
      ${steps.length?`<p><strong>${doneSteps} / ${steps.length}</strong> ${esc(t("plan_done_of"))}</p>
        <div class="progress-bar"><div class="progress-fill" style="width:${Math.round(100*doneSteps/steps.length)}%"></div></div>
        <button class="arrow-link" type="button" data-goto-panel="plan">${esc(t("view_plan"))}</button>`
      :`<p class="empty-note">${esc(t("no_risks"))}</p>`}
    </div>`:""}
    <div class="widget widget-wide"><h3>${esc(t("customize"))}</h3><p class="widget-sub">${esc(t("customize_sub"))}</p>
      ${["score","risks","alerts","network","progress","plan"].map(k=>`
        <div class="toggle-row"><span>${esc(t("w_"+k))}</span>
          <label class="switch"><input type="checkbox" data-widget="${k}" ${w[k]?"checked":""}><span></span></label></div>`).join("")}
    </div>
    <div class="widget widget-wide"><h3>${esc(t("activity_title"))}</h3><p class="widget-sub">${esc(t("activity_sub"))}</p>
      ${a.activity.filter(x=>matchesSearch(x)&&matchesDate(x.time)).slice(0,8).map(x=>`
        <div class="activity-item"><span class="risk-dot risk-low"></span><span>${esc(locText(x.text))}</span>
        <small>${fmtDateTime(x.time)}</small></div>`).join("") || `<p class="empty-note">${esc(t("search_none"))}</p>`}
    </div>
  </div>`;
}

/* ---------- Assessment panel ---------- */
const ACTIVITY_KEYS = ["website","payments","customerData","staffDevices","cloud","wifi","social"];
const TYPE_KEYS = ["retail","clinic","school","office","online","restaurant","other"];
const SIZES = ["1-5","6-10","11-25","26-50","50+"];
function renderAssessment(a){
  const p = a.profile, qs = applicableQuestions(p), latest = latestAssessment(a);
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_assessment"))}</p>
    <h2>${esc(t("assessment_h"))}</h2><p>${esc(t("assessment_p"))}</p></div>

  <div class="form-card"><h3>${esc(t("business_h"))}</h3><p class="widget-sub">${esc(t("business_sub"))}</p>
    <form id="businessForm">
      <div class="form-grid">
        <label class="field"><span>${esc(t("biz_type"))}</span>
          <select id="bizType">${TYPE_KEYS.map(k=>`<option value="${k}" ${p.type===k?"selected":""}>${esc(t("type_"+k))}</option>`).join("")}</select></label>
        <label class="field"><span>${esc(t("biz_size"))}</span>
          <select id="bizSize">${SIZES.map(s=>`<option value="${s}" ${p.size===s?"selected":""}>${s}</option>`).join("")}</select></label>
        <label class="field"><span>${esc(t("biz_city"))}</span>
          <input type="text" id="bizCity" value="${esc(p.city)}" placeholder="Lahore"></label>
      </div>
      <p class="field" style="margin-bottom:4px"><span>${esc(t("biz_activities"))}</span></p>
      <div class="check-grid">
        ${ACTIVITY_KEYS.map(k=>`
          <label class="check-card"><input type="checkbox" name="activity" value="${k}" ${p.activities.includes(k)?"checked":""}>
            <span>${esc(t("act_"+k))}<small>${esc(t("act_"+k+"_s"))}</small></span></label>`).join("")}
      </div>
      <button class="pill-btn pill-outline" type="submit">${esc(t("save_business"))}</button>
    </form>
  </div>

  <div class="form-card"><h3>${esc(t("questions_h"))} (${qs.length})</h3>
    <p class="widget-sub">${esc(t("questions_sub"))}</p>
    <form id="assessmentForm">
      ${qs.map((q,i)=>`
      <div class="q-item" data-qid="${q.id}">
        <p class="q-cat">${i+1} · ${esc(locText(q.cat))}</p>
        <h4>${esc(lang()==="ur"?q.ur:q.en)}</h4>
        <p class="q-why">${esc(lang()==="ur"?q.whyUr:q.why)}</p>
        <div class="seg" role="group" aria-label="${esc(q.id)}">
          <button type="button" data-answer="${q.id}" data-val="1" class="${ui.answers[q.id]===1?"is-on":""}">${esc(t("yes"))}</button>
          <button type="button" data-answer="${q.id}" data-val="0.5" class="${ui.answers[q.id]===0.5?"is-on":""}">${esc(t("partly"))}</button>
          <button type="button" data-answer="${q.id}" data-val="0" class="${ui.answers[q.id]===0?"is-on":""}">${esc(t("no"))}</button>
        </div>
      </div>`).join("")}
      <p class="form-error" id="assessmentError" hidden style="color:var(--crimson)"></p>
      <button class="pill-btn pill-solid pill-lg" type="submit" style="margin-top:30px">${esc(t("submit_assessment"))}</button>
    </form>
  </div>
  ${latest ? renderResult(a, latest) : ""}`;
}
function renderResult(a, latest){
  const verdict = latest.score<50 ? ["verdict_low","verdict_low_p"]
                : latest.score<75 ? ["verdict_mid","verdict_mid_p"] : ["verdict_high","verdict_high_p"];
  return `
  <div class="form-card" id="resultCard"><h3>${esc(t("result_h"))}</h3>
    <p class="widget-sub">${fmtDate(latest.date)} · ${esc(t("type_"+(latest.profile?.type||a.profile.type)))} · ${esc(latest.profile?.size||a.profile.size)}</p>
    <div class="score-big">${scoreDial(latest.score)}
      <div class="score-words"><p class="score-verdict">${esc(t("result_score"))} ${latest.score} / 100. ${esc(t(verdict[0]))}.</p>
      <p>${esc(t(verdict[1]))}</p></div></div>
    <h3 style="margin-top:44px">${esc(t("risks_h"))}</h3>
    ${latest.risks.length ? latest.risks.map(r=>{
      const q = QUESTIONS.find(x=>x.id===r.qid);
      return `<div class="risk-item"><span class="risk-dot risk-${r.priority}"></span>
        <div><h4>${esc(lang()==="ur"?q.riskUr:q.risk)}</h4>
        <p>${esc(lang()==="ur"?q.whyUr:q.why)}</p></div>${tagFor(r.priority)}</div>`;
    }).join("") : `<p class="empty-note">${esc(t("no_risks"))}</p>`}
    <div class="panel-actions" style="margin-top:30px">
      <button class="pill-btn pill-solid" type="button" data-goto-panel="plan">${esc(t("view_plan"))}</button>
      <button class="tool-btn" type="button" id="exportAssessmentBtn">${esc(t("export_assessment"))}</button>
    </div>
  </div>`;
}

/* ---------- Plan and progress panel ---------- */
function renderPlan(a){
  const steps = planSteps(a), done = steps.filter(s=>s.done).length;
  const list = a.assessments;
  const prev = list.length>1 ? list[list.length-2] : null;
  const curr = latestAssessment(a);
  const change = (prev && curr) ? curr.score - prev.score : null;
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_plan"))}</p>
    <h2>${esc(t("plan_h"))}</h2><p>${esc(t("plan_p"))}</p></div>
  <div class="widget-grid">
    <div class="widget widget-wide"><h3>${esc(t("plan_title"))}</h3>
      <p class="widget-sub"><strong>${done} / ${steps.length}</strong> ${esc(t("plan_done_of"))}</p>
      <div class="progress-bar"><div class="progress-fill" style="width:${steps.length?Math.round(100*done/steps.length):0}%"></div></div>
      ${steps.length ? steps.map(s=>`
        <div class="plan-step ${s.done?"is-done":""}">
          <input type="checkbox" data-plan-step="${s.id}" ${s.done?"checked":""} aria-label="${esc(s.text)}">
          <div><h4>${esc(s.title)}</h4><p>${esc(s.text)}</p></div>${tagFor(s.priority)}
        </div>`).join("")
      : `<p class="empty-note">${esc(t("no_risks"))}</p>
         <button class="pill-btn pill-solid" type="button" data-goto-panel="assessment">${esc(t("start_assessment"))}</button>`}
    </div>
    <div class="widget widget-wide"><h3>${esc(t("progress_h"))}</h3><p class="widget-sub">${esc(t("progress_p"))}</p>
      ${prev&&curr?`<div class="kpi-row" style="grid-template-columns:repeat(3,1fr)">
        <div class="kpi"><p class="kpi-num">${prev.score}</p><p class="kpi-label">${esc(t("prev_score"))} · ${fmtDate(prev.date)}</p></div>
        <div class="kpi"><p class="kpi-num">${curr.score}</p><p class="kpi-label">${esc(t("curr_score"))} · ${fmtDate(curr.date)}</p></div>
        <div class="kpi"><p class="kpi-num" style="color:${change>=0?"var(--good)":"var(--crimson)"}">${change>=0?"+":""}${change}</p><p class="kpi-label">${esc(t("change"))}</p></div>
      </div>`:""}
      ${progressChart(a)}
    </div>
    <div class="widget widget-wide"><h3>${esc(t("schedule_h"))}</h3><p class="widget-sub">${esc(t("schedule_p"))}</p>
      <form id="scheduleForm" class="note-form">
        <label class="field" style="flex:1;min-width:220px;margin:0"><span>${esc(t("next_date"))}</span>
          <input type="date" id="nextDateInput" value="${esc(a.nextAssessment||"")}" required></label>
        <button class="pill-btn pill-solid" type="submit" style="align-self:flex-end">${esc(t("save_date"))}</button>
      </form>
    </div>
  </div>`;
}

/* ---------- Network panel ---------- */
function renderNetwork(a){
  let rows = a.network.filter(n=>matchesSearch(n));
  rows = sortRows(rows,"network");
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_network"))}</p>
    <h2>${esc(t("network_h"))}</h2><p>${esc(t("network_p"))}</p></div>
  <div class="table-wrap"><table><thead><tr>
    ${th(t("th_user"),"network","name")}${th(t("th_device"),"network","device")}
    ${th(t("th_ip"),"network","ip")}${th(t("th_status"),"network","status")}
    ${th(t("th_last"),"network","last")}<th>${esc(t("th_note"))}</th><th>${esc(t("th_action"))}</th>
  </tr></thead><tbody>
  ${rows.length ? rows.map(n=>`<tr>
    <td><span class="cell-main">${esc(locText(n.name))}</span><div class="cell-sub">${esc(n.user)}</div></td>
    <td>${esc(locText(n.device))}</td><td>${esc(n.ip)}</td>
    <td><span class="status-dot dot-${n.status}"></span>${esc(t(n.status))}</td>
    <td>${timeAgo(n.last)}<div class="cell-sub">${fmtDateTime(n.last)}</div></td>
    <td>${esc(locText(n.note))}</td>
    <td>${n.status==="blocked"
      ? `<button class="mini-btn" type="button" data-net-toggle="${n.id}">${esc(t("unblock"))}</button>`
      : `<button class="mini-btn is-danger" type="button" data-net-toggle="${n.id}">${esc(t("block"))}</button>`}</td>
  </tr>`).join("") : `<tr><td colspan="7" class="empty-note">${esc(t("search_none"))}</td></tr>`}
  </tbody></table></div>`;
}

/* ---------- Logs and alerts panel ---------- */
function renderLogs(a){
  let alerts = a.alerts.filter(al=>matchesSearch(al)&&matchesDate(al.created));
  alerts = sortRows(alerts,"alerts");
  let logs = a.logs.filter(l=>matchesSearch(l)&&matchesDate(l.time));
  logs = sortRows(logs,"logs");
  const evLabel = {success:"ev_success",failed:"ev_failed",access:"ev_access"};
  const resLabel = {allowed:"res_ok",denied:"res_denied",pending:"res_pending"};
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_logs"))}</p>
    <h2>${esc(t("logs_h"))}</h2><p>${esc(t("logs_p"))}</p></div>

  <h3 style="font-size:28px;margin-bottom:20px">${esc(t("alerts_h"))} (${openAlerts(a).length})</h3>
  <div class="table-wrap" style="margin-bottom:44px"><table><thead><tr>
    ${th(t("th_incident"),"alerts","title")}${th(t("th_severity"),"alerts","severity")}
    ${th(t("th_time"),"alerts","created")}${th(t("th_status"),"alerts","status")}<th>${esc(t("th_action"))}</th>
  </tr></thead><tbody>
  ${alerts.length ? alerts.map(al=>`<tr>
    <td><span class="cell-main">${esc(alertTitle(al))}</span><div class="cell-sub">${esc(alertDetail(al))}</div></td>
    <td>${tagFor(al.severity)}</td>
    <td>${fmtDateTime(al.created)}</td>
    <td><span class="tag ${al.status==="resolved"?"tag-good":al.status==="new"?"tag-high":"tag-medium"}">${esc(t("alert_"+al.status))}</span></td>
    <td><div style="display:flex;gap:8px;flex-wrap:wrap">
      ${al.status==="new"?`<button class="mini-btn" type="button" data-alert-status="${al.id}:acknowledged">${esc(t("acknowledge"))}</button>`:""}
      ${al.status!=="resolved"?`<button class="mini-btn" type="button" data-alert-status="${al.id}:resolved">${esc(t("resolve"))}</button>`
        :`<button class="mini-btn" type="button" data-alert-status="${al.id}:new">${esc(t("reopen"))}</button>`}
      <button class="mini-btn" type="button" data-alert-incident="${al.id}">${esc(t("make_incident"))}</button>
    </div></td>
  </tr>`).join("") : `<tr><td colspan="5" class="empty-note">${esc(t("search_none"))}</td></tr>`}
  </tbody></table></div>

  <div class="panel-actions"><h3 style="font-size:28px">${esc(t("d_logs"))}</h3><span class="spacer"></span>
    <button class="tool-btn" type="button" id="exportLogsBtn">${esc(t("export_logs"))}</button></div>
  <div class="table-wrap"><table><thead><tr>
    ${th(t("th_time"),"logs","time")}${th(t("th_user"),"logs","user")}
    ${th(t("th_event"),"logs","type")}${th(t("th_ip"),"logs","ip")}
    ${th(t("th_device"),"logs","device")}${th(t("th_result"),"logs","result")}
  </tr></thead><tbody>
  ${logs.length ? logs.map(l=>`<tr>
    <td>${fmtDateTime(l.time)}</td>
    <td><span class="cell-main">${esc(l.user)}</span></td>
    <td><span class="status-dot ${l.type==="success"?"dot-success":l.type==="failed"?"dot-failed":"dot-access"}"></span>${esc(t(evLabel[l.type]))}</td>
    <td>${esc(l.ip)}</td><td>${esc(locText(l.device))}</td>
    <td>${esc(t(resLabel[l.result]))}</td>
  </tr>`).join("") : `<tr><td colspan="6" class="empty-note">${esc(t("search_none"))}</td></tr>`}
  </tbody></table></div>`;
}

/* ---------- Incidents panel ---------- */
function renderIncidents(a){
  let rows = a.incidents.filter(i=>matchesSearch(i)&&matchesDate(i.created));
  rows = sortRows(rows,"incidents");
  const stLabel = {open:"st_open",investigating:"st_investigating",resolved:"st_resolved"};
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_incidents"))}</p>
    <h2>${esc(t("incidents_h"))}</h2><p>${esc(t("incidents_p"))}</p></div>
  <div class="form-card"><h3>${esc(t("new_incident"))}</h3>
    <form id="incidentForm" class="note-form">
      <input class="inline-input" id="incTitle" placeholder="${esc(t("inc_title"))}" required style="flex:2">
      <select class="inline-select" id="incPriority" aria-label="${esc(t("inc_priority"))}">
        <option value="high">${esc(t("high"))}</option>
        <option value="medium" selected>${esc(t("medium"))}</option>
        <option value="low">${esc(t("low"))}</option></select>
      <select class="inline-select" id="incAssignee" aria-label="${esc(t("inc_assign"))}">
        ${ANALYSTS.map(n=>`<option>${esc(n)}</option>`).join("")}</select>
      <button class="pill-btn pill-solid" type="submit">${esc(t("add"))}</button>
    </form>
  </div>
  <div class="panel-actions"><span class="spacer"></span>
    <button class="tool-btn" type="button" id="exportIncidentsBtn">${esc(t("export_incidents"))}</button></div>
  <div class="table-wrap"><table><thead><tr>
    ${th(t("th_incident"),"incidents","title")}${th(t("th_priority"),"incidents","priority")}
    ${th(t("th_assigned"),"incidents","assignee")}${th(t("th_status"),"incidents","status")}
    ${th(t("th_created"),"incidents","created")}
  </tr></thead><tbody>
  ${rows.length ? rows.map(i=>`<tr>
    <td style="min-width:300px"><span class="cell-main">${esc(locText(i.title))}</span>
      <div class="incident-notes">
        ${i.notes.map(n=>`<p>${esc(locText(n.text))}<br><small>${esc(n.by)} · ${fmtDateTime(n.time)}</small></p>`).join("")}
      </div>
      <form class="note-form" data-note-form="${i.id}">
        <input class="inline-input" name="note" placeholder="${esc(t("note_ph"))}" required>
        <button class="mini-btn" type="submit">${esc(t("add_note"))}</button>
      </form></td>
    <td>${tagFor(i.priority)}</td>
    <td><select class="inline-select" data-inc-assignee="${i.id}" aria-label="${esc(t("inc_assign"))}">
      ${ANALYSTS.map(n=>`<option ${i.assignee===n?"selected":""}>${esc(n)}</option>`).join("")}</select></td>
    <td><select class="inline-select" data-inc-status="${i.id}" aria-label="${esc(t("th_status"))}">
      ${["open","investigating","resolved"].map(s=>`<option value="${s}" ${i.status===s?"selected":""}>${esc(t(stLabel[s]))}</option>`).join("")}</select></td>
    <td>${fmtDateTime(i.created)}</td>
  </tr>`).join("") : `<tr><td colspan="5" class="empty-note">${esc(t("search_none"))}</td></tr>`}
  </tbody></table></div>`;
}

/* ---------- Threat intelligence panel ---------- */
function renderThreats(a){
  let rows = a.threats.filter(x=>matchesSearch(x)&&matchesDate(x.seen));
  rows = sortRows(rows,"threats");
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_threats"))}</p>
    <h2>${esc(t("threats_h"))}</h2><p>${esc(t("threats_p"))}</p></div>
  <div class="table-wrap"><table><thead><tr>
    ${th(t("th_threat"),"threats","value")}${th(t("th_kind"),"threats","kind")}
    ${th(t("th_severity"),"threats","severity")}<th>${esc(t("th_advice"))}</th>
    ${th(t("th_seen"),"threats","seen")}<th>${esc(t("th_action"))}</th>
  </tr></thead><tbody>
  ${rows.length ? rows.map(x=>`<tr>
    <td><span class="cell-main">${esc(lang()==="ur" && x.valueUr ? x.valueUr : locText(x.value))}</span></td>
    <td>${esc(t("kind_"+x.kind))}</td>
    <td>${tagFor(x.severity)}</td>
    <td style="min-width:280px">${esc(lang()==="ur" ? (x.adviceUr || locText(x.advice)) : locText(x.advice))}</td>
    <td>${fmtDate(x.seen)}</td>
    <td>${x.kind==="method"
      ? `<span class="tag tag-grey">${esc(t("teach_team"))}</span>`
      : x.blocked
        ? `<span class="tag tag-good">${esc(t("blocked"))}</span> <button class="mini-btn" type="button" data-threat-toggle="${x.id}">${esc(t("unblock"))}</button>`
        : `<button class="mini-btn is-danger" type="button" data-threat-toggle="${x.id}">${esc(t("block"))}</button>`}</td>
  </tr>`).join("") : `<tr><td colspan="6" class="empty-note">${esc(t("search_none"))}</td></tr>`}
  </tbody></table></div>`;
}

/* ---------- SOC analyst scoreboard ---------- */
function analystStats(a){
  return ANALYSTS.map(name=>{
    const mine = a.incidents.filter(i=>i.assignee===name);
    const resolved = mine.filter(i=>i.status==="resolved").length;
    const open = mine.length - resolved;
    const notes = mine.reduce((sum,i)=>sum+i.notes.filter(n=>n.by===name).length,0);
    const highResolved = mine.filter(i=>i.status==="resolved"&&i.priority==="high").length;
    return {name, assigned:mine.length, resolved, open, notes,
            points: resolved*10 + highResolved*5 + notes*2};
  }).sort((x,y)=>y.points-x.points);
}
function renderScoreboard(a){
  const rows = analystStats(a);
  const max = Math.max(1,...rows.map(r=>r.points));
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_scoreboard"))}</p>
    <h2>${esc(t("scoreboard_h"))}</h2><p>${esc(t("scoreboard_p"))}</p></div>
  <div class="table-wrap"><table><thead><tr>
    <th>#</th><th>${esc(t("th_analyst"))}</th><th>${esc(t("th_assigned2"))}</th>
    <th>${esc(t("th_resolved2"))}</th><th>${esc(t("th_open2"))}</th><th>${esc(t("notes"))}</th>
    <th>${esc(t("th_points"))}</th><th style="min-width:180px"></th>
  </tr></thead><tbody>
  ${rows.map((r,i)=>`<tr>
    <td><span class="cell-main">${i+1}</span></td>
    <td><span class="cell-main">${esc(r.name)}</span></td>
    <td>${r.assigned}</td><td>${r.resolved}</td><td>${r.open}</td><td>${r.notes}</td>
    <td><span class="cell-main">${r.points}</span></td>
    <td><div class="progress-bar" style="margin:6px 0"><div class="progress-fill" style="width:${Math.round(100*r.points/max)}%"></div></div></td>
  </tr>`).join("")}
  </tbody></table></div>`;
}

/* ---------- Profile and settings panel ---------- */
function renderProfile(a){
  const timeout = a.settings.timeoutMin;
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_profile"))}</p>
    <h2>${esc(t("profile_h"))}</h2><p>${esc(t("profile_p"))}</p></div>
  <div class="widget-grid">
    <div class="widget"><h3>${esc(t("company_name"))}</h3><p class="widget-sub">${esc(a.email)}</p>
      <form id="profileForm">
        <label class="field"><span>${esc(t("company_name"))}</span>
          <input type="text" id="profileCompany" value="${esc(a.company)}" required></label>
        <label class="field"><span>${esc(t("email_label"))}</span>
          <input type="email" value="${esc(a.email)}" disabled></label>
        <button class="pill-btn pill-solid" type="submit">${esc(t("save_profile"))}</button>
      </form>
      <h3 style="margin-top:40px">${esc(t("pic_h"))}</h3><p class="widget-sub">${esc(t("pic_sub"))}</p>
      <div style="display:flex;gap:22px;align-items:center;flex-wrap:wrap">
        ${a.pic?`<img class="pic-preview" src="${a.pic}" alt="">`:`<span class="side-pic-fallback" style="width:96px;height:96px;font-size:28px">${esc(a.company.slice(0,2).toUpperCase())}</span>`}
        <label class="pill-btn pill-outline" style="display:inline-block">${esc(t("pic_upload"))}
          <input type="file" id="picInput" accept="image/*" hidden></label>
      </div>
    </div>
    <div class="widget"><h3>${esc(t("change_pw_h"))}</h3><p class="widget-sub">${esc(t("f_pw_hint"))}</p>
      <form id="passwordForm">
        <label class="field"><span>${esc(t("current_pw"))}</span>
          <span class="pw-wrap"><input type="password" id="pwCurrent" autocomplete="current-password" required>
          <button type="button" class="pw-toggle" data-pw-toggle="pwCurrent">${esc(t("show"))}</button></span></label>
        <label class="field"><span>${esc(t("new_pw"))}</span>
          <span class="pw-wrap"><input type="password" id="pwNew" autocomplete="new-password" required>
          <button type="button" class="pw-toggle" data-pw-toggle="pwNew">${esc(t("show"))}</button></span></label>
        <label class="field"><span>${esc(t("confirm_pw"))}</span>
          <span class="pw-wrap"><input type="password" id="pwConfirm" autocomplete="new-password" required>
          <button type="button" class="pw-toggle" data-pw-toggle="pwConfirm">${esc(t("show"))}</button></span></label>
        <p class="form-error" id="pwError" hidden style="color:var(--crimson)"></p>
        <button class="pill-btn pill-solid" type="submit">${esc(t("change_pw_btn"))}</button>
      </form>
    </div>
    <div class="widget widget-wide"><h3>${esc(t("settings_h"))}</h3><p class="widget-sub">${esc(t("customize_sub"))}</p>
      <div class="toggle-row"><span>${esc(t("language"))}<small>${lang()==="ur"?"انگریزی / اردو":"English / Urdu"}</small></span>
        <select class="inline-select" id="langSelect">
          <option value="en" ${lang()==="en"?"selected":""}>English</option>
          <option value="ur" ${lang()==="ur"?"selected":""}>اردو</option></select></div>
      <div class="toggle-row"><span>${esc(t("theme"))}<small>${esc(t("theme_s"))}</small></span>
        <label class="switch"><input type="checkbox" id="themeToggle" ${state.prefs.theme==="dark"?"checked":""}><span></span></label></div>
      <div class="toggle-row"><span>${esc(t("timeout"))}<small>${esc(t("timeout_s"))}</small></span>
        <select class="inline-select" id="timeoutSelect">
          ${[1,5,15,30].map(m=>`<option value="${m}" ${timeout===m?"selected":""}>${m} ${esc(m===1?t("minute"):t("minutes"))}</option>`).join("")}
          <option value="0" ${timeout===0?"selected":""}>${esc(t("timeout_never"))}</option></select></div>
      <div class="toggle-row"><span>${esc(t("fullscreen"))}<small>${esc(t("fullscreen_s"))}</small></span>
        <button class="mini-btn" type="button" id="fullscreenBtn2">${esc(t("d_full"))}</button></div>
      <div class="toggle-row"><span>${esc(t("pause_anim"))}</span>
        <label class="switch"><input type="checkbox" id="pauseToggle" ${state.prefs.pause?"checked":""}><span></span></label></div>
      <div class="toggle-row"><span>${esc(t("big_text"))}</span>
        <label class="switch"><input type="checkbox" id="bigTextToggle" ${state.prefs.bigText?"checked":""}><span></span></label></div>
    </div>
    <div class="widget widget-wide"><h3>${esc(t("activity_title"))}</h3><p class="widget-sub">${esc(t("activity_sub"))}</p>
      ${a.activity.filter(x=>matchesSearch(x)&&matchesDate(x.time)).slice(0,15).map(x=>`
        <div class="activity-item"><span class="risk-dot risk-low"></span><span>${esc(locText(x.text))}</span>
        <small>${fmtDateTime(x.time)}</small></div>`).join("") || `<p class="empty-note">${esc(t("search_none"))}</p>`}
    </div>
    <div class="widget widget-wide"><h3>${esc(t("reset_h"))}</h3><p class="widget-sub">${esc(t("reset_p"))}</p>
      <button class="pill-btn pill-outline" type="button" id="resetDataBtn">${esc(t("reset_btn"))}</button>
    </div>
  </div>`;
}

/* ---------- Help panel ---------- */
function renderHelp(a){
  return `
  <div class="panel-head"><p class="eyebrow eyebrow-orange">${esc(t("d_help"))}</p>
    <h2>${esc(t("help_h"))}</h2><p>${esc(t("help_p"))}</p></div>
  <div class="help-grid">
    <div class="form-card"><h3>${esc(t("help_guide_h"))}</h3>
      ${[1,2,3,4,5].map(i=>`<p style="color:var(--muted);margin-bottom:16px;font-size:18px">${esc(t("guide"+i))}</p>`).join("")}
    </div>
    <div>
      <div class="form-card"><h3>${esc(t("help_contact_h"))}</h3>
        <p style="color:var(--muted);font-size:18px">${esc(t("help_contact_p"))}</p>
        <button class="arrow-link" type="button" id="helpContactBtn">${esc(t("menu_contact"))}</button>
      </div>
      <div class="form-card"><h3>${esc(t("help_limits_h"))}</h3>
        <p style="color:var(--muted);font-size:18px">${esc(t("help_limits_p"))}</p>
      </div>
    </div>
  </div>`;
}

/* ---------- CSV export ---------- */
function downloadCSV(filename, rows){
  const csv = rows.map(r=>r.map(c=>`"${String(c??"").replace(/"/g,'""')}"`).join(",")).join("\n");
  const url = URL.createObjectURL(new Blob(["\ufeff"+csv],{type:"text/csv"}));
  const link = document.createElement("a");
  link.href = url; link.download = filename; link.click();
  setTimeout(()=>URL.revokeObjectURL(url), 2000);
}

/* ---------- Refresh: add one new log event and re-run detection ---------- */
let refreshCount = 0;
const REFRESH_POOL = [
  {user:"fatima.noor",type:"success",ip:"192.168.1.21",device:"Phone - Android",result:"allowed"},
  {user:"ahmed.khan",type:"success",ip:"192.168.1.14",device:"Laptop - Windows",result:"allowed"},
  {user:"owner",type:"access",ip:"192.168.1.10",device:"Office PC",result:"allowed"},
  {user:"sara.ahmed",type:"success",ip:"192.168.1.23",device:"Phone - iPhone",result:"allowed"},
  {user:"ali.raza",type:"failed",ip:"185.220.14.9",device:"Unknown browser",result:"denied"},
  {user:"bilal.hussain",type:"success",ip:"192.168.1.30",device:"Tablet - Android",result:"allowed"},
  {user:"ali.raza",type:"failed",ip:"185.220.14.9",device:"Unknown browser",result:"denied"},
  {user:"ali.raza",type:"failed",ip:"185.220.14.9",device:"Unknown browser",result:"denied"}
];
function doRefresh(){
  const a = me(); if(!a) return;
  const ev = REFRESH_POOL[refreshCount % REFRESH_POOL.length]; refreshCount++;
  a.logs.unshift(Object.assign({id:uid(), time:new Date().toISOString()}, ev));
  const dev = a.network.find(n=>n.user===ev.user);
  if(dev && dev.status!=="blocked"){ dev.last = new Date().toISOString(); dev.status = "online"; }
  const added = runDetection(a, false);
  logActivity("Refreshed monitoring data" + (added? ", " + added + " new alert(s)" : ""));
  save(); renderApp();
  toast(t("refreshed"));
}

/* ---------- Panel event binding (delegation, rebound each render) ---------- */
function bindPanel(a){
  const host = $("#panelHost");
  host.onclick = e => {
    const goto = e.target.closest("[data-goto-panel]");
    if(goto){ ui.panel = goto.dataset.gotoPanel; renderApp(); window.scrollTo({top:0}); return; }
    const sortTh = e.target.closest("[data-sort-table]");
    if(sortTh){
      const table = sortTh.dataset.sortTable, key = sortTh.dataset.sortKey;
      if(ui.sort.table===table && ui.sort.key===key) ui.sort.dir *= -1;
      else ui.sort = {table, key, dir:1};
      renderApp(); return;
    }
    const ans = e.target.closest("[data-answer]");
    if(ans){
      ui.answers[ans.dataset.answer] = parseFloat(ans.dataset.val);
      $$("[data-answer]", host).forEach(b=>{
        if(b.dataset.answer===ans.dataset.answer) b.classList.toggle("is-on", b===ans);
      });
      ans.closest(".q-item").style.outline = "";
      return;
    }
    const pwT = e.target.closest("[data-pw-toggle]");
    if(pwT){ togglePassword(pwT); return; }
    const net = e.target.closest("[data-net-toggle]");
    if(net){
      const n = a.network.find(x=>x.id===net.dataset.netToggle);
      n.status = n.status==="blocked" ? "online" : "blocked";
      logActivity((n.status==="blocked"?"Blocked device: ":"Unblocked device: ") + n.name);
      save(); renderApp(); return;
    }
    const threat = e.target.closest("[data-threat-toggle]");
    if(threat){
      const x = a.threats.find(v=>v.id===threat.dataset.threatToggle);
      x.blocked = !x.blocked;
      logActivity((x.blocked?"Blocked threat: ":"Unblocked threat: ") + x.value);
      save(); renderApp(); return;
    }
    const alertSt = e.target.closest("[data-alert-status]");
    if(alertSt){
      const [id,status] = alertSt.dataset.alertStatus.split(":");
      const al = a.alerts.find(v=>v.id===id);
      al.status = status;
      logActivity("Alert " + status + ": " + al.title);
      save(); renderApp(); return;
    }
    const alertInc = e.target.closest("[data-alert-incident]");
    if(alertInc){
      const al = a.alerts.find(v=>v.id===alertInc.dataset.alertIncident);
      a.incidents.unshift({id:uid(), title:al.title, priority:al.severity,
        assignee:"Hadi Kashif", status:"open", created:new Date().toISOString(),
        notes:[{by:"SafeNest", text:al.detail, time:new Date().toISOString()}]});
      al.status = "acknowledged";
      logActivity("Incident created from alert: " + al.title);
      notify(t("incident_made"), alertTitle(al));
      save(); ui.panel = "incidents"; renderApp(); toast(t("incident_made")); return;
    }
    if(e.target.closest("#exportLogsBtn")){
      downloadCSV("safenest-logs.csv", [["Time","User","Event","IP","Device","Result"],
        ...a.logs.map(l=>[l.time,l.user,l.type,l.ip,l.device,l.result])]);
      logActivity("Exported logs CSV"); save(); return;
    }
    if(e.target.closest("#exportIncidentsBtn")){
      downloadCSV("safenest-incidents.csv", [["Title","Priority","Assigned","Status","Created","Notes"],
        ...a.incidents.map(i=>[i.title,i.priority,i.assignee,i.status,i.created,
          i.notes.map(n=>n.by+": "+n.text).join(" | ")])]);
      logActivity("Exported incidents CSV"); save(); return;
    }
    if(e.target.closest("#exportAssessmentBtn")){
      const latest = latestAssessment(a);
      if(latest) downloadCSV("safenest-assessment.csv", [["Date","Score","Risk","Priority"],
        ...latest.risks.map(r=>[latest.date,latest.score,
          (QUESTIONS.find(q=>q.id===r.qid)||{}).risk||r.qid, r.priority])]);
      logActivity("Exported assessment CSV"); save(); return;
    }
    if(e.target.closest("#fullscreenBtn2")){ toggleFullscreen(); return; }
    if(e.target.closest("#helpContactBtn")){
      showView("landing");
      setTimeout(()=>smoothScrollToEl($("#contact")), 60);
      return;
    }
    if(e.target.closest("#resetDataBtn")){
      const fresh = a.isDemo ? makeDemoAccount() : makeAccount(a.company, a.email, "keep-password");
      fresh.passHash = a.passHash; fresh.pic = a.pic;
      state.accounts[a.email] = fresh;
      ui.answers = {};
      save(); renderApp(); toast(t("data_reset")); return;
    }
  };
  host.onchange = e => {
    const widget = e.target.closest("[data-widget]");
    if(widget){ a.widgets[widget.dataset.widget] = widget.checked; save(); renderApp(); return; }
    const step = e.target.closest("[data-plan-step]");
    if(step){
      a.planDone[step.dataset.planStep] = step.checked;
      logActivity((step.checked?"Plan step done: ":"Plan step reopened: ") + step.dataset.planStep);
      save(); renderApp(); return;
    }
    const incStatus = e.target.closest("[data-inc-status]");
    if(incStatus){
      const inc = a.incidents.find(i=>i.id===incStatus.dataset.incStatus);
      inc.status = incStatus.value;
      logActivity("Incident " + inc.status + ": " + inc.title);
      if(inc.status==="resolved") notify(t("st_resolved"), locText(inc.title));
      save(); renderApp(); return;
    }
    const incAssignee = e.target.closest("[data-inc-assignee]");
    if(incAssignee){
      const inc = a.incidents.find(i=>i.id===incAssignee.dataset.incAssignee);
      inc.assignee = incAssignee.value;
      logActivity("Incident assigned to " + inc.assignee + ": " + inc.title);
      save(); renderApp(); return;
    }
    if(e.target.id === "picInput" && e.target.files[0]){
      const reader = new FileReader();
      reader.onload = () => {
        a.pic = reader.result;
        logActivity("Profile picture updated");
        save(); renderApp(); toast(t("profile_saved"));
      };
      reader.readAsDataURL(e.target.files[0]);
      return;
    }
    if(e.target.id === "langSelect"){
      state.prefs.lang = e.target.value; save(); applyI18n(); return;
    }
    if(e.target.id === "themeToggle"){
      state.prefs.theme = e.target.checked ? "dark" : "light";
      save(); applyPrefs(); return;
    }
    if(e.target.id === "timeoutSelect"){
      a.settings.timeoutMin = +e.target.value;
      if(state.session) state.session.lastActive = Date.now();
      logActivity("Session timeout set to " + (a.settings.timeoutMin || "never"));
      save(); toast(t("profile_saved")); return;
    }
    if(e.target.id === "pauseToggle"){
      state.prefs.pause = e.target.checked; save(); applyPrefs(); applyI18n(); return;
    }
    if(e.target.id === "bigTextToggle"){
      state.prefs.bigText = e.target.checked; save(); applyPrefs(); applyI18n(); return;
    }
  };
  host.onsubmit = e => {
    e.preventDefault();
    if(e.target.id === "businessForm"){
      a.profile = {
        type: $("#bizType").value, size: $("#bizSize").value, city: $("#bizCity").value.trim(),
        activities: $$("input[name=activity]:checked", host).map(i=>i.value)
      };
      /* Keep answers only for questions that still apply */
      const keep = {};
      applicableQuestions(a.profile).forEach(q=>{ if(q.id in ui.answers) keep[q.id]=ui.answers[q.id]; });
      ui.answers = keep;
      logActivity("Business details updated");
      save(); renderApp(); toast(t("business_saved")); return;
    }
    if(e.target.id === "assessmentForm"){
      const qs = applicableQuestions(a.profile);
      const missing = qs.filter(q=>!(q.id in ui.answers));
      if(missing.length){
        const err = $("#assessmentError");
        err.textContent = t("answer_all"); err.hidden = false;
        missing.forEach(q=>{
          const el = host.querySelector(`[data-qid="${q.id}"]`);
          if(el) el.style.outline = "2px dashed var(--crimson)";
        });
        host.querySelector(`[data-qid="${missing[0].id}"]`)?.scrollIntoView({behavior:"smooth",block:"center"});
        return;
      }
      const result = buildAssessment(a.profile, ui.answers);
      a.assessments.push(result);
      logActivity("Assessment completed, score " + result.score + " out of 100");
      notify(t("assessment_saved"), t("result_score") + " " + result.score + " / 100");
      save(); renderApp(); toast(t("assessment_saved"));
      setTimeout(()=>$("#resultCard")?.scrollIntoView({behavior:"smooth"}), 80);
      return;
    }
    if(e.target.id === "scheduleForm"){
      a.nextAssessment = $("#nextDateInput").value;
      logActivity("Reassessment scheduled for " + a.nextAssessment);
      notify(t("schedule_h"), t("next_date") + ": " + fmtDate(a.nextAssessment));
      save(); renderApp(); toast(t("date_saved")); return;
    }
    if(e.target.id === "incidentForm"){
      const title = $("#incTitle").value.trim(); if(!title) return;
      a.incidents.unshift({id:uid(), title, priority:$("#incPriority").value,
        assignee:$("#incAssignee").value, status:"open",
        created:new Date().toISOString(), notes:[]});
      logActivity("Incident created: " + title);
      save(); renderApp(); toast(t("incident_made")); return;
    }
    if(e.target.dataset.noteForm){
      const inc = a.incidents.find(i=>i.id===e.target.dataset.noteForm);
      const text = e.target.note.value.trim(); if(!text) return;
      inc.notes.push({by:inc.assignee, text, time:new Date().toISOString()});
      if(inc.status==="open") inc.status = "investigating";
      logActivity("Note added to incident: " + inc.title);
      save(); renderApp(); return;
    }
    if(e.target.id === "profileForm"){
      a.company = $("#profileCompany").value.trim() || a.company;
      logActivity("Profile updated");
      save(); renderApp(); toast(t("profile_saved")); return;
    }
    if(e.target.id === "passwordForm"){
      const err = $("#pwError");
      const cur = $("#pwCurrent").value, nw = $("#pwNew").value, cf = $("#pwConfirm").value;
      const fail = msg => { err.textContent = msg; err.hidden = false; };
      if(hashPw(cur) !== a.passHash) return fail(t("err_pw_current"));
      if(nw.length < 8) return fail(t("err_pw_short"));
      if(nw !== cf) return fail(t("err_pw_match"));
      a.passHash = hashPw(nw);
      logActivity("Password changed");
      save(); renderApp(); toast(t("pw_changed")); return;
    }
  };
}
function togglePassword(btn){
  const input = document.getElementById(btn.dataset.pwToggle);
  const show = input.type === "password";
  input.type = show ? "text" : "password";
  btn.textContent = show ? t("hide") : t("show");
}
function toggleFullscreen(){
  if(document.fullscreenElement) document.exitFullscreen();
  else document.documentElement.requestFullscreen?.().catch(()=>{});
}

/* ---------- Works screenshot lightbox ----------
   Cursor says "View" on a work card; clicking (or tapping, or Enter on the
   screenshot button) opens the full screen here. Esc / backdrop closes,
   arrows and prev/next move between the four screens. */
let lbIndex = 0, lbReturnFocus = null;
function workScreens(){
  return $$(".work-card").map(card => {
    const img = card.querySelector(".work-media img");
    const head = card.querySelector(".work-text h3");
    return { src: img ? img.getAttribute("src") : "",
             alt: img ? img.alt : "",
             title: head ? head.textContent.trim() : "" };
  });
}
function refreshLightboxCaption(){
  const box = $("#lightbox");
  if(!box || box.hidden) return;
  const screens = workScreens(), cur = screens[lbIndex];
  if(!cur) return;
  $("#lightboxTitle").textContent = cur.title;
  $("#lightboxCount").textContent = (lbIndex+1) + " / " + screens.length;
  $("#lightboxImg").alt = cur.alt;
}
function showLightbox(i){
  const screens = workScreens();
  if(!screens.length) return;
  lbIndex = (i + screens.length) % screens.length;
  const img = $("#lightboxImg");
  img.src = screens[lbIndex].src;
  refreshLightboxCaption();
}
function openLightbox(i, opener){
  const box = $("#lightbox"); if(!box) return;
  lbReturnFocus = opener || document.activeElement;
  box.hidden = false;
  document.body.classList.add("lightbox-open");
  showLightbox(i);
  $("#lightboxClose").focus();
}
function closeLightbox(){
  const box = $("#lightbox"); if(!box || box.hidden) return;
  box.hidden = true;
  document.body.classList.remove("lightbox-open");
  if(lbReturnFocus && lbReturnFocus.focus) lbReturnFocus.focus();
}
function wireLightbox(){
  const box = $("#lightbox"); if(!box) return;
  $$(".work-card").forEach((card, i) => {
    card.addEventListener("click", e => {
      if(e.target.closest("a, button:not([data-work-view])")) return;
      openLightbox(i, card.querySelector("[data-work-view]"));
    });
  });
  $("#lightboxClose").addEventListener("click", closeLightbox);
  $("#lightboxPrev").addEventListener("click", () => showLightbox(lbIndex-1));
  $("#lightboxNext").addEventListener("click", () => showLightbox(lbIndex+1));
  box.querySelector("[data-lb-close]").addEventListener("click", closeLightbox);
  addEventListener("keydown", e => {
    if(box.hidden) return;
    if(e.key === "Escape"){ e.preventDefault(); closeLightbox(); }
    else if(e.key === "ArrowRight"){ e.preventDefault(); showLightbox(lbIndex + (lang()==="ur" ? -1 : 1)); }
    else if(e.key === "ArrowLeft"){ e.preventDefault(); showLightbox(lbIndex + (lang()==="ur" ? 1 : -1)); }
    else if(e.key === "Tab"){
      const btns = [$("#lightboxClose"), $("#lightboxPrev"), $("#lightboxNext")];
      const at = btns.indexOf(document.activeElement);
      e.preventDefault();
      const next = e.shiftKey ? (at <= 0 ? btns.length-1 : at-1)
                              : (at === btns.length-1 ? 0 : at+1);
      btns[next].focus();
    }
  });
}

/* ---------- Global wiring ---------- */
function wireGlobal(){
  wireLightbox();
  addEventListener("scroll", onScroll, {passive:true});
  addEventListener("wheel", onWheel, {passive:false});
  addEventListener("resize", cacheScrub);
  onScroll();
  requestAnimationFrame(scrubFrame);

  /* Header */
  $("#logoLink").addEventListener("click", e=>{ e.preventDefault(); showView("landing"); });
  $("#headerAuthBtn").addEventListener("click", ()=>{
    if(me()) enterApp("overview");
    else { setAuthMode("login"); showView("auth"); }
  });
  $("#langBtn").addEventListener("click", toggleLang);
  $("#themeBtn").addEventListener("click", toggleTheme);
  $("#pauseBtn").addEventListener("click", togglePause);
  $("#textBtn").addEventListener("click", toggleBigText);
  $("#menuLangBtn").addEventListener("click", toggleLang);
  $("#menuThemeBtn").addEventListener("click", toggleTheme);
  $("#menuPauseBtn").addEventListener("click", togglePause);
  $("#menuTextBtn").addEventListener("click", toggleBigText);
  $("#promoPill").addEventListener("click", ()=>{
    if(me()) enterApp("assessment"); else { setAuthMode("signup"); showView("auth"); }
  });
  /* In-page anchors glide through the inertia scroller */
  $$('a[href^="#"]').forEach(a=>{
    if(a.hasAttribute("data-menu-link") || a.id === "logoLink" || a.id === "menuDashboardLink") return;
    a.addEventListener("click", e=>{
      const target = document.querySelector(a.getAttribute("href"));
      if(target && ui.view === "landing"){ e.preventDefault(); smoothScrollToEl(target); }
    });
  });

  /* Menu overlay */
  const overlay = $("#menuOverlay");
  $("#menuBtn").addEventListener("click", ()=>{ syncA11y(); overlay.hidden = false; document.body.style.overflow="hidden"; });
  const closeMenu = ()=>{ overlay.hidden = true; document.body.style.overflow=""; };
  $("#menuClose").addEventListener("click", closeMenu);
  addEventListener("keydown", e=>{ if(e.key==="Escape") closeMenu(); });
  $$("[data-menu-link]").forEach(link=>link.addEventListener("click", e=>{
    e.preventDefault(); closeMenu(); showView("landing");
    setTimeout(()=>smoothScrollToEl(document.querySelector(link.getAttribute("href"))), 60);
  }));
  $("#menuDashboardLink").addEventListener("click", e=>{
    e.preventDefault(); closeMenu();
    if(me()) enterApp("overview"); else { setAuthMode("login"); showView("auth"); }
  });

  /* Landing CTAs */
  $("#heroStartBtn").addEventListener("click", ()=>{
    if(me()) enterApp("assessment"); else { setAuthMode("signup"); showView("auth"); }
  });
  const openDemo = ()=>{
    startSession("demo@safenest.pk");
    logActivity("Demo account opened");
    save(); enterApp("overview"); toast(t("demo_on"));
  };
  $("#heroDemoBtn").addEventListener("click", openDemo);
  $("#demoLoginBtn").addEventListener("click", openDemo);
  $$("[data-goto-auth]").forEach(b=>b.addEventListener("click", ()=>{
    if(me()) enterApp("assessment"); else { setAuthMode("signup"); showView("auth"); }
  }));
  $$("[data-goto-demo]").forEach(b=>b.addEventListener("click", openDemo));
  $$("[data-goto-contact]").forEach(b=>b.addEventListener("click", ()=>{
    smoothScrollToEl($("#contact"));
  }));
  const pab2 = $("#pauseAnimBtn"), btb2 = $("#bigTextBtn");
  if(pab2) pab2.addEventListener("click", togglePause);
  if(btb2) btb2.addEventListener("click", toggleBigText);

  /* Contact form */
  $("#contactForm").addEventListener("submit", e=>{
    e.preventDefault();
    const name=$("#cfName").value.trim(), company=$("#cfCompany").value.trim(),
          email=$("#cfEmail").value.trim(), phone=$("#cfPhone").value.trim(),
          message=$("#cfMessage").value.trim();
    const err=$("#cfError"), ok=$("#cfSuccess");
    err.hidden = true; ok.hidden = true;
    if(!name || !company || !email || !message){ err.textContent=t("err_fill"); err.hidden=false; return; }
    if(!validEmail(email)){ err.textContent=t("err_email"); err.hidden=false; return; }
    state.enquiries.push({id:uid(),name,company,email,phone,message,time:new Date().toISOString()});
    save();
    e.target.reset();
    ok.textContent = t("enquiry_sent"); ok.hidden = false;
    toast(t("enquiry_sent"));
  });

  /* Auth */
  $("#tabLogin").addEventListener("click", ()=>setAuthMode("login"));
  $("#tabSignup").addEventListener("click", ()=>setAuthMode("signup"));
  $("#authBackBtn").addEventListener("click", ()=>showView("landing"));
  $$("[data-pw-toggle]").forEach(b=>b.addEventListener("click", ()=>togglePassword(b)));
  $("#loginForm").addEventListener("submit", e=>{
    e.preventDefault();
    const email = $("#loginEmail").value.trim().toLowerCase();
    const pw = $("#loginPassword").value;
    const err = $("#loginError"); err.hidden = true;
    const account = state.accounts[email];
    if(!validEmail(email)){ err.textContent=t("err_email"); err.hidden=false; return; }
    if(!account || account.passHash !== hashPw(pw)){ err.textContent=t("err_login"); err.hidden=false; return; }
    startSession(email);
    logActivity("Logged in"); save();
    enterApp("overview");
    toast(t("welcome") + ", " + locText(account.company));
  });
  $("#signupForm").addEventListener("submit", e=>{
    e.preventDefault();
    const company = $("#signupCompany").value.trim();
    const email = $("#signupEmail").value.trim().toLowerCase();
    const pw = $("#signupPassword").value;
    const err = $("#signupError"); err.hidden = true;
    if(!company || !email || !pw){ err.textContent=t("err_fill"); err.hidden=false; return; }
    if(!validEmail(email)){ err.textContent=t("err_email"); err.hidden=false; return; }
    if(pw.length < 8){ err.textContent=t("err_pw_short"); err.hidden=false; return; }
    if(state.accounts[email]){ err.textContent=t("err_email_used"); err.hidden=false; return; }
    state.accounts[email] = makeAccount(company,email,pw);
    startSession(email);
    logActivity("Company account created"); save();
    ui.answers = {};
    enterApp("assessment");
    toast(t("account_made"));
  });

  /* App shell */
  $$("#appNav button").forEach(b=>b.addEventListener("click", ()=>{
    ui.panel = b.dataset.panel; renderApp(); window.scrollTo({top:0});
  }));
  $("#logoutBtn").addEventListener("click", ()=>doLogout(t("logged_out")));
  $("#backHomeBtn").addEventListener("click", ()=>showView("landing"));
  $("#globalSearch").addEventListener("input", e=>{ ui.search = e.target.value.trim(); renderApp(); });
  $("#dateFilter").addEventListener("change", e=>{ ui.dateFilter = e.target.value; renderApp(); });
  $("#refreshBtn").addEventListener("click", doRefresh);
  $("#fullscreenBtn").addEventListener("click", toggleFullscreen);
  $("#notifBtn").addEventListener("click", e=>{
    e.stopPropagation();
    $("#notifPanel").hidden = !$("#notifPanel").hidden;
  });
  document.addEventListener("click", e=>{
    const panel = $("#notifPanel");
    if(!panel.hidden && !panel.contains(e.target)) panel.hidden = true;
    const readBtn = e.target.closest("[data-notif-read]");
    if(readBtn){
      const a = me(); if(!a) return;
      const n = a.notifications.find(x=>x.id===readBtn.dataset.notifRead);
      if(n) n.read = true;
      save(); renderNotifications();
    }
    const goto = e.target.closest("#reminderBanner [data-goto-panel]");
    if(goto){ ui.panel = goto.dataset.gotoPanel; renderApp(); }
  });
  $("#markAllReadBtn").addEventListener("click", ()=>{
    const a = me(); if(!a) return;
    a.notifications.forEach(n=>n.read = true);
    save(); renderNotifications();
  });

  /* Session timeout: track activity, check every 5 seconds */
  ["click","keydown","touchstart"].forEach(ev=>
    addEventListener(ev, ()=>{
      if(state.session){ state.session.lastActive = Date.now(); }
    }, {passive:true}));
  setInterval(()=>{
    const a = me(); if(!a || !state.session) return;
    const mins = a.settings.timeoutMin;
    if(mins > 0 && Date.now() - state.session.lastActive > mins*60e3){
      doLogout(t("session_timeout_msg"));
    }
  }, 5000);
}

/* ---------- Loading page ----------
   Dark screen, outlined percent filling with cream, 1 / 1, diagonal reveal.
   Runs once per fresh page load. Click or tap skips it. It can never trap
   the user: a hard timeout in index.html removes it no matter what. */
function runLoader(){
  const loader = document.getElementById("loader");
  if(!loader){ document.body.classList.remove("loader-lock"); return; }
  const panel = document.getElementById("loaderPanel");
  const edge = document.getElementById("loaderEdge");
  const outline = document.getElementById("loaderDigitsOutline");
  const fill = document.getElementById("loaderDigitsFill");
  const check = document.getElementById("loaderCheck");
  const checkN = document.getElementById("loaderCheckN");
  let done = false, raf = 0;
  const timers = [];

  function finish(){
    if(done) return;
    done = true;
    cancelAnimationFrame(raf);
    timers.forEach(clearTimeout);
    if(window.__safenestLoaderKill) clearTimeout(window.__safenestLoaderKill);
    if(loader.parentNode) loader.parentNode.removeChild(loader);
    document.body.classList.remove("loader-lock");
  }
  loader.addEventListener("click", finish);
  timers.push(setTimeout(finish, 4500)); /* hard stop, same as index.html net */

  function setPercent(p){
    const shown = String(Math.round(p)).padStart(3, "0");
    if(outline.textContent !== shown){
      outline.textContent = shown;
      fill.textContent = shown;
      if(checkN) checkN.textContent = Math.round(p / 100 * 1071);
    }
    fill.style.clipPath = "inset(" + (100 - p).toFixed(2) + "% 0 0 0)";
    if(p >= 100 && check && check.dataset.done !== "1"){
      check.dataset.done = "1";
      check.textContent = "ONE OF ONE";
      check.style.color = "#D97B47";
    }
  }

  /* Reduced motion, or the user paused animations last visit: brief static 100. */
  let pausePref = false;
  try{
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    pausePref = !!(saved && saved.prefs && saved.prefs.pause);
  }catch(e){ pausePref = false; }
  const reduced = window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if(reduced || pausePref){
    loader.dataset.stage = "static";
    setPercent(100);
    timers.push(setTimeout(finish, 400));
    return;
  }

  /* Count 000 to 100 in about 1.8s, fast first then slower, like the sample. */
  loader.dataset.stage = "count";
  const COUNT_MS = 1800;
  const keys = [[0,0],[.28,29],[.56,68],[.78,83],[1,100]];
  function eased(t){
    for(let i = 1; i < keys.length; i++){
      if(t <= keys[i][0]){
        const t0 = keys[i-1][0], p0 = keys[i-1][1];
        const t1 = keys[i][0], p1 = keys[i][1];
        const u = (t - t0) / (t1 - t0);
        const s = u * u * (3 - 2 * u); /* smoothstep inside the segment */
        return p0 + (p1 - p0) * s;
      }
    }
    return 100;
  }
  const start = performance.now();
  function tick(now){
    if(done) return;
    const t = Math.min(1, (now - start) / COUNT_MS);
    setPercent(eased(t));
    if(t < 1) raf = requestAnimationFrame(tick);
  }
  raf = requestAnimationFrame(tick);

  /* Percent fades, 1 / 1 takes its place and holds. */
  timers.push(setTimeout(()=>{
    if(done) return;
    loader.dataset.stage = "one";
    setPercent(100);
    loader.classList.add("is-one");
  }, COUNT_MS + 80));

  /* Diagonal wipe: dark panel is clipped away along a diagonal while a
     bright gold band sweeps with the edge, revealing the hero. */
  timers.push(setTimeout(()=>{
    if(done) return;
    loader.dataset.stage = "wipe";
    const angle = Math.atan2(.4 * innerWidth, innerHeight) * 180 / Math.PI;
    const wipeMs = 700;
    const ease = "cubic-bezier(.65,0,.25,1)";
    if(panel.animate){
      panel.animate([
        {clipPath:"polygon(0 0,140% 0,100% 100%,0 100%)"},
        {clipPath:"polygon(0 0,-40% 0,-80% 100%,0 100%)"}
      ], {duration:wipeMs, easing:ease, fill:"forwards"});
    }else{
      panel.style.clipPath = "polygon(0 0,-40% 0,-80% 100%,0 100%)";
    }
    if(edge && edge.animate){
      edge.animate([
        {left:"112vw", opacity:1, transform:"rotate(" + angle + "deg)"},
        {left:"-68vw", opacity:1, transform:"rotate(" + angle + "deg)", offset:.85},
        {left:"-84vw", opacity:0, transform:"rotate(" + angle + "deg)"}
      ], {duration:wipeMs, easing:ease, fill:"forwards"});
    }
    timers.push(setTimeout(finish, wipeMs + 60));
  }, COUNT_MS + 700));
}

/* ---------- Init ---------- */
runLoader();
load();
applyPrefs();
wireGlobal();
applyI18n();
showView("landing");
observeReveals();
startStarfield();

/* ===== V8 premium layer: Lenis, GSAP, cursor, magnetic, 3D laptop ===== */
(function(){
  const fine = matchMedia("(pointer:fine)").matches;
  const noMotion = () => motionOff();

  /* --- Lenis smooth scroll: landing + fine pointer ONLY.
     A stopped Lenis blocks native wheel/touch scrolling, which froze
     the dashboard and auth pages. So Lenis is fully destroyed outside
     the landing view (and never created on touch devices), leaving
     native scrolling everywhere else. --- */
  let lenis = null, lenisRaf = 0;
  const startLenis = () => {
    if(lenis || !window.Lenis || !fine) return;
    lenis = new Lenis({ lerp:.09, smoothWheel:true, wheelMultiplier:1 });
    window.__lenis = lenis;
    const raf = t => { if(!lenis) return; lenis.raf(t); lenisRaf = requestAnimationFrame(raf); };
    lenisRaf = requestAnimationFrame(raf);
    if(window.ScrollTrigger) lenis.on("scroll", ScrollTrigger.update);
  };
  const stopLenis = () => {
    if(!lenis) return;
    cancelAnimationFrame(lenisRaf);
    try{ lenis.destroy(); }catch(e){}
    lenis = null; window.__lenis = null;
    document.documentElement.classList.remove("lenis","lenis-smooth","lenis-stopped","lenis-scrolling");
  };
  if(window.Lenis && fine && !reducedMQ.matches){
    const syncLenis = () => {
      const menuOpen = !$("#menuOverlay").hidden;
      const want = !noMotion() && !menuOpen && ui.view === "landing" &&
        !document.body.classList.contains("lightbox-open") &&
        !document.body.classList.contains("loader-lock");
      if(want) startLenis(); else stopLenis();
    };
    setInterval(syncLenis, 200); syncLenis();
  }

  /* --- GSAP reveals --- */
  if(window.gsap && window.ScrollTrigger && !reducedMQ.matches){
    gsap.registerPlugin(ScrollTrigger);
    /* free work-cards + service rows from scrub engine, GSAP owns them */
    scrubEls = scrubEls.filter(e => !e.el.classList.contains("work-card") && !e.el.classList.contains("service-row"));
    $$(".work-card").forEach((card,i)=>{
      gsap.fromTo(card,{y:70,opacity:0},{y:0,opacity:1,duration:1.1,ease:"power3.out",delay:(i%2)*.12,
        scrollTrigger:{trigger:card,start:"top 88%",once:true}});
    });
    gsap.fromTo(".service-row",{y:44,opacity:0},{y:0,opacity:1,duration:.9,ease:"power3.out",stagger:.08,
      scrollTrigger:{trigger:".services",start:"top 72%",once:true}});
    /* hero headline lines rise after loader */
    const lines = $$(".hero .line-inner");
    if(lines.length && !noMotion()){
      gsap.set(lines,{yPercent:115});
      const play = () => gsap.to(lines,{yPercent:0,duration:1.15,ease:"power4.out",stagger:.13,delay:.15});
      if(document.body.classList.contains("loader-lock")){
        const mo = new MutationObserver(()=>{ if(!document.body.classList.contains("loader-lock")){ mo.disconnect(); play(); } });
        mo.observe(document.body,{attributes:true,attributeFilter:["class"]});
        setTimeout(()=>{ mo.disconnect(); gsap.set(lines,{yPercent:0}); }, 6000);
      } else play();
    }
  }

  /* --- Custom cursor --- */
  if(fine && !reducedMQ.matches){
    const dot = $("#cursorDot"), ring = $("#cursorRing"), label = $("#cursorLabel");
    let mx=-100,my=-100,rx=mx,ry=my,seen=false;
    addEventListener("mousemove",e=>{
      mx=e.clientX; my=e.clientY;
      if(!seen){ seen=true; rx=mx; ry=my; } /* ring starts at pointer, no fly-in */
      document.body.classList.toggle("has-cursor", !noMotion());
      dot.style.left=mx+"px"; dot.style.top=my+"px";
      const card=e.target.closest(".work-card");
      const link=e.target.closest("a,button,.menu-links a,input,select,textarea,label");
      ring.classList.toggle("is-view", !!card);
      ring.classList.toggle("is-hover", !!link && !card);
      label.textContent = card ? t("lb_view") : "";
    },{passive:true});
    (function loop(){ rx+=(mx-rx)*.35; ry+=(my-ry)*.35;
      if(noMotion()) document.body.classList.remove("has-cursor");
      ring.style.left=rx+"px"; ring.style.top=ry+"px"; requestAnimationFrame(loop); })();
  }

  /* --- Magnetic buttons --- */
  if(fine && !reducedMQ.matches){
    $$(".hero-ctas .pill-btn, #menuBtn, .promo-pill").forEach(btn=>{
      btn.classList.add("magnetic");
      btn.addEventListener("mousemove",e=>{
        if(noMotion()) return;
        const r=btn.getBoundingClientRect();
        const x=e.clientX-r.left-r.width/2, y=e.clientY-r.top-r.height/2;
        btn.style.transform=`translate(${x*.28}px,${y*.34}px)`;
      });
      btn.addEventListener("mouseleave",()=>{ btn.style.transform=""; });
    });
  }

  /* --- Spotlight on work cards --- */
  $$(".work-card").forEach(card=>{
    card.addEventListener("mousemove",e=>{
      const r=card.getBoundingClientRect();
      card.style.setProperty("--mx",((e.clientX-r.left)/r.width*100)+"%");
      card.style.setProperty("--my",((e.clientY-r.top)/r.height*100)+"%");
    },{passive:true});
  });

  /* --- Real 3D laptop (lazy, after loader) --- */
  const stage = $("#laptopStage");
  if(!stage) return;
  let tiltX=0, tiltY=0, targetTX=0, targetTY=0;
  if(fine) addEventListener("mousemove",e=>{
    targetTY=((e.clientX/innerWidth)-.5)*.28;
    targetTX=((e.clientY/innerHeight)-.5)*.16;
  },{passive:true});

  async function initLaptop(){
    try{
      const THREE = await import("three");
      const { GLTFLoader } = await import("./assets/vendor/loaders/GLTFLoader.js");
      const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
      renderer.setPixelRatio(Math.min(devicePixelRatio||1,2));
      renderer.outputColorSpace = THREE.SRGBColorSpace;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.12;
      stage.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const cam = new THREE.PerspectiveCamera(30,2,.1,200);
      cam.position.set(0,6,50); cam.lookAt(0,2,0);
      scene.add(new THREE.HemisphereLight(0xfff6e8,0x8a7a63,1.5));
      const key=new THREE.DirectionalLight(0xffffff,2.6); key.position.set(18,30,26); scene.add(key);
      const rim=new THREE.DirectionalLight(0xffc98a,1.4); rim.position.set(-24,12,-18); scene.add(rim);
      const fill=new THREE.DirectionalLight(0xdfe8ff,.55); fill.position.set(-14,6,30); scene.add(fill);

      /* Model is stored as base64 text (assets/laptop-model.txt) so the
         whole site can be uploaded as text files. Decode it back to the
         original .glb bytes here, then hand them to the loader. */
      const b64 = await (await fetch("assets/laptop-model.txt")).text();
      const bin = atob(b64.replace(/\s+/g,""));
      const bytes = new Uint8Array(bin.length);
      for(let i=0;i<bin.length;i++) bytes[i] = bin.charCodeAt(i);
      const gltf = await new GLTFLoader().parseAsync(bytes.buffer,"");
      const model = gltf.scene;
      const mats={
        "lid":{c:0xd6d0c6,m:.85,r:.34},"base":{c:0xd9d3c8,m:.85,r:.36},
        "inner":{c:0xcac2b4,m:.8,r:.42},"keyboard":{c:0x35383b,m:.4,r:.55},
        "screen-frame":{c:0x14171a,m:.6,r:.4},"camera":{c:0x222528,m:.5,r:.4},
        "logo":{c:0x8f887c,m:.9,r:.3},"legs":{c:0x2a2c2e,m:.3,r:.7}
      };
      model.traverse(n=>{ if(n.isMesh && mats[n.name]){
        n.material=new THREE.MeshStandardMaterial({color:mats[n.name].c,metalness:mats[n.name].m,roughness:mats[n.name].r});
      }});
      /* dashboard screenshot on the screen */
      const img=new Image(); img.src="assets/dashboard-overview.png";
      await img.decode().catch(()=>{});
      const cv=document.createElement("canvas"); cv.width=1024; cv.height=700;
      const ctx=cv.getContext("2d"); ctx.fillStyle="#f4f0e6"; ctx.fillRect(0,0,1024,700);
      const sc=Math.min(1024/img.width,700/img.height);
      ctx.drawImage(img,(1024-img.width*sc)/2,(700-img.height*sc)/2,img.width*sc,img.height*sc);
      const tex=new THREE.CanvasTexture(cv); tex.colorSpace=THREE.SRGBColorSpace; tex.anisotropy=8;
      const screen=new THREE.Mesh(new THREE.PlaneGeometry(28.7,19.6),
        new THREE.MeshBasicMaterial({map:tex,toneMapped:false}));
      screen.position.set(0,10.45,-10.68); model.add(screen);

      const group=new THREE.Group(); group.add(model);
      model.position.y=-8.6; group.rotation.y=-.34; group.rotation.x=.04;
      scene.add(group);
      const resize=()=>{ const w=stage.clientWidth,h=stage.clientHeight;
        renderer.setSize(w,h); cam.aspect=w/h; cam.updateProjectionMatrix(); };
      resize(); addEventListener("resize",resize);
      stage.classList.add("is-live");
      const clock=new THREE.Clock();
      (function animate(){
        requestAnimationFrame(animate);
        if(ui.view!=="landing" || stage.getBoundingClientRect().bottom<0) return;
        const t=clock.getElapsedTime();
        const hp=Math.min(1,Math.max(0,scrollY/(innerHeight*.92)));
        if(noMotion()){ group.rotation.y=-.34; group.rotation.x=.04; group.position.y=0; }
        else{
          tiltX+=(targetTX-tiltX)*.045; tiltY+=(targetTY-tiltY)*.045;
          group.rotation.y=-.34+tiltY+Math.sin(t*.45)*.035+hp*.5;
          group.rotation.x=.04+tiltX+hp*.12;
          group.position.y=Math.sin(t*.8)*.45+hp*7;
          const s=1-hp*.14; group.scale.set(s,s,s);
        }
        renderer.render(scene,cam);
      })();
    }catch(err){ /* fallback image stays */ console.warn("3D laptop fallback",err); }
  }
  const start=()=>{ if("requestIdleCallback" in window) requestIdleCallback(initLaptop,{timeout:2500}); else setTimeout(initLaptop,700); };
  if(document.body.classList.contains("loader-lock")){
    const mo=new MutationObserver(()=>{ if(!document.body.classList.contains("loader-lock")){ mo.disconnect(); start(); } });
    mo.observe(document.body,{attributes:true,attributeFilter:["class"]});
    setTimeout(()=>{ mo.disconnect(); start(); },5000);
  } else start();
})();
