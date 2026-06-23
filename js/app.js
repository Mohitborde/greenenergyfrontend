const API_BASE = window.location.origin;

const translations = {
    en: {
        top_home: "HOME",
        top_who: "WHO WE ARE",
        top_services: "SERVICES",
        top_scheme: "GOVT SCHEME",
        top_impact: "IMPACT",
        nav_home: "Home",
        nav_services: "Services",
        nav_scheme: "Govt Scheme Info",
        nav_impact: "Impact",
        nav_contact: "Contact",
        nav_about: "About Us",
        nav_shop: "Shop",
        shop_title: "Solar Products Store",
        shop_subtitle: "Premium quality solar components for your renewable setup.",
        badge_deals: "Deals",
        cat_modules: "Solar Module",
        cat_inverters: "Solar Inverter",
        cat_accessories: "Solar Accessories",
        cat_kits: "Solar Kit",
        cat_save_more: "Save More",
        product_tag_popular: "Popular",
        product_tag_best: "Best Seller",
        product_tag_new: "New",
        product_1_title: "Mono PERC Solar Panel (450W)",
        product_1_desc: "High-efficiency single-crystal panel with excellent low-light performance.",
        product_2_title: "Smart Hybrid Inverter (5kVA)",
        product_2_desc: "Intelligent inverter with dual MPPT tracking, battery backup control, and IoT monitoring.",
        product_3_title: "Lithium-ion Solar Battery (100Ah)",
        product_3_desc: "Ultra-long cycle life (4000+ cycles) maintenance-free storage for stable 24/7 backup power.",
        btn_add_to_cart: "Add to Cart",
        cart_title: "Your Cart",
        cart_subtotal: "Subtotal",
        btn_checkout: "Checkout via WhatsApp",
        checkout_title: "Delivery Details",
        checkout_subtitle: "Provide details to place your order via WhatsApp.",
        btn_place_order: "Place Order on WhatsApp 💬",
        btn_login: "Login",
        btn_enquire: "Enquire Now",
        hero_title: "Power Your Future with Solar Energy",
        hero_subtitle: "Reliable, modern, and efficient solar solutions tailored for you. Apply for the Maharashtra state solar schemes seamlessly.",
        hero_btn_apply: "Apply for Scheme",
        hero_btn_explore: "Explore Services",
        hero_badge_text: "Maharashtra's Trusted Solar Partner",
        innovation_years: "Years of",
        innovation_title: "Innovation",
        featured_services_title: "Services",
        services_title: "Maintenance",
        services_subtitle: "From consultation to installation, we cover everything.",
        service_res_title: "Residential Solar",
        service_res_p: "Complete solar rooftop systems for your home. Cut down on electricity bills drastically.",
        service_com_title: "Commercial Solar",
        service_com_p: "High-capacity solar setups for businesses. Green energy that powers growth.",
        service_main_title: "Maintenance",
        service_main_p: "Regular cleaning and technical maintenance to keep your panels at peak efficiency.",
        scheme_title: "Maharashtra Govt Solar Scheme",
        scheme_p: "The Government of Maharashtra offers exciting subsidies for residential solar installations. Apply now to get your system approved quickly.",
        docs_required_title: "Documents Required:",
        doc_aadhaar: "✓ Aadhaar Card (Applicant ID)",
        doc_bill: "✓ Recent Electricity Bill",
        doc_property: "✓ Property Ownership Proof",
        apply_form_title: "Apply for Approval",
        apply_form_subtitle: "Please login to submit your application.",
        label_name: "Full Name",
        label_phone: "Phone Number",
        label_scheme_type: "Scheme Type",
        label_state: "State",
        label_aadhaar: "Aadhaar Card (PDF/Image)",
        label_bill: "Electricity Bill (PDF/Image)",
        label_address: "Site Address",
        opt_residential: "Residential Subsidy",
        opt_agricultural: "Kusum Yojana (Agricultural)",
        btn_submit_app: "Submit Application",
        impact_title: "Impact",
        impact_label_1: "Projects Commissioned",
        impact_value_1: "30 + GW",
        impact_label_2: "Projects Under Implementation",
        impact_value_2: "23 GW",
        impact_label_3: "Emissions Reduction",
        impact_value_3: "~68 Million Metric Tonne CO2",
        impact_label_4: "Green Energy Generated",
        impact_value_4: "52 BU",
        enquiry_title: "Site Visit Enquiry",
        enquiry_subtitle: "Schedule a no-obligation site visit by our experts.",
        btn_request_visit: "Request Visit",
        about_title: "About Us",
        about_p: "Empowering the nation with sustainable and green energy solutions. We are industry leaders in bridging government schemes and consumers.",
        about_tagline: "Powering a Brighter, Sustainable Future",
        about_p1: "GreenEnergy is a trusted solar partner for homes and businesses across Maharashtra. We design and deliver end-to-end solar energy solutions—from rooftop surveys and system sizing to professional installation and after-sales support.",
        about_p2: "Our team guides you through government solar scheme approvals, subsidy paperwork, and compliance so you can unlock state benefits with confidence. Whether you need a new plant or an upgrade, we focus on safe, efficient installs that maximise savings.",
        about_p3: "Based in Satara, our mission is simple: make clean energy accessible, affordable, and reliable—so every customer can enjoy lower bills and a smaller carbon footprint for years to come.",
        about_location_line: "📍 Location: Satara, Maharashtra",
        about_email_prefix: "📧 Email:",
        about_btn_learn: "Learn More",
        about_img_alt: "Solar panels on a residential rooftop at sunset",
        lang_btn: "मराठी",
        btn_submit_enquiry: "Submit Enquiry",
        enquiry_message_label: "Message (optional)",
        enquiry_message_ph: "Tell us about your solar needs, roof type, or preferred visit time…",
        enquiry_submitting: "Submitting…",
        enquiry_success: "Thank you! We will contact you soon.",
        enquiry_fail: "Could not submit. Please try again.",
        label_prop_type: "Property Type",
        label_roof_type: "Roof Type",
        label_bill_amount: "Avg. Monthly Bill",
        label_capacity: "Required Capacity (kW)",
        label_connection: "Connection Type",
        label_last_service: "Last Service Date",
        label_issue: "Issue Category",
        label_consumer_no: "Consumer Number (MSEB)",
        label_scheme_pref: "Preferred Scheme",
        label_plant_status: "Plant Status",
        opt_home: "Home / Residential",
        opt_shop: "Shop / Commercial",
        opt_farm: "Farm / Agricultural",
        opt_rcc: "RCC Slab",
        opt_tin: "Tin / Metal Shade",
        opt_ground: "Ground Mount",
        opt_single: "Single Phase",
        opt_three: "Three Phase",
        opt_cleaning: "Cleaning / Maintenance",
        opt_fault: "Technical Fault / Repair",
        footer_tagline: "Clean energy for every home.",
        footer_address: "GreenEnergy Solutions, Satara, Maharashtra 415001",
        footer_email_prefix: "Email:",
        footer_phone_prefix: "Phone:",
        footer_phone: "+91 2164-000000",
        footer_col1_title: "Company",
        footer_link_about: "About Us",
        footer_link_services: "Services",
        footer_link_impact: "Impact",
        footer_col2_title: "Documents & FAQs",
        footer_link_scheme: "Govt Scheme Info",
        footer_link_publications: "Publications",
        footer_link_documents: "Documents",
        footer_link_faq: "FAQ",
        footer_col3_title: "Quick links",
        footer_link_enquiry: "Site visit enquiry",
        footer_link_rti: "Transparency / RTI",
        footer_link_sitemap: "Sitemap",
        footer_link_policy: "Website policy",
        footer_link_admin: "Admin dashboard",
        footer_map_title: "GreenEnergy location in Satara, Maharashtra",
        footer_social_fb: "Facebook",
        footer_social_x: "X",
        footer_social_yt: "YouTube",
        footer_social_li: "LinkedIn",
        footer_copy_left: "© 2026 GreenEnergy Solutions.",
        footer_copy_admin: "Admin dashboard",
        footer_back_top_aria: "Back to top",
        nav_about_page: "About Us",
        nav_solutions: "Solutions",
        nav_calc: "Calculator",
        nav_projects: "Projects",
        nav_blog: "Blog",
        nav_faq: "FAQ",
        nav_portal: "Customer Portal",
        nav_support: "Support",
        nav_contact_page: "Contact Us"
    },
    mr: {
        top_home: "मुख्यपृष्ठ",
        top_who: "आमच्याबद्दल",
        top_services: "सेवा",
        top_scheme: "शासकीय योजना",
        top_impact: "प्रभाव",
        nav_home: "मुख्यपृष्ठ",
        nav_services: "सेवा",
        nav_scheme: "शासकीय योजना",
        nav_impact: "प्रभाव",
        nav_contact: "संपर्क",
        nav_about: "आमच्याबद्दल",
        nav_shop: "दुकान",
        shop_title: "सौर उत्पाद स्टोअर",
        shop_subtitle: "तुमच्या सौर सेटअपसाठी उत्कृष्ट दर्जाचे सौर घटक.",
        badge_deals: "डिल्स",
        cat_modules: "सोलर मॉड्यूल",
        cat_inverters: "सोलर इन्व्हर्टर",
        cat_accessories: "सोलर ॲक्सेसरीज",
        cat_kits: "सोलर किट",
        cat_save_more: "अधिक बचत करा",
        product_tag_popular: "लोकप्रिय",
        product_tag_best: "बेस्ट सेलर",
        product_tag_new: "नवीन",
        product_1_title: "मोनो पर्क सोलर पॅनेल (४५०W)",
        product_1_desc: "उत्कृष्ट कमी-प्रकाश कार्यक्षमतेसह उच्च-कार्यक्षम सिंगल-क्रिस्टल पॅनेल.",
        product_2_title: "स्मार्ट हायब्रिड इन्व्हर्टर (५kVA)",
        product_2_desc: "ड्युअल MPPT ट्रॅकिंग, बॅटरी बॅकअप नियंत्रण आणि IoT मॉनिटरिंगसह बुद्धिमान इन्व्हर्टर.",
        product_3_title: "लिथियम-आयन सोलर बॅटरी (१००Ah)",
        product_3_desc: "अल्ट्रा-लाँग सायकल लाइफ (४०००+ सायकल) २४/७ बॅकअपसाठी देखभाल-मुक्त स्टोरेज.",
        btn_add_to_cart: "कार्टमध्ये जोडा",
        cart_title: "तुमची कार्ट",
        cart_subtotal: "एकूण रक्कम",
        btn_checkout: "व्हॉट्सॲपद्वारे चेकआउट करा",
        checkout_title: "डिलिव्हरी तपशील",
        checkout_subtitle: "व्हॉट्सॲपद्वारे ऑर्डर देण्यासाठी तपशील प्रदान करा.",
        btn_place_order: "व्हॉट्सॲपवर ऑर्डर द्या 💬",
        btn_login: "लॉगिन",
        btn_enquire: "चौकशी करा",
        hero_title: "सौर ऊर्जेसह तुमचे भविष्य उजळवा",
        hero_subtitle: "तुमच्यासाठी विश्वसनीय, आधुनिक आणि कार्यक्षम सौर समाधान. महाराष्ट्र राज्य सौर योजनांसाठी सहज अर्ज करा.",
        hero_btn_apply: "योजनेसाठी अर्ज करा",
        hero_btn_explore: "सेवा पहा",
        hero_badge_text: "महाराष्ट्राचे विश्वसनीय सौर भागीदार",
        innovation_years: "वर्षांचे",
        innovation_title: "नाविन्य",
        featured_services_title: "सेवा",
        services_title: "देखभाल",
        services_subtitle: "सल्ला मसल्यापासून ते स्थापनेपर्यंत, आम्ही सर्व काही कव्हर करतो.",
        service_res_title: "निवासी सौर",
        service_res_p: "तुमच्या घरासाठी संपूर्ण सौर रूफटॉप सिस्टम. विजेचे बिल मोठ्या प्रमाणात कमी करा.",
        service_com_title: "व्यावसायिक सौर",
        service_com_p: "व्यवसायांसाठी उच्च-क्षमतेचे सौर सेटअप. सौर ऊर्जा जी प्रगतीला चालना देते.",
        service_main_title: "देखभाल",
        service_main_p: "तुमचे पॅनेल पीक कार्यक्षमतेवर ठेवण्यासाठी नियमित स्वच्छता आणि तांत्रिक देखभाल.",
        scheme_title: "महाराष्ट्र शासन सौर योजना",
        scheme_p: "महाराष्ट्र सरकार निवासी सौर स्थापनेसाठी आकर्षक सबसिडी देते. तुमची सिस्टिम लवकर मंजूर करून घेण्यासाठी आता अर्ज करा.",
        docs_required_title: "आवश्यक कागदपत्रे:",
        doc_aadhaar: "✓ आधार कार्ड (अर्जदार ओळखपत्र)",
        doc_bill: "✓ अलीकडील वीज बिल",
        doc_property: "✓ मालमत्ता मालकीचा पुरावा",
        apply_form_title: "मंजुरीसाठी अर्ज करा",
        apply_form_subtitle: "कृपया तुमचा अर्ज सबमिट करण्यासाठी लॉगिन करा.",
        label_name: "पूर्ण नाव",
        label_phone: "फोन नंबर",
        label_scheme_type: "योजनेचा प्रकार",
        label_state: "राज्य",
        label_aadhaar: "आधार कार्ड (PDF/Image)",
        label_bill: "वीज बिल (PDF/Image)",
        label_address: "साइटचा पत्ता",
        opt_residential: "निवासी सबसिडी",
        opt_agricultural: "कुसुम योजना (कृषी)",
        btn_submit_app: "अर्ज सादर करा",
        impact_title: "प्रभाव",
        impact_label_1: "सक्षम केलेले प्रकल्प",
        impact_value_1: "30+ GW",
        impact_label_2: "अंमलबजावणीत असलेले प्रकल्प",
        impact_value_2: "23 GW",
        impact_label_3: "उत्सर्जनात घट",
        impact_value_3: "~६८ दशलक्ष मेट्रिक टन CO₂",
        impact_label_4: "निर्माण केलेली हिरवी ऊर्जा",
        impact_value_4: "52 BU",
        enquiry_title: "साइट भेटीची चौकशी",
        enquiry_subtitle: "आमच्या तज्ञांकडून विनामूल्य साइट भेटीचे नियोजन करा.",
        btn_request_visit: "भेटीची विनंती करा",
        about_title: "आमच्याबद्दल",
        about_p: "शाश्वत आणि हरित ऊर्जा समाधानांद्वारे राष्ट्राला सक्षम बनवणे. सरकारी योजना आणि ग्राहक यांच्यातील दुवा साधण्यात आम्ही आघाडीवर आहोत.",
        about_tagline: "अधिक उज्ज्वल, शाश्वत भविष्यासाठी ऊर्जा",
        about_p1: "ग्रीनएनर्जी हे महाराष्ट्रातील घरांसाठी आणि व्यवसायांसाठी विश्वासार्ह सौर भागीदार आहे. आम्ही छत सर्वेक्षण आणि सिस्टिम आकारापासून व्यावसायिक स्थापनेपर्यंत संपूर्ण सौर ऊर्जा समाधानांची रचना आणि पुरवठा करतो.",
        about_p2: "आमची टीम तुम्हाला शासकीय सौर योजना मंजुरी, सबसिडी कागदपत्रे आणि अनुपालन मार्गदर्शन देते, जेणेकरून तुम्ही राज्याच्या लाभांना आत्मविश्वासाने मिळवू शकता. नवीन प्लांट किंवा अपग्रेड—आम्ही सुरक्षित, कार्यक्षम स्थापनेवर भर देतो.",
        about_p3: "सातारा येथे आधारित, आमचे ध्येय सोपे आहे: स्वच्छ ऊर्जा सर्वांसाठी सुलभ, परवडणारी आणि विश्वसनीय बनवणे—जेणेकरून प्रत्येक ग्राहक कमी बिल आणि कमी कार्बन पाऊल टाकू शकेल.",
        about_location_line: "📍 ठिकाण: सातारा, महाराष्ट्र",
        about_email_prefix: "📧 ईमेल:",
        about_btn_learn: "अधिक जाणून घ्या",
        about_img_alt: "सूर्यास्तावर निवासी छतावरील सौर पॅनेल",
        lang_btn: "English",
        btn_submit_enquiry: "चौकशी सादर करा",
        enquiry_message_label: "संदेश (ऐच्छिक)",
        enquiry_message_ph: "तुमच्या सौर गरजा, छताचा प्रकार किंवा भेटीची वेळ…",
        enquiry_submitting: "सादर करत आहे…",
        enquiry_success: "धन्यवाद! आम्ही लवकरच संपर्क करू.",
        enquiry_fail: "सादर होऊ शकले नाही. पुन्हा प्रयत्न करा.",
        label_prop_type: "मालमत्तेचा प्रकार",
        label_roof_type: "छताचा प्रकार",
        label_bill_amount: "सरासरी मासिक बिल",
        label_capacity: "आवश्यक क्षमता (kW)",
        label_connection: "कनेक्शनचा प्रकार",
        label_last_service: "शेवटची सर्व्हिस तारीख",
        label_issue: "समस्येचा प्रकार",
        label_consumer_no: "ग्राहक क्रमांक (MSEB)",
        label_scheme_pref: "पसंतीची योजना",
        label_plant_status: "प्लांटची स्थिती",
        opt_home: "घर / निवासी",
        opt_shop: "दुकान / व्यावसायिक",
        opt_farm: "शेती / कृषी",
        opt_rcc: "RCC स्लॅब",
        opt_tin: "पत्र्याचे छप्पर",
        opt_ground: "जमिनीवर स्थापना",
        opt_single: "सिंगल फेज",
        opt_three: "थ्री फेज",
        opt_cleaning: "स्वच्छता / देखभाल",
        opt_fault: "तांत्रिक दोष / दुरुस्ती",
        footer_tagline: "प्रत्येक घरासाठी स्वच्छ ऊर्जा.",
        footer_address: "ग्रीनएनर्जी सोल्यूशन्स, सातारा, महाराष्ट्र ४१५००१",
        footer_email_prefix: "ईमेल:",
        footer_phone_prefix: "फोन:",
        footer_phone: "+९१ २१६४-००००००",
        footer_col1_title: "कंपनी",
        footer_link_about: "आमच्याबद्दल",
        footer_link_services: "सेवा",
        footer_link_impact: "प्रभाव",
        footer_col2_title: "दस्तऐवज व प्रश्नोत्तरे",
        footer_link_scheme: "शासकीय योजना माहिती",
        footer_link_publications: "प्रकाशने",
        footer_link_documents: "दस्तऐवज",
        footer_link_faq: "वारंवार विचारले जाणारे प्रश्न",
        footer_col3_title: "द्रुत दुवे",
        footer_link_enquiry: "साइट भेटीची चौकशी",
        footer_link_rti: "पारदर्शकता / माहितीचा अधिकार",
        footer_link_sitemap: "साइट नकाशा",
        footer_link_policy: "संकेतस्थळ धोरण",
        footer_link_admin: "प्रशासन डॅशबोर्ड",
        footer_map_title: "सातारा, महाराष्ट्र येथील ग्रीनएनर्जी स्थान",
        footer_social_fb: "फेसबुक",
        footer_social_x: "X",
        footer_social_yt: "यूट्यूब",
        footer_social_li: "लिंक्डइन",
        footer_copy_left: "© २०२६ ग्रीनएनर्जी सोल्यूशन्स.",
        footer_copy_admin: "प्रशासन डॅशबोर्ड",
        footer_back_top_aria: "वर परत जा",
        nav_about_page: "आमच्याबद्दल",
        nav_solutions: "सोलर सोल्यूशन्स",
        nav_calc: "सोलर कॅल्क्युलेटर",
        nav_projects: "प्रकल्प",
        nav_blog: "ब्लॉग",
        nav_faq: "वारंवार विचारले जाणारे प्रश्न",
        nav_portal: "ग्राहक पोर्टल",
        nav_support: "मदत आणि समर्थन",
        nav_contact_page: "संपर्क साधा"
    }
};

let currentLang = localStorage.getItem('lang') || 'en';

function setLang(lang) {
    if (!translations[lang]) return;
    currentLang = lang;
    localStorage.setItem('lang', currentLang);
    updateContent();
}

function toggleLang() {
    setLang(currentLang === 'en' ? 'mr' : 'en');
}

function updateContent() {
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (!translations[currentLang][key]) return;
        const val = translations[currentLang][key];
        if (el.tagName === 'IMG') {
            el.alt = val;
        } else {
            el.innerText = val;
        }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (translations[currentLang][key]) {
            el.placeholder = translations[currentLang][key];
        }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(el => {
        const key = el.getAttribute('data-i18n-aria');
        if (translations[currentLang][key]) {
            el.setAttribute('aria-label', translations[currentLang][key]);
        }
    });

    document.querySelectorAll('[data-i18n-title]').forEach(el => {
        const key = el.getAttribute('data-i18n-title');
        if (translations[currentLang][key]) {
            el.setAttribute('title', translations[currentLang][key]);
        }
    });

    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.innerText = translations[currentLang].lang_btn;
    }
    const enBtn = document.getElementById('langEnBtn');
    const mrBtn = document.getElementById('langMrBtn');
    if (enBtn && mrBtn) {
        enBtn.classList.toggle('active', currentLang === 'en');
        mrBtn.classList.toggle('active', currentLang === 'mr');
    }
    document.documentElement.lang = currentLang === 'en' ? 'en' : 'mr';
    
    // Also re-render services to apply language change
    renderServices();
}

let allServices = [];

async function fetchServices() {
    try {
        const response = await fetch(`${API_BASE}/services`);
        if (response.ok) {
            allServices = await response.json();
            renderServices();
        }
    } catch (err) {
        console.error('Failed to fetch services', err);
    }
}

function renderServices() {
    const grid = document.getElementById('services-grid');
    if (!grid) return;
    grid.innerHTML = '';
    
    allServices.forEach(s => {
        const title = currentLang === 'en' ? s.title_en : s.title_mr;
        const desc = currentLang === 'en' ? s.description_en : s.description_mr;
        const btnText = currentLang === 'en' ? 'Enquiry' : 'चौकशी करा';
        
        const card = document.createElement('div');
        card.className = 'card service-card';
        card.innerHTML = `
            <div class="service-media">
                ${s.image_path ? `<img src="/${s.image_path.replace(/\\/g, '/')}" class="service-img">` : `<div class="icon">${s.icon || '☀️'}</div>`}
            </div>
            <h3>${title}</h3>
            <p>${desc}</p>
            <button class="btn btn-outline btn-block" style="margin-top:15px;" onclick='event.stopPropagation(); openServiceModal(${JSON.stringify(s.id)})'>${btnText}</button>
        `;
        card.onclick = () => openServiceModal(s.id);
        grid.appendChild(card);
    });
}

function openServiceModal(serviceId) {
    const s = allServices.find(item => item.id == serviceId);
    if (!s) return;

    const title = currentLang === 'en' ? s.title_en : s.title_mr;
    document.getElementById('modalTitle').innerText = title;
    document.getElementById('serviceEnquiryTitle').value = s.title_en; // Use English title as identifier for DB
    
    // Generate Dynamic Fields
    const dynamicContainer = document.getElementById('dynamicFields');
    dynamicContainer.innerHTML = '';
    
    const fields = getFieldsForService(s.title_en);
    fields.forEach(f => {
        const group = document.createElement('div');
        group.className = 'form-group';
        
        const labelText = translations[currentLang][f.labelKey] || f.labelKey;
        let inputHtml = '';
        
        if (f.type === 'select') {
            inputHtml = `<select name="${f.name}" required>
                <option value="" disabled selected>${currentLang === 'en' ? 'Select Option' : 'निवडा'}</option>
                ${f.options.map(opt => `<option value="${opt.value}">${translations[currentLang][opt.labelKey] || opt.labelKey}</option>`).join('')}
            </select>`;
        } else {
            inputHtml = `<input type="${f.type}" name="${f.name}" required placeholder="${labelText}">`;
        }
        
        group.innerHTML = `<label>${labelText}</label>${inputHtml}`;
        dynamicContainer.appendChild(group);
    });

    document.getElementById('serviceEnquiryModal').style.display = 'flex';
    document.getElementById('seStatus').innerText = '';
}

function closeServiceModal() {
    document.getElementById('serviceEnquiryModal').style.display = 'none';
}

function getFieldsForService(titleEn) {
    const fieldsMap = {
        'Site Survey / Visit': [
            { name: 'property_type', labelKey: 'label_prop_type', type: 'select', options: [{value:'Residential', labelKey:'opt_home'}, {value:'Commercial', labelKey:'opt_shop'}, {value:'Agricultural', labelKey:'opt_farm'}] },
            { name: 'roof_type', labelKey: 'label_roof_type', type: 'select', options: [{value:'RCC', labelKey:'opt_rcc'}, {value:'Tin', labelKey:'opt_tin'}, {value:'Ground', labelKey:'opt_ground'}] }
        ],
        'Solar Panel Installation': [
            { name: 'monthly_bill', labelKey: 'label_bill_amount', type: 'number' },
            { name: 'capacity', labelKey: 'label_capacity', type: 'text' },
            { name: 'connection_type', labelKey: 'label_connection', type: 'select', options: [{value:'Single Phase', labelKey:'opt_single'}, {value:'Three Phase', labelKey:'opt_three'}] }
        ],
        'Maintenance & Repair': [
            { name: 'system_size', labelKey: 'label_capacity', type: 'text' },
            { name: 'issue_type', labelKey: 'label_issue', type: 'select', options: [{value:'Cleaning', labelKey:'opt_cleaning'}, {value:'Technical', labelKey:'opt_fault'}] }
        ],
        'Documentation Support': [
            { name: 'consumer_number', labelKey: 'label_consumer_no', type: 'text' },
            { name: 'preferred_scheme', labelKey: 'label_scheme_pref', type: 'text' }
        ],
        'Subsidy Assistance': [
            { name: 'plant_status', labelKey: 'label_plant_status', type: 'text' },
            { name: 'monthly_bill', labelKey: 'label_bill_amount', type: 'number' }
        ],
        'Govt Solar Scheme Approval': [
            { name: 'consumer_number', labelKey: 'label_consumer_no', type: 'text' },
            { name: 'connection_type', labelKey: 'label_connection', type: 'select', options: [{value:'Single Phase', labelKey:'opt_single'}, {value:'Three Phase', labelKey:'opt_three'}] }
        ]
    };
    return fieldsMap[titleEn] || [];
}

async function handleServiceEnquiry(e) {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    
    const baseData = {
        name: document.getElementById('seName').value,
        phone: document.getElementById('sePhone').value,
        address: document.getElementById('seAddress').value,
        service_title: document.getElementById('serviceEnquiryTitle').value
    };
    
    // Collect specific fields into extra_details
    const extraDetails = {};
    const dynamicFields = getFieldsForService(baseData.service_title);
    dynamicFields.forEach(f => {
        extraDetails[f.name] = formData.get(f.name);
    });
    
    const payload = {
        ...baseData,
        extra_details: JSON.stringify(extraDetails)
    };

    const statusEl = document.getElementById('seStatus');
    statusEl.innerText = currentLang === 'en' ? 'Submitting...' : 'सादर करत आहे...';
    statusEl.style.color = 'var(--black)';

    try {
        const response = await fetch(`${API_BASE}/enquiry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            statusEl.innerText = currentLang === 'en' ? 'Enquiry submitted successfully!' : 'चौकशी यशस्वीरित्या सादर केली!';
            statusEl.style.color = 'var(--primary-green)';
            form.reset();
            setTimeout(closeServiceModal, 2000);
        } else {
            const data = await response.json();
            statusEl.innerText = data.error || 'Failed to submit';
            statusEl.style.color = 'red';
        }
    } catch (err) {
        statusEl.innerText = 'Server error';
        statusEl.style.color = 'red';
    }
}

function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
}

function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openEnquiryModal() {
    const m = document.getElementById('enquiryModal');
    if (!m) return;
    const st = document.getElementById('enquiryStatus');
    if (st) {
        st.innerText = '';
    }
    m.style.display = 'flex';
    updateContent();
}

function closeEnquiryModal() {
    const m = document.getElementById('enquiryModal');
    if (m) m.style.display = 'none';
}

// Modal Logic
const modal = document.getElementById('loginModal');
function openLoginModal() {
    modal.style.display = 'flex';
}
function closeLoginModal() {
    modal.style.display = 'none';
    document.getElementById('loginStatus').innerText = '';
    switchLoginTab('buyer'); // Reset to buyer on close
}

function switchLoginTab(tab) {
    const buyerForm = document.getElementById('buyerLoginForm');
    const adminForm = document.getElementById('adminLoginForm');
    const tabBuyer = document.getElementById('tabBuyer');
    const tabAdmin = document.getElementById('tabAdmin');
    const status = document.getElementById('loginStatus');

    status.innerText = '';

    if (tab === 'buyer') {
        buyerForm.style.display = 'block';
        adminForm.style.display = 'none';
        tabBuyer.classList.add('active');
        tabAdmin.classList.remove('active');
    } else {
        buyerForm.style.display = 'none';
        adminForm.style.display = 'block';
        tabBuyer.classList.remove('active');
        tabAdmin.classList.add('active');
    }
}

async function handleMainAdminLogin(e) {
    e.preventDefault();
    const username = document.getElementById('mainAdminUser').value;
    const password = document.getElementById('mainAdminPass').value;
    const status = document.getElementById('loginStatus');

    try {
        const response = await fetch(`${API_BASE}/admin-login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password })
        });

        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('adminToken', data.token);
            status.innerText = 'Admin Login Successful! Redirecting...';
            status.style.color = 'green';
            setTimeout(() => {
                window.location.href = 'admin.html';
            }, 1000);
        } else {
            status.innerText = data.error || 'Login failed';
            status.style.color = 'red';
        }
    } catch (err) {
        console.error(err);
        status.innerText = 'Server error';
        status.style.color = 'red';
    }
}

window.onclick = function (event) {
    if (event.target == modal) {
        closeLoginModal();
    }
    const serviceModal = document.getElementById('serviceEnquiryModal');
    if (event.target == serviceModal) {
        closeServiceModal();
    }
    const enquiryModal = document.getElementById('enquiryModal');
    if (enquiryModal && event.target == enquiryModal) {
        closeEnquiryModal();
    }
    const checkoutModal = document.getElementById('checkoutModal');
    if (checkoutModal && event.target == checkoutModal) {
        closeCheckoutModal();
    }
};

document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    const em = document.getElementById('enquiryModal');
    if (em && em.style.display === 'flex') closeEnquiryModal();
    const ch = document.getElementById('checkoutModal');
    if (ch && ch.style.display === 'flex') closeCheckoutModal();
    const cd = document.getElementById('cartDrawer');
    if (cd && cd.classList.contains('active')) toggleCartDrawer();
});

// Authentication Flow
let isWaitingForOtp = false;

function sendOtp() {
    const phone = document.getElementById('loginPhone').value;
    if (!phone) {
        document.getElementById('loginStatus').innerText = 'Please enter a phone number';
        document.getElementById('loginStatus').style.color = 'red';
        return;
    }
    document.getElementById('loginStatus').innerText = 'OTP sent successfully (Simulated: enter any 4 digits)';
    document.getElementById('loginStatus').style.color = 'green';

    document.getElementById('otpGroup').style.display = 'block';
    document.getElementById('sendOtpBtn').style.display = 'none';
    document.getElementById('verifyOtpBtn').style.display = 'block';
}

async function handleLogin(e) {
    e.preventDefault();
    const phone = document.getElementById('loginPhone').value;
    const otp = document.getElementById('loginOtp').value;

    try {
        const response = await fetch(`${API_BASE}/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ phone, otp })
        });

        const data = await response.json();
        if (response.ok) {
            localStorage.setItem('buyerToken', data.token);
            document.getElementById('loginStatus').innerText = data.message;
            document.getElementById('loginStatus').style.color = 'green';
            setTimeout(() => {
                closeLoginModal();
                document.getElementById('loginBtn').innerText = 'Logged In';
            }, 1000);
        } else {
            document.getElementById('loginStatus').innerText = data.error || 'Login failed';
            document.getElementById('loginStatus').style.color = 'red';
        }
    } catch (err) {
        console.error(err);
        document.getElementById('loginStatus').innerText = 'Server error';
        document.getElementById('loginStatus').style.color = 'red';
    }
}

// Check logged in status on load
window.onload = () => {
    updateContent();
    fetchServices();
    renderCart();
    if (localStorage.getItem('buyerToken')) {
        document.getElementById('loginBtn').innerText = translations[currentLang].btn_login_status || 'Logged In';
    }
}

// Enquiry Form (contact section)
async function handleEnquiry(e) {
    e.preventDefault();
    const name = document.getElementById('enquiryName').value.trim();
    const phone = document.getElementById('enquiryPhone').value.trim();
    const address = document.getElementById('enquiryAddress').value.trim();
    const msgEl = document.getElementById('enquiryMessage');
    const message = msgEl ? msgEl.value.trim() : '';
    const statusEl = document.getElementById('enquiryStatus');
    const t = translations[currentLang];

    const payload = {
        name,
        phone,
        address,
        service_title: 'General enquiry',
        extra_details: message ? JSON.stringify({ message }) : ''
    };

    statusEl.innerText = t.enquiry_submitting;
    statusEl.style.color = 'var(--black)';

    try {
        const response = await fetch(`${API_BASE}/enquiry`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });

        if (response.ok) {
            statusEl.innerText = t.enquiry_success;
            statusEl.style.color = 'var(--primary-green)';
            document.getElementById('enquiryForm').reset();
            setTimeout(closeEnquiryModal, 2000);
        } else {
            const data = await response.json();
            statusEl.innerText = data.error || t.enquiry_fail;
            statusEl.style.color = 'red';
        }
    } catch (err) {
        statusEl.innerText = currentLang === 'en' ? 'Server error' : 'सर्व्हर त्रुटी';
        statusEl.style.color = 'red';
    }
}

// Scheme Application Form
async function handleSchemeApply(e) {
    e.preventDefault();
    const token = localStorage.getItem('buyerToken');
    if (!token) {
        document.getElementById('schemeStatus').innerText = 'Please login first to apply.';
        document.getElementById('schemeStatus').style.color = 'red';
        openLoginModal();
        return;
    }

    const formData = new FormData();
    formData.append('name', document.getElementById('schemeName').value);
    formData.append('phone', document.getElementById('schemePhone').value);
    formData.append('scheme_type', document.getElementById('schemeType').value);
    formData.append('state', document.getElementById('schemeState').value);

    const aadhaar = document.getElementById('schemeAadhaar').files[0];
    const bill = document.getElementById('schemeBill').files[0];

    if (aadhaar) formData.append('aadhaar', aadhaar);
    if (bill) formData.append('electricityBill', bill);

    document.getElementById('schemeStatus').innerText = 'Uploading...';
    document.getElementById('schemeStatus').style.color = 'var(--black)';

    try {
        const response = await fetch(`${API_BASE}/scheme-apply`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`
            },
            body: formData
        });

        const data = await response.json();
        if (response.ok) {
            document.getElementById('schemeStatus').innerText = 'Application submitted successfully!';
            document.getElementById('schemeStatus').style.color = 'var(--primary-green)';
            document.getElementById('schemeForm').reset();
        } else {
            document.getElementById('schemeStatus').innerText = data.error || 'Failed to apply';
            document.getElementById('schemeStatus').style.color = 'red';
        }
    } catch (err) {
        document.getElementById('schemeStatus').innerText = 'Server error';
        document.getElementById('schemeStatus').style.color = 'red';
    }
}

// --- Shopping Cart Feature ---
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function toggleCartDrawer() {
    // Left empty for compatibility, cart has its own page cart.html
}

function showToast(message, linkText, linkUrl) {
    const container = document.getElementById('toastContainer');
    if (!container) return;
    
    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.innerHTML = `
        <span>${message}</span>
        ${linkText && linkUrl ? `<a href="${linkUrl}" class="toast-btn">${linkText}</a>` : ''}
    `;
    
    container.appendChild(toast);
    
    // Auto-remove after 4 seconds
    setTimeout(() => {
        toast.style.animation = 'slideInToast 0.3s cubic-bezier(0.16, 1, 0.3, 1) reverse';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

function addToCart(id, title, price, img) {
    const existing = cart.find(item => item.id === id);
    if (existing) {
        existing.quantity += 1;
    } else {
        cart.push({ id, title, price, img, quantity: 1 });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    
    // Show toast
    const msg = currentLang === 'en' ? 'Added to cart!' : 'कार्टमध्ये जोडले!';
    const viewCartText = currentLang === 'en' ? 'View Cart' : 'कार्ट पहा';
    showToast(msg, viewCartText, 'cart.html');
}

function updateQuantity(id, change) {
    const item = cart.find(item => item.id === id);
    if (!item) return;
    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(id);
        return;
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function removeFromCart(id) {
    cart = cart.filter(item => item.id !== id);
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
}

function renderCart() {
    // 1. Update navbar badge if it exists
    const badgeEl = document.getElementById('cartBadge');
    let totalItems = 0;
    cart.forEach(item => {
        totalItems += item.quantity;
    });
    if (badgeEl) {
        badgeEl.innerText = totalItems;
    }
    
    // 2. Render cart page content if we are on cart.html page (#cartPageContainer exists)
    const pageContainer = document.getElementById('cartPageContainer');
    if (!pageContainer) return;
    
    if (cart.length === 0) {
        pageContainer.innerHTML = `
            <div class="col-span-2 text-center py-16 bg-white rounded-2xl shadow-soft border border-gray-100">
                <svg class="mx-auto h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                </svg>
                <h3 class="mt-4 text-xl font-bold text-gray-900" data-i18n="cart_empty">${currentLang === 'en' ? 'Your cart is empty' : 'तुमची कार्ट रिकामी आहे'}</h3>
                <p class="mt-2 text-gray-500" data-i18n="cart_empty_sub">${currentLang === 'en' ? 'Add some solar items from our shop to get started!' : 'सुरू करण्यासाठी आमच्या स्टोअरमधून काही सौर उत्पादने जोडा!'}</p>
                <div class="mt-6">
                    <a href="shop.html" class="btn btn-primary inline-block">${currentLang === 'en' ? 'Go to Shop' : 'स्टोअरवर जा'}</a>
                </div>
            </div>
        `;
        return;
    }
    
    let cartHtml = `
        <!-- Left: Cart Items Table -->
        <div class="cart-table-container">
            <table class="cart-table">
                <thead>
                    <tr>
                        <th colspan="2" data-i18n="col_product">${currentLang === 'en' ? 'Product' : 'उत्पादन'}</th>
                        <th data-i18n="col_price">${currentLang === 'en' ? 'Price' : 'किंमत'}</th>
                        <th data-i18n="col_qty">${currentLang === 'en' ? 'Quantity' : 'प्रमाण'}</th>
                        <th data-i18n="col_total">${currentLang === 'en' ? 'Total' : 'एकूण'}</th>
                    </tr>
                </thead>
                <tbody>
    `;
    
    let subtotal = 0;
    
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        subtotal += itemTotal;
        
        cartHtml += `
            <tr>
                <td style="width: 90px;">
                    <img src="${item.img}" alt="${item.title}" class="cart-item-row-img">
                </td>
                <td class="cart-item-title-col">
                    <h4>${item.title}</h4>
                    <button class="cart-item-remove-link" onclick="removeFromCart('${item.id}')">${currentLang === 'en' ? 'Remove' : 'काढून टाका'}</button>
                </td>
                <td>₹${item.price.toLocaleString('en-IN')}</td>
                <td>
                    <div class="cart-item-qty">
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', -1)">-</button>
                        <span class="qty-val">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity('${item.id}', 1)">+</button>
                    </div>
                </td>
                <td class="font-bold text-emerald-600">₹${itemTotal.toLocaleString('en-IN')}</td>
            </tr>
        `;
    });
    
    cartHtml += `
                </tbody>
            </table>
        </div>
        
        <!-- Right: Summary & Checkout Form -->
        <div class="cart-summary-card">
            <h3 data-i18n="summary_title">${currentLang === 'en' ? 'Order Summary' : 'ऑर्डर सारांश'}</h3>
            
            <div class="summary-row-details">
                <span data-i18n="summary_items">${currentLang === 'en' ? 'Total Items' : 'एकूण उत्पादने'}</span>
                <span>${totalItems}</span>
            </div>
            <div class="summary-row-details">
                <span data-i18n="summary_shipping">${currentLang === 'en' ? 'Shipping' : 'डिलिव्हरी'}</span>
                <span class="text-green-600 font-medium" data-i18n="summary_free">${currentLang === 'en' ? 'FREE' : 'मोफत'}</span>
            </div>
            
            <div class="summary-row-total">
                <span data-i18n="cart_subtotal">${currentLang === 'en' ? 'Subtotal' : 'एकूण रक्कम'}</span>
                <span>₹${subtotal.toLocaleString('en-IN')}</span>
            </div>
            
            <!-- Checkout details embedded form -->
            <form id="cartPageCheckoutForm" class="space-y-4" onsubmit="submitCheckout(event)">
                <h4 class="font-bold text-gray-800 text-sm uppercase tracking-wider mb-2" data-i18n="delivery_details_title">${currentLang === 'en' ? 'Delivery Details' : 'डिलिव्हरी पत्ता'}</h4>
                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1" data-i18n="label_name">${currentLang === 'en' ? 'Full Name' : 'पूर्ण नाव'}</label>
                    <input type="text" id="checkoutPageName" required placeholder="${currentLang === 'en' ? 'Enter full name' : 'पूर्ण नाव प्रविष्ट करा'}"
                        class="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 outline-none">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1" data-i18n="label_phone">${currentLang === 'en' ? 'Phone Number' : 'फोन नंबर'}</label>
                    <input type="tel" id="checkoutPagePhone" required inputmode="numeric" placeholder="${currentLang === 'en' ? 'Enter phone number' : 'फोन नंबर प्रविष्ट करा'}"
                        class="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 outline-none">
                </div>
                <div>
                    <label class="block text-xs font-semibold text-gray-600 mb-1" data-i18n="label_address">${currentLang === 'en' ? 'Delivery Address' : 'डिलिव्हरीचा पत्ता'}</label>
                    <textarea id="checkoutPageAddress" rows="3" required placeholder="${currentLang === 'en' ? 'Enter complete address with pincode' : 'पिनकोडसह संपूर्ण पत्ता प्रविष्ट करा'}"
                        class="w-full rounded-xl border border-gray-200 bg-gray-50 px-3 py-2 text-gray-900 focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-500/20 outline-none resize-y min-h-[72px]"></textarea>
                </div>
                
                <button type="submit" class="btn btn-primary btn-block" style="margin-top: 15px;" data-i18n="btn_place_order">
                    ${currentLang === 'en' ? 'Place Order on WhatsApp 💬' : 'व्हॉट्सॲपवर ऑर्डर द्या 💬'}
                </button>
            </form>
        </div>
    `;
    
    pageContainer.innerHTML = cartHtml;
}

function openCheckoutModal() {
    // Replaced by inline form on cart.html, left for compatibility
}

function closeCheckoutModal() {
    // Replaced by inline form on cart.html, left for compatibility
}

function submitCheckout(e) {
    e.preventDefault();
    const nameInput = document.getElementById('checkoutPageName');
    const phoneInput = document.getElementById('checkoutPagePhone');
    const addressInput = document.getElementById('checkoutPageAddress');
    
    if (!nameInput || !phoneInput || !addressInput) return;
    
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();
    const address = addressInput.value.trim();
    
    if (!name || !phone || !address) return;
    
    // Create WhatsApp Order message
    let message = `*NEW SOLAR ORDER* ☀️\n\n`;
    message += `*Customer Details:*\n`;
    message += `• Name: ${name}\n`;
    message += `• Phone: ${phone}\n`;
    message += `• Delivery Address: ${address}\n\n`;
    message += `*Order Items:*\n`;
    
    let total = 0;
    cart.forEach(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        message += `• ${item.title} x ${item.quantity} = ₹${itemTotal.toLocaleString('en-IN')}\n`;
    });
    
    message += `\n*Grand Total: ₹${total.toLocaleString('en-IN')}*`;
    
    // Construct WhatsApp Link
    const waUrl = `https://wa.me/919699950115?text=${encodeURIComponent(message)}`;
    
    // Clear cart
    cart = [];
    localStorage.setItem('cart', JSON.stringify(cart));
    renderCart();
    
    // Reset form
    if (document.getElementById('cartPageCheckoutForm')) {
        document.getElementById('cartPageCheckoutForm').reset();
    }
    
    // Open WhatsApp
    window.open(waUrl, '_blank');
}

/* --- Dark Mode Feature --- */
function toggleDarkMode() {
    const isDark = document.body.classList.toggle('dark-mode');
    localStorage.setItem('darkMode', isDark ? 'enabled' : 'disabled');
}

function initDarkMode() {
    const saved = localStorage.getItem('darkMode');
    if (saved === 'enabled') {
        document.body.classList.add('dark-mode');
    }
}

/* --- Scroll triggered fade-in --- */
function initScrollAnimations() {
    const items = document.querySelectorAll('.animate-fade-in');
    if (items.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.15 });

    items.forEach(item => observer.observe(item));
}

/* --- Counter Symmetrical Animation --- */
function animateCounters() {
    const counters = document.querySelectorAll('[data-counter-target]');
    counters.forEach(counter => {
        const target = Number(counter.getAttribute('data-counter-target'));
        const speed = 100; // lower is faster
        const increment = target / speed;
        
        let current = 0;
        const update = () => {
            current += increment;
            if (current < target) {
                counter.innerText = Math.ceil(current).toLocaleString('en-IN');
                setTimeout(update, 10);
            } else {
                counter.innerText = target.toLocaleString('en-IN');
            }
        };
        update();
    });
}

/* --- AI Chatbot Simulator --- */
function toggleChatWindow() {
    const win = document.getElementById('aiChatWindow');
    if (win) {
        win.classList.toggle('active');
        if (win.classList.contains('active')) {
            // Scroll to bottom
            const body = win.querySelector('.chat-body');
            body.scrollTop = body.scrollHeight;
        }
    }
}

function sendBotMessage(text) {
    const chatBody = document.getElementById('aiChatBody');
    if (!chatBody) return;
    
    const bubble = document.createElement('div');
    bubble.className = 'chat-bubble bot';
    bubble.innerText = text;
    chatBody.appendChild(bubble);
    chatBody.scrollTop = chatBody.scrollHeight;
}

function sendUserMessage() {
    const input = document.getElementById('aiChatInput');
    const chatBody = document.getElementById('aiChatBody');
    if (!input || !chatBody || !input.value.trim()) return;

    const userText = input.value.trim();
    
    // Append User message
    const userBubble = document.createElement('div');
    userBubble.className = 'chat-bubble user';
    userBubble.innerText = userText;
    chatBody.appendChild(userBubble);
    
    input.value = '';
    chatBody.scrollTop = chatBody.scrollHeight;
    
    // Simulate AI response delay
    setTimeout(() => {
        const reply = getBotReply(userText);
        sendBotMessage(reply);
    }, 800);
}

function getBotReply(query) {
    const text = query.toLowerCase();
    
    if (text.includes('subsidy') || text.includes('scheme') || text.includes('yojana') || text.includes('government') || text.includes('govt')) {
        return currentLang === 'en' 
            ? "Maharashtra Government offers up to 60% subsidy for rooftop solar under PM Surya Ghar Muft Bijli Yojana. You will need an Aadhaar card and MSEB electricity bill to apply. Head over to our home page or 'Get Quote' page to start."
            : "पीएम सूर्य घर मोफत वीज योजनेअंतर्गत महाराष्ट्र शासन रूफटॉप सोलरसाठी ६०% पर्यंत सबसिडी देते. अर्ज करण्यासाठी तुम्हाला आधार कार्ड आणि MSEB वीज बिलाची आवश्यकता असेल. सुरू करण्यासाठी आमच्या मुख्यपृष्ठाला किंवा 'Get Quote' ला भेट द्या.";
    }
    
    if (text.includes('calculate') || text.includes('savings') || text.includes('calculator') || text.includes('bill')) {
        return currentLang === 'en'
            ? "To calculate your exact system requirements and payback period, visit our 'Solar Calculator' page. Just input your monthly bill and roof area!"
            : "तुमच्या विजेच्या गरजेनुसार अचूक सिस्टीम आणि बचतीचे गणित करण्यासाठी आमच्या 'सोलर कॅल्क्युलेटर' पृष्ठाला भेट द्या. फक्त तुमचे मासिक बिल आणि छताचे क्षेत्र प्रविष्ट करा!";
    }
    
    if (text.includes('price') || text.includes('cost') || text.includes('rate') || text.includes('buy') || text.includes('shop')) {
        return currentLang === 'en'
            ? "High-efficiency panels start at ₹14,500 and Smart Hybrid Inverters (5kVA) start at ₹42,000. You can browse all items on our 'Shop' page."
            : "उच्च-कार्यक्षम पॅनेल्सची किंमत ₹१४,५०० पासून सुरू होते आणि स्मार्ट हायब्रिड इन्व्हर्टर (५kVA) ₹४२,००० पासून सुरू होतात. आपण आमच्या 'Shop' पृष्ठावर सर्व उत्पादने पाहू शकता.";
    }

    if (text.includes('project') || text.includes('work') || text.includes('portfolio') || text.includes('completed')) {
        return currentLang === 'en'
            ? "We have successfully commissioned over 30+ GW of residential, commercial, and agricultural solar projects in Satara and all over Maharashtra. Check them out on our 'Projects' page!"
            : "आम्ही सातारा आणि संपूर्ण महाराष्ट्रात ३०+ GW पेक्षा जास्त निवासी, व्यावसायिक आणि कृषी सौर प्रकल्प यशस्वीरित्या कार्यान्वित केले आहेत. ते आमच्या 'प्रकल्प' पृष्ठावर पहा!";
    }

    return currentLang === 'en'
        ? "Hello! I am your AI Solar Assistant. I can answer questions about Maharashtra subsidies, estimate your solar savings, recommend system packages, or guide you through the Quote process. What can I help you with today?"
        : "नमस्कार! मी तुमचा AI सोलर असिस्टंट आहे. मी तुम्हाला महाराष्ट्र शासनाच्या सबसिडीबद्दल माहिती देऊ शकतो, तुमच्या सौर बचतीचा अंदाज लावू शकतो किंवा कोटेशन प्रक्रियेत मदत करू शकतो. मी आज तुम्हाला काय मदत करू?";
}

/* --- FAQ Accordion Logic --- */
function initFaqAccordion() {
    const headers = document.querySelectorAll('.faq-header');
    headers.forEach(h => {
        h.addEventListener('click', () => {
            const item = h.parentElement;
            const isActive = item.classList.contains('active');
            
            // Close all items
            document.querySelectorAll('.faq-accordion-item').forEach(i => i.classList.remove('active'));
            
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

function filterFaq() {
    const query = document.getElementById('faqSearchInput').value.toLowerCase();
    const items = document.querySelectorAll('.faq-accordion-item');
    
    items.forEach(item => {
        const question = item.querySelector('.faq-header span').innerText.toLowerCase();
        const answer = item.querySelector('.faq-body p').innerText.toLowerCase();
        if (question.includes(query) || answer.includes(query)) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}

/* --- Solar Calculator Engine --- */
function runSolarCalculator() {
    const billInput = document.getElementById('calcBill');
    const areaInput = document.getElementById('calcArea');
    const typeSelect = document.getElementById('calcRoofType');
    
    if (!billInput || !areaInput) return;
    
    const bill = Number(billInput.value) || 2000;
    const area = Number(areaInput.value) || 300;
    const roofType = typeSelect ? typeSelect.value : 'RCC';
    
    // Calculation Rules
    // 1kW system yields ~120 units per month, requires ~100 sq ft, costs ~₹50,000 (after subsidies)
    // Avg rate per unit = ₹8
    const unitsConsuming = bill / 8;
    let recSize = Math.round((unitsConsuming / 120) * 10) / 10;
    const maxSizeByArea = Math.floor(area / 100);
    
    if (recSize > maxSizeByArea) {
        recSize = maxSizeByArea;
    }
    if (recSize < 1) recSize = 1;
    
    const systemCost = recSize * 45000; // Net cost after subsidy
    const annualSavings = recSize * 120 * 12 * 8; // kW * units * months * rate
    const payback = Math.round((systemCost / annualSavings) * 10) / 10;
    const co2Saved = Math.round(recSize * 1.2 * 10) / 10; // metric tonnes annually
    
    // Update DOM
    document.getElementById('calcResultSize').innerText = `${recSize} kW`;
    document.getElementById('calcResultCost').innerText = `₹${systemCost.toLocaleString('en-IN')}`;
    document.getElementById('calcResultSavings').innerText = `₹${annualSavings.toLocaleString('en-IN')}`;
    document.getElementById('calcResultPayback').innerText = `${payback} Years`;
    document.getElementById('calcResultCO2').innerText = `${co2Saved} Tonnes`;
    
    // Render Savings Advisor recommendation
    const advisorPanel = document.getElementById('aiAdvisorRecommendation');
    if (advisorPanel) {
        advisorPanel.style.display = 'block';
        let packageTitle = "Residential Solar Starter Package";
        let packageDesc = "Best suited for homes with low-to-medium consumption. Provides reliable backup and saves up to 80% on bills.";
        if (recSize >= 5 && recSize < 10) {
            packageTitle = "Medium Rooftop Solar Package";
            packageDesc = "Ideal for larger homes or small offices. Handles heavy loads like Air Conditioners and pumps easily.";
        } else if (recSize >= 10) {
            packageTitle = "Commercial Grid-Tie Mega Package";
            packageDesc = "High capacity design optimized for shops, farms, or light industrial usage. Maximises return on investment.";
        }
        
        document.getElementById('advisorPackageTitle').innerText = packageTitle;
        document.getElementById('advisorPackageDesc').innerText = packageDesc;
    }
    
    // Render ROI Graph (SVG Path Builder)
    renderRoiSvg(annualSavings, systemCost);
}

function renderRoiSvg(annualSavings, initialCost) {
    const svg = document.getElementById('calcRoiSvg');
    if (!svg) return;
    svg.innerHTML = '';
    
    const width = svg.clientWidth || 450;
    const height = 240;
    const padding = 40;
    
    // Generate 15 years savings trend data
    const years = 15;
    const dataPoints = [];
    
    for (let i = 0; i <= years; i++) {
        const cumulativeSavings = (annualSavings * i) - initialCost;
        dataPoints.push({ year: i, net: cumulativeSavings });
    }
    
    const minNet = -initialCost;
    const maxNet = (annualSavings * years) - initialCost;
    const netRange = maxNet - minNet;
    
    // Draw grid axes
    const axisYZero = height - padding - ((0 - minNet) / netRange) * (height - 2 * padding);
    
    // X Axis line
    const xAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    xAxis.setAttribute('x1', padding);
    xAxis.setAttribute('y1', axisYZero);
    xAxis.setAttribute('x2', width - padding);
    xAxis.setAttribute('y2', axisYZero);
    xAxis.setAttribute('stroke', '#64748b');
    xAxis.setAttribute('stroke-width', '1.5');
    svg.appendChild(xAxis);
    
    // Y Axis line
    const yAxis = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    yAxis.setAttribute('x1', padding);
    yAxis.setAttribute('y1', padding);
    yAxis.setAttribute('x2', padding);
    yAxis.setAttribute('y2', height - padding);
    yAxis.setAttribute('stroke', '#64748b');
    yAxis.setAttribute('stroke-width', '1.5');
    svg.appendChild(yAxis);
    
    // Build path points
    let points = '';
    dataPoints.forEach((pt, idx) => {
        const x = padding + (idx / years) * (width - 2 * padding);
        const y = height - padding - ((pt.net - minNet) / netRange) * (height - 2 * padding);
        points += `${idx === 0 ? 'M' : 'L'} ${x} ${y} `;
        
        // Draw small dot
        const dot = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        dot.setAttribute('cx', x);
        dot.setAttribute('cy', y);
        dot.setAttribute('r', '4');
        dot.setAttribute('fill', pt.net >= 0 ? '#16a34a' : '#ef4444');
        svg.appendChild(dot);
    });
    
    // Draw line path
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    path.setAttribute('d', points);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', '#16a34a');
    path.setAttribute('stroke-width', '3');
    svg.appendChild(path);
    
    // Add text labels
    // Label for Initial Investment
    const initLbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    initLbl.setAttribute('x', padding + 10);
    initLbl.setAttribute('y', height - padding - 10);
    initLbl.setAttribute('font-size', '10px');
    initLbl.setAttribute('fill', '#ef4444');
    initLbl.textContent = `Cost: -₹${Math.round(initialCost/1000)}k`;
    svg.appendChild(initLbl);
    
    // Label for Final Profit
    const finalLbl = document.createElementNS('http://www.w3.org/2000/svg', 'text');
    finalLbl.setAttribute('x', width - padding - 85);
    finalLbl.setAttribute('y', padding + 15);
    finalLbl.setAttribute('font-size', '10px');
    finalLbl.setAttribute('fill', '#16a34a');
    finalLbl.setAttribute('font-weight', 'bold');
    finalLbl.textContent = `15Y Net: +₹${Math.round(maxNet/1000)}k`;
    svg.appendChild(finalLbl);
}

/* --- Projects Search & Modal details viewer --- */
const mockProjects = [
    { id: 'proj1', title: 'Satara Residential Rooftop', category: 'residential', capacity: '5 kW', location: 'Satara City', date: 'May 2026', img: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=600&q=80', yield: '7,300 kWh/Yr', client: 'Deshmukh Family', tech: 'Waaree Mono PERC Panels, Hybrid MPPT Inverter', review: 'Extremely satisfied with the speed of government approvals and installation!' },
    { id: 'proj2', title: 'Pawar Agro Pump Farm', category: 'agricultural', capacity: '10 kW', location: 'Koregaon', date: 'April 2026', img: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&w=600&q=80', yield: '14,600 kWh/Yr', client: 'Ramesh Pawar', tech: 'Submersible Solar Pump, Ground Mount Structure', review: 'Our crop watering is completely free now. High recommendation.' },
    { id: 'proj3', title: 'Patil Plaza Commercial Mall', category: 'commercial', capacity: '25 kW', location: 'Karad', date: 'March 2026', img: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=600&q=80', yield: '36,500 kWh/Yr', client: 'Patil Properties', tech: 'Commercial Grid-Tie Symmetrical Sizing system', review: 'Slashed our commercial business energy billing by over 75%!' }
];

function initProjectsPage() {
    renderProjectsList(mockProjects);
}

function filterProjects(cat, event) {
    if (event) {
        event.preventDefault();
        document.querySelectorAll('.tab-btn').forEach(btn => btn.classList.remove('active'));
        event.target.classList.add('active');
    }
    
    if (cat === 'all') {
        renderProjectsList(mockProjects);
    } else {
        const filtered = mockProjects.filter(p => p.category === cat);
        renderProjectsList(filtered);
    }
}

function searchProjects() {
    const query = document.getElementById('projectSearch').value.toLowerCase();
    const filtered = mockProjects.filter(p => p.title.toLowerCase().includes(query) || p.location.toLowerCase().includes(query));
    renderProjectsList(filtered);
}

function renderProjectsList(list) {
    const grid = document.getElementById('projectsGrid');
    if (!grid) return;
    grid.innerHTML = '';
    
    if (list.length === 0) {
        grid.innerHTML = `<p class="col-span-full text-center text-gray-500 py-12">${currentLang === 'en' ? 'No projects match your search criteria.' : 'तुमच्या शोधाशी जुळणारा कोणताही प्रकल्प आढळला नाही.'}</p>`;
        return;
    }
    
    list.forEach(p => {
        const card = document.createElement('div');
        card.className = 'card product-card cursor-pointer';
        card.onclick = () => openProjectDetailsModal(p.id);
        card.innerHTML = `
            <div class="product-media">
                <img src="${p.img}" alt="${p.title}" class="product-img">
                <span class="product-tag">${p.capacity}</span>
            </div>
            <div class="product-info">
                <h3>${p.title}</h3>
                <p>📍 ${p.location} | 📅 ${p.date}</p>
                <button class="btn btn-outline btn-block mt-3">${currentLang === 'en' ? 'View Details' : 'तपशील पहा'}</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

function openProjectDetailsModal(id) {
    const p = mockProjects.find(item => item.id === id);
    if (!p) return;
    
    document.getElementById('modalProjTitle').innerText = p.title;
    document.getElementById('modalProjImg').src = p.img;
    document.getElementById('modalProjCapacity').innerText = p.capacity;
    document.getElementById('modalProjLocation').innerText = p.location;
    document.getElementById('modalProjDate').innerText = p.date;
    document.getElementById('modalProjYield').innerText = p.yield;
    document.getElementById('modalProjTech').innerText = p.tech;
    document.getElementById('modalProjClient').innerText = p.client;
    document.getElementById('modalProjReview').innerText = `"${p.review}"`;
    
    document.getElementById('projectDetailsModal').style.display = 'flex';
}

function closeProjectDetailsModal() {
    const modal = document.getElementById('projectDetailsModal');
    if (modal) modal.style.display = 'none';
}

/* --- Customer Portal Dashboard Simulations --- */
function initPortalDashboard() {
    // Check if buyer token exists, if not redirect to login tab
    const token = localStorage.getItem('buyerToken');
    if (!token) {
        document.getElementById('portalGuestView').style.display = 'block';
        document.getElementById('portalUserView').style.display = 'none';
        return;
    }
    
    document.getElementById('portalGuestView').style.display = 'none';
    document.getElementById('portalUserView').style.display = 'block';
    
    // Simulate interactive production chart
    renderPortalChart('daily');
}

function renderPortalChart(type) {
    const container = document.getElementById('portalChartBars');
    if (!container) return;
    container.innerHTML = '';
    
    let labels = [];
    let values = [];
    let unit = 'kWh';
    
    if (type === 'daily') {
        labels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
        values = [18.2, 22.4, 24.1, 15.6, 23.0, 26.5, 21.8];
    } else if (type === 'monthly') {
        labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
        values = [420, 490, 560, 680, 720, 510];
    } else {
        labels = ['2023', '2024', '2025', '2026'];
        values = [5200, 5800, 6400, 3100];
        unit = 'MWh';
    }
    
    const maxVal = Math.max(...values);
    
    labels.forEach((lbl, idx) => {
        const val = values[idx];
        const pctHeight = (val / maxVal) * 85; // Max 85% height
        
        const barWrap = document.createElement('div');
        barWrap.className = 'chart-bar-wrap';
        barWrap.innerHTML = `
            <div class="chart-bar-fill" data-value="${val} ${unit}" style="height: ${pctHeight}%; width: 50%;"></div>
            <span class="chart-label-x">${lbl}</span>
        `;
        container.appendChild(barWrap);
    });
}

function handlePortalLogout() {
    localStorage.removeItem('buyerToken');
    initPortalDashboard();
}

/* --- Blog listing & details --- */
const mockBlogs = [
    { id: 'blog1', title: 'PM Surya Ghar Yojana Maharashtra Guide', category: 'subsidies', author: 'Mohit Borde', date: 'June 01, 2026', summary: 'Everything you need to know about applying for residential solar rooftop subsidies in Maharashtra.', body: 'Maharashtra state leads the implementation of the PM Surya Ghar Muft Bijli Yojana. Under this subsidy framework, households installing up to 3kW capacity systems can receive central assistance of up to ₹78,000 directly credited to their bank accounts. Additionally, Maharashtra state power distribution (MSEDCL) offers simplified grid-tie applications and net metering installations. Documentation requirements are minimal, consisting primarily of electricity bills matching applicant identity and Aadhaar card validations. Make sure to apply only through verified channels to expedite your approval process.' },
    { id: 'blog2', title: 'Choosing the Right Solar Inverter: Hybrid vs Grid-Tie', category: 'technology', author: 'Rahul G. (Solar Engineer)', date: 'May 18, 2026', summary: 'Understand the critical differences between Hybrid and Grid-Tie inverters to pick the best fit.', body: 'For most rooftop solar installations, picking the correct inverter topology determines overall system flexibility. Grid-Tie inverters are common for net-metered installations where storage is not required, feeding excess generation directly into the MSEB grid. Hybrid inverters, however, combine solar power, grid synchronization, and battery storage controllers. These systems keep your house powered even during load shedding and grid outages, making them highly desirable for regions experiencing frequent cuts. Learn more about Havells and Waaree models in our store.' }
];

function initBlogPage() {
    renderBlogList(mockBlogs);
}

function renderBlogList(list) {
    const grid = document.getElementById('blogGrid');
    if (!grid) return;
    grid.innerHTML = '';
    
    list.forEach(b => {
        const card = document.createElement('div');
        card.className = 'card product-card cursor-pointer';
        card.onclick = () => showBlogPostDetails(b.id);
        card.innerHTML = `
            <div class="product-info">
                <span class="text-xs uppercase text-green-600 font-bold">${b.category}</span>
                <h3 class="mt-2 text-lg font-bold">${b.title}</h3>
                <p class="text-slate-500 mt-2">${b.summary}</p>
                <div class="flex justify-between items-center mt-4 border-t pt-4">
                    <small>By ${b.author}</small>
                    <small>${b.date}</small>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });
}

function showBlogPostDetails(id) {
    const b = mockBlogs.find(item => item.id === id);
    if (!b) return;
    
    const listWrapper = document.getElementById('blogListWrapper');
    const detailsWrapper = document.getElementById('blogDetailsWrapper');
    if (!listWrapper || !detailsWrapper) return;
    
    document.getElementById('blogPostTitle').innerText = b.title;
    document.getElementById('blogPostAuthor').innerText = b.author;
    document.getElementById('blogPostDate').innerText = b.date;
    document.getElementById('blogPostBody').innerText = b.body;
    
    listWrapper.style.display = 'none';
    detailsWrapper.style.display = 'block';
}

function hideBlogPostDetails() {
    const listWrapper = document.getElementById('blogListWrapper');
    const detailsWrapper = document.getElementById('blogDetailsWrapper');
    if (!listWrapper || !detailsWrapper) return;
    
    listWrapper.style.display = 'block';
    detailsWrapper.style.display = 'none';
}

function sharePost(network) {
    const title = document.getElementById('blogPostTitle').innerText;
    const shareText = `Read "${title}" at Green Energy Satara!`;
    const shareUrl = window.location.href;
    
    let url = '';
    if (network === 'whatsapp') {
        url = `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`;
    } else if (network === 'twitter') {
        url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(shareUrl)}`;
    } else {
        navigator.clipboard.writeText(shareUrl).then(() => {
            alert('Article link copied to clipboard!');
        });
        return;
    }
    window.open(url, '_blank');
}

/* --- Global Initialization --- */
const originalOnload = window.onload;
window.onload = () => {
    if (originalOnload) originalOnload();
    
    initDarkMode();
    initScrollAnimations();
    
    // Animate stats counter if on index page
    if (document.querySelector('[data-counter-target]')) {
        setTimeout(animateCounters, 300);
    }
    
    // Auto-initialize calculator page engine
    if (document.getElementById('calcBill')) {
        runSolarCalculator();
    }
    
    // Auto-initialize projects
    if (document.getElementById('projectsGrid')) {
        initProjectsPage();
    }
    
    // Auto-initialize Portal
    if (document.getElementById('portalChartBars') || document.getElementById('portalGuestView')) {
        initPortalDashboard();
    }
    
    // Auto-initialize FAQ
    if (document.querySelector('.faq-header')) {
        initFaqAccordion();
    }
    
    // Auto-initialize Blog
    if (document.getElementById('blogGrid')) {
        initBlogPage();
    }
};

