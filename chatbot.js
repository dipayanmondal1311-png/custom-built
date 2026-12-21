document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // HEERA AI — PREDEFINED PHOTOGRAPHY ASSISTANT
    // ==========================================

    const form = document.getElementById("ai-chat-form");
    const input = document.getElementById("ai-chat-input");
    const messages = document.getElementById("ai-messages");
    const suggestions = document.querySelectorAll(".suggestion");

    // Floating chatbot controls
    const launcher = document.getElementById("heera-ai-launcher");
    const panel = document.getElementById("heera-ai-panel");
    const closeButton = document.getElementById("heera-ai-close");


    // ==========================================
    // FLOATING CHAT PANEL
    // ==========================================

    function openPanel() {

        if (!panel) return;

        panel.hidden = false;
        panel.setAttribute("aria-hidden", "false");

        launcher?.setAttribute("aria-expanded", "true");

        input?.focus();

    }

    function closePanel() {

        if (!panel) return;

        panel.hidden = true;
        panel.setAttribute("aria-hidden", "true");

        launcher?.setAttribute("aria-expanded", "false");

    }

    if (launcher && panel) {

        launcher.addEventListener("click", () => {

            if (panel.hidden) {
                openPanel();
            } else {
                closePanel();
            }

        });

    }

    closeButton?.addEventListener("click", closePanel);

    document.addEventListener("keydown", event => {

        if (event.key === "Escape" && panel && !panel.hidden) {
            closePanel();
        }

    });


    // ==========================================
    // VERIFY REQUIRED CHAT ELEMENTS
    // ==========================================

    if (!form || !input || !messages) {

        console.error(
            "HEERA AI: Required HTML elements not found. " +
            "Check ai-chat-form, ai-chat-input and ai-messages."
        );

        return;

    }


    // ==========================================
    // LANGUAGE SELECTION
    // ==========================================

    let selectedLanguage = null;

    const languageScreen = document.getElementById("heera-language-screen");
    const languageButtons = document.querySelectorAll(".heera-language-option");
    const chatInterface = document.querySelector(".heera-chat-interface");

    const languageCopy = {

        en: {

            online: "Here to assist you",
            welcomeLabel: "WELCOME TO HEERA",
            welcomeTitle: "Every moment deserves to be remembered.",
            welcomeText: "I'm HEERA Assistant. I can help you explore our photography services, wedding packages, bookings and more.",
            welcomePrompt: "How can I help you today?",
            quick: "QUICK QUESTIONS",

            suggestions: [
                "Our Services",
                "Wedding Packages",
                "Book a Session",
                "Contact Us"
            ],

            placeholder: "Ask HEERA anything...",
            inputLabel: "Type your question",
            disclaimer: "AI responses may not contain all information. Please confirm pricing and availability with our team.",
            thinking: "HEERA AI is thinking"

        },

        hi: {

            online: "आपकी सहायता के लिए यहाँ",
            welcomeLabel: "हीरा में आपका स्वागत है",
            welcomeTitle: "हर पल यादगार बनने के योग्य है।",
            welcomeText: "मैं HEERA Assistant हूँ। मैं आपको हमारी फोटोग्राफी सेवाओं, शादी के पैकेज, बुकिंग और अन्य जानकारी में मदद कर सकता हूँ।",
            welcomePrompt: "आज मैं आपकी कैसे मदद कर सकता हूँ?",
            quick: "आम सवाल",

            suggestions: [
                "हमारी सेवाएँ",
                "शादी के पैकेज",
                "बुकिंग करें",
                "संपर्क करें"
            ],

            placeholder: "HEERA से कुछ भी पूछें...",
            inputLabel: "अपना सवाल लिखें",
            disclaimer: "AI के जवाबों में पूरी जानकारी शामिल न भी हो सकती है। कृपया कीमत और उपलब्धता हमारी टीम से पक्की करें।",
            thinking: "HEERA AI जवाब तैयार कर रहा है"

        }

    };


    // ==========================================
    // HINDI RESPONSE TRANSLATIONS
    // ==========================================

    const hindiReplies = {

        "Hello! Welcome to HEERA Photography Jaipur. How can we help you make your special moments unforgettable?":
            "नमस्ते! HEERA Photography Jaipur में आपका स्वागत है। हम आपके खास पलों को यादगार बनाने में आपकी कैसे मदद कर सकते हैं?",

        "Our photography packages start from INR 10,000/-. The final price depends on the type of event, coverage duration, location and your specific requirements. Feel free to contact our team for a personalised quote.":
            "हमारे फोटोग्राफी पैकेज ₹10,000 से शुरू होते हैं। अंतिम कीमत कार्यक्रम, कवरेज की अवधि, लोकेशन और आपकी ज़रूरतों पर निर्भर करती है। व्यक्तिगत कोटेशन के लिए हमारी टीम से संपर्क करें।",

        "Our pre-wedding shoot charges depend on the location, shoot duration, and the photography package you choose. Please contact our team for the latest pricing and a personalised quote. We don't want to give you an incorrect price.":
            "प्री-वेडिंग शूट की कीमत लोकेशन, शूट की अवधि और आपके चुने हुए पैकेज पर निर्भर करती है। सही और नवीनतम कीमत जानने के लिए हमारी टीम से संपर्क करें।",

        "Our candid photography charges depend on your event, coverage duration, and requirements. Please contact our team for the latest pricing and a personalised quote.":
            "कैंडिड फोटोग्राफी की कीमत कार्यक्रम, कवरेज की अवधि और आपकी ज़रूरतों पर निर्भर करती है। नवीनतम कीमत और व्यक्तिगत कोटेशन के लिए हमारी टीम से संपर्क करें।",

        "Our cinematic film packages depend on the event, coverage duration, and requirements. Please contact our team for the latest pricing and a personalised quote.":
            "सिनेमैटिक फिल्म पैकेज कार्यक्रम, कवरेज की अवधि और आपकी ज़रूरतों पर निर्भर करते हैं। कीमत जानने के लिए हमारी टीम से संपर्क करें।",

        "We would love to hear about your event! Please visit our Contact Us page and share your event date, venue and the photography services you need. Our team can then discuss availability with you.":
            "हम आपके कार्यक्रम के बारे में जानना चाहेंगे! कृपया Contact Us पेज पर जाकर कार्यक्रम की तारीख, वेन्यू और ज़रूरी फोटोग्राफी सेवाएँ साझा करें। हमारी टीम उपलब्धता के बारे में आपसे बात करेगी।",

        "Make your love story part of the memories. Our pre-wedding photography can capture natural moments, romantic portraits and creative couple shots. Contact us to discuss your preferred style and location.":
            "अपनी प्रेम कहानी को खूबसूरत यादों में बदलें। हमारी प्री-वेडिंग फोटोग्राफी प्राकृतिक पल, रोमांटिक पोर्ट्रेट और क्रिएटिव कपल शॉट्स कैप्चर करती है। अपनी पसंद की शैली और लोकेशन पर बात करने के लिए संपर्क करें।",

        "Candid photography is all about capturing genuine emotions, spontaneous smiles and those little moments you may not even notice on the day. Ask us about candid coverage for your event.":
            "कैंडिड फोटोग्राफी में सच्ची भावनाएँ, अचानक आई मुस्कान और वे छोटे-छोटे पल कैप्चर किए जाते हैं जिन्हें आप उस दिन शायद देख भी न पाएँ। अपने कार्यक्रम के लिए कैंडिड कवरेज के बारे में पूछें।",

        "A cinematic wedding film brings your special day back to life through meaningful moments, atmosphere and storytelling. Contact us to discuss video coverage for your celebration.":
            "सिनेमैटिक वेडिंग फिल्म खास पलों, माहौल और कहानी के ज़रिए आपके विशेष दिन को फिर से जीवंत करती है। वीडियो कवरेज के लिए हमसे संपर्क करें।",

        "HEERA Photography can help you preserve the memories of your special celebrations. Tell us what kind of event you are planning, along with the date and venue, so we can discuss suitable coverage.":
            "HEERA Photography आपके खास समारोहों की यादें सँजोने में मदद कर सकती है। आप किस तरह का कार्यक्रम आयोजित कर रहे हैं, उसकी तारीख और वेन्यू बताएँ ताकि हम उपयुक्त कवरेज पर चर्चा कर सकें।",

        "Every wedding has a unique story. From emotional rituals to joyful celebrations, wedding photography helps preserve the moments you will want to revisit for years. Contact us to discuss your wedding plans.":
            "हर शादी की अपनी एक अनोखी कहानी होती है। भावुक रस्मों से लेकर खुशियों भरे जश्न तक, वेडिंग फोटोग्राफी उन पलों को सँजोती है जिन्हें आप सालों तक याद करना चाहेंगे। अपनी शादी की योजना पर बात करने के लिए संपर्क करें।",

        "You can explore HEERA Photography's website gallery and portfolio to get an idea of our photography style. If you have a particular look in mind, tell us whether you prefer candid, traditional, romantic or cinematic photography.":
            "हमारी फोटोग्राफी शैली देखने के लिए HEERA Photography की वेबसाइट पर गैलरी और पोर्टफोलियो देखें। आपको कैंडिड, ट्रेडिशनल, रोमांटिक या सिनेमैटिक में से कौन-सी शैली पसंद है, हमें बताएँ।",

        "Please share your event location with us. Our team can confirm whether coverage is available for your venue and whether any travel arrangements are needed.":
            "कृपया अपने कार्यक्रम की लोकेशन साझा करें। हमारी टीम बता सकती है कि आपके वेन्यू पर कवरेज उपलब्ध है या नहीं और यात्रा की कोई व्यवस्था चाहिए या नहीं।",

        "You can contact HEERA Photography through the following details:\n\n📞 Phone: +91 82098 25535\n📧 Email: heeraphotographyjaipur@gmail.com\n\nFor complete contact information and further enquiries, please visit our Contact Us page on this website.":
            "आप नीचे दिए गए विवरणों के ज़रिए HEERA Photography से संपर्क कर सकते हैं:\n\n📞 फ़ोन: +91 82098 25535\n📧 ईमेल: heeraphotographyjaipur@gmail.com\n\nपूरी जानकारी और अन्य पूछताछ के लिए वेबसाइट का Contact Us पेज देखें।",

        "You're very welcome! Thank you for considering HEERA Photography to capture your special moments.":
            "आपका स्वागत है! अपने खास पलों को कैप्चर करने के लिए HEERA Photography पर विचार करने के लिए धन्यवाद।",

        "I can help you explore:\n\n• Photography services\n• Wedding and pre-wedding shoots\n• Candid photography\n• Cinematic films\n• Packages and pricing enquiries\n• Booking and event locations\n• Contact information\n\nWhat would you like to know?":
            "मैं इन विषयों पर आपकी मदद कर सकता हूँ:\n\n• फोटोग्राफी सेवाएँ\n• वेडिंग और प्री-वेडिंग शूट\n• कैंडिड फोटोग्राफी\n• सिनेमैटिक फिल्में\n• पैकेज और कीमत\n• बुकिंग और कार्यक्रम की लोकेशन\n• संपर्क जानकारी\n\nआप क्या जानना चाहेंगे?"

    };


    // Additional Hindi translations

    Object.assign(hindiReplies, {

        "HEERA Photography offers a wide range of photography and videography services:\n\n📸 Wedding Photography & Shoots:\n• Wedding Shoot\n• Cinematic Wedding Shoot\n• Destination Wedding Shoot\n• Vintage Wedding Shoot\n• Wedding Anniversary Shoot\n• Post Wedding Shoot\n• Candid Wedding Shoot\n• Traditional Wedding Shoot\n• Pre Wedding Shoot\n• Teaser Shoot\n\n📸 Other Photography & Shoots:\n• Drone Shoot\n• Newborn Shoot\n• Travel Shoot\n• Candid Photography\n\n🎥 Additional Services:\n• Albums\n• Traditional Videography\n• Cinematography\n\n🌿 Lifestyle Photoshoot:\n• Maternity Shoot\n• Portrait Shoot\n\n🏢 Commercial Photoshoot:\n• Fashion Shoot\n\nWhich service are you interested in? I'd be happy to help you with more details!":
            "HEERA Photography कई तरह की फोटोग्राफी और वीडियोग्राफी सेवाएँ प्रदान करती है:\n\n📸 वेडिंग फोटोग्राफी और शूट:\n• वेडिंग शूट\n• सिनेमैटिक वेडिंग शूट\n• डेस्टिनेशन वेडिंग शूट\n• विंटेज वेडिंग शूट\n• वेडिंग एनिवर्सरी शूट\n• पोस्ट-वेडिंग शूट\n• कैंडिड वेडिंग शूट\n• ट्रेडिशनल वेडिंग शूट\n• प्री-वेडिंग शूट\n• टीज़र शूट\n\n📸 अन्य फोटोग्राफी शूट:\n• ड्रोन शूट\n• न्यूबॉर्न शूट\n• ट्रैवल शूट\n• कैंडिड फोटोग्राफी\n\n🎥 अतिरिक्त सेवाएँ:\n• एल्बम\n• ट्रेडिशनल वीडियोग्राफी\n• सिनेमैटोग्राफी\n\n🌿 लाइफस्टाइल फोटोशूट:\n• मैटरनिटी शूट\n• पोर्ट्रेट शूट\n\n🏢 कमर्शियल फोटोशूट:\n• फैशन शूट\n\nआप किस सेवा के बारे में जानना चाहेंगे? मैं आपको और जानकारी देने में खुशी महसूस करूँगा!",

        "Hello! I'm HEERA Assistant, here to help you explore HEERA Photography's services, learn about packages, enquire about bookings, and find information for your special day. I'm your first point of contact for photography enquiries. How may I assist you today?":
            "नमस्ते! मैं HEERA Assistant हूँ। मैं आपको HEERA Photography की सेवाओं, पैकेज, बुकिंग और आपके खास दिन से जुड़ी जानकारी देने में मदद कर सकता हूँ। फोटोग्राफी से जुड़ी पूछताछ के लिए मैं आपका पहला संपर्क हूँ। मैं आपकी कैसे मदद कर सकता हूँ?",

        "HEERA Photography captures meaningful celebrations through photography and visual storytelling. Explore the website to learn more about our work and services.":
            "HEERA Photography फोटोग्राफी और विज़ुअल स्टोरीटेलिंग के ज़रिए खास समारोहों की यादों को संजोती है। हमारे काम और सेवाओं के बारे में जानने के लिए वेबसाइट देखें।",

        "I'm sorry to hear that your experience has not met your expectations. At HEERA Photography, we value feedback and take concerns seriously. Could you please tell us a little more about what went wrong? You can also contact our team through the Contact Us page so we can understand your concern and help you find a suitable resolution. Thank you for bringing this to our attention.":
            "हमें खेद है कि आपका अनुभव आपकी उम्मीदों के अनुसार नहीं रहा। HEERA Photography में हम आपकी प्रतिक्रिया को महत्व देते हैं और आपकी चिंता को गंभीरता से लेते हैं। कृपया बताएं कि क्या समस्या हुई। आप Contact Us पेज के ज़रिए हमारी टीम से भी संपर्क कर सकते हैं ताकि हम आपकी सहायता कर सकें। हमें इस बारे में बताने के लिए धन्यवाद।"

    });


    // ==========================================
    // CHOOSE LANGUAGE
    // ==========================================

    function chooseLanguage(language) {

        if (!languageCopy[language]) return;

        selectedLanguage = language;

        chatInterface?.classList.add("language-selected");

        const copy = languageCopy[language];

        document.querySelector(".heera-chat-page-brand p")?.replaceChildren(

            Object.assign(
                document.createElement("span"),
                { className: "heera-chat-online-dot" }
            ),

            document.createTextNode(copy.online)

        );

        const welcome = document.querySelector(".heera-chat-welcome-message");

        if (welcome) {

            const welcomeLabel = welcome.querySelector(".heera-chat-welcome-label");
            const welcomeTitle = welcome.querySelector("h3");
            const welcomeText = welcome.querySelector("p");
            const welcomePrompt = welcome.querySelector(".heera-chat-welcome-prompt");

            if (welcomeLabel) welcomeLabel.textContent = copy.welcomeLabel;
            if (welcomeTitle) welcomeTitle.textContent = copy.welcomeTitle;
            if (welcomeText) welcomeText.textContent = copy.welcomeText;
            if (welcomePrompt) welcomePrompt.textContent = copy.welcomePrompt;

        }

        const quickLabel = document.querySelector(".heera-chat-suggestions-label");

        if (quickLabel) {
            quickLabel.textContent = copy.quick;
        }

        suggestions.forEach((button, index) => {

            button.textContent = "";

            const icon = document.createElement("i");

            icon.className = [
                "fa-solid fa-camera",
                "fa-regular fa-heart",
                "fa-regular fa-calendar",
                "fa-regular fa-envelope"
            ][index] || "fa-solid fa-comment";

            button.append(
                icon,
                document.createTextNode(" " + (copy.suggestions[index] || ""))
            );

        });

        input.placeholder = copy.placeholder;
        input.setAttribute("aria-label", copy.inputLabel);

        const disclaimer = document.querySelector(".heera-chat-page-disclaimer");

        if (disclaimer) {
            disclaimer.textContent = copy.disclaimer;
        }

        if (languageScreen) {
            languageScreen.remove();
        }

        input.focus();

    }


    languageButtons.forEach(button => {

        button.addEventListener("click", () => {

            chooseLanguage(button.dataset.language);

        });

    });


    // ==========================================
    // ADD CHAT MESSAGE
    // ==========================================

    function addMessage(text, sender) {

        const bubble = document.createElement("div");

        bubble.className = sender === "user"
            ? "message user-message"
            : "message bot-message";

        bubble.textContent = text;

        messages.appendChild(bubble);

        messages.scrollTop = messages.scrollHeight;

    }


    // ==========================================
    // MATCH QUESTIONS TO PREDEFINED RESPONSES
    // ==========================================

    function getReplyEnglish(message) {

        const text = message
            .toLowerCase()
            .replace(/[^\p{L}\p{N}\s]/gu, " ")
            .replace(/\s+/g, " ")
            .trim();

        const has = (...words) =>
            words.some(word => text.includes(word));


        // ------------------------------------------
        // GREETINGS
        // ------------------------------------------

        if (/^(hi|hello|hey|hii|hiii|हेलो|हैलो|नमस्ते|नमस्कार|হ্যালো|নমস্কার)$/.test(text)) {

            return "Hello! Welcome to HEERA Photography Jaipur. How can we help you make your special moments unforgettable?";

        }


        // ------------------------------------------
        // PRICING AND PACKAGES
        // ------------------------------------------

        const asksPrice = has(
            "price",
            "pricing",
            "cost",
            "costs",
            "charge",
            "charges",
            "how much",
            "rate",
            "rates",
            "budget",
            "package",
            "packages",
            "दाम",
            "दाम",
            "कीमत",
            "पैकेज",
            "starting price",
            "starts from",
            "start from",
            "starting cost",
            "minimum price",
            "minimum cost",
            "starting rate",
            "start at",
            "price start",
            "prices start",
            "beginning price"
        );

        if (asksPrice) {

            // Starting price enquiry

            if (has(
                "starting price",
                "starts from",
                "start from",
                "starting cost",
                "minimum price",
                "minimum cost",
                "starting rate",
                "start at",
                "price start",
                "prices start",
                "beginning price"
            )) {

                return "Our photography packages start from INR 10,000/-. The final price depends on the type of event, coverage duration, location and your specific requirements. Feel free to contact our team for a personalised quote.";

            }


            // Pre-wedding pricing

            if (has(
                "pre wedding",
                "prewedding",
                "couple shoot",
                "engagement shoot"
            )) {

                return "Our pre-wedding shoot charges depend on the location, shoot duration, and the photography package you choose. Please contact our team for the latest pricing and a personalised quote. We don't want to give you an incorrect price.";

            }


            // Candid photography pricing

            if (has("candid")) {

                return "Our candid photography charges depend on your event, coverage duration, and requirements. Please contact our team for the latest pricing and a personalised quote.";

            }


            // Cinematic film pricing

            if (has(
                "cinematic",
                "videography",
                "wedding video",
                "wedding film"
            )) {

                return "Our cinematic film packages depend on the event, coverage duration, and requirements. Please contact our team for the latest pricing and a personalised quote.";

            }


            // General pricing

            return "Our photography packages start from INR 10,000/-. The final price depends on the type of event, coverage duration, location and your specific requirements. Feel free to contact our team for a personalised quote.";

        }


        // ------------------------------------------
        // BOOKING AND AVAILABILITY
        // ------------------------------------------

        if (has(
            "booking",
            "book",
            "reserve",
            "availability",
            "available date",
            "बुकिंग",
            "बुक",
            "बुकिंग करें",
            "तारीख",
            "उपलब्ध"
        )) {

            return "We would love to hear about your event! Please visit our Contact Us page and share your event date, venue and the photography services you need. Our team can then discuss availability with you.";

        }


        // ------------------------------------------
        // PRE-WEDDING PHOTOGRAPHY
        // ------------------------------------------

        if (has(
            "pre wedding",
            "prewedding",
            "engagement shoot",
            "couple shoot",
            "प्री वेडिंग",
            "प्री-वेडिंग",
            "कपल शूट"
        )) {

            return "Make your love story part of the memories. Our pre-wedding photography can capture natural moments, romantic portraits and creative couple shots. Contact us to discuss your preferred style and location.";

        }


        // ------------------------------------------
        // CANDID PHOTOGRAPHY
        // ------------------------------------------

        if (has(
            "candid",
            "natural moments",
            "candid photo",
            "कैंडिड"
        )) {

            return "Candid photography is all about capturing genuine emotions, spontaneous smiles and those little moments you may not even notice on the day. Ask us about candid coverage for your event.";

        }


        // ------------------------------------------
        // CINEMATIC FILMS
        // ------------------------------------------

        if (has(
            "cinematic",
            "wedding film",
            "wedding video",
            "videography",
            "video",
            "वीडियो",
            "सिनेमैटिक"
        )) {

            return "A cinematic wedding film brings your special day back to life through meaningful moments, atmosphere and storytelling. Contact us to discuss video coverage for your celebration.";

        }


        // ------------------------------------------
        // EVENT PHOTOGRAPHY
        // ------------------------------------------

        if (has(
            "event photography",
            "birthday",
            "anniversary",
            "reception",
            "corporate event",
            "जन्मदिन",
            "सालगिरह",
            "रिसेप्शन",
            "कार्यक्रम"
        )) {

            return "HEERA Photography can help you preserve the memories of your special celebrations. Tell us what kind of event you are planning, along with the date and venue, so we can discuss suitable coverage.";

        }


        // ------------------------------------------
        // WEDDING PHOTOGRAPHY
        // ------------------------------------------

        if (has(
            "wedding",
            "marriage",
            "बিয়ে",
            "বিবাহ",
            "शादी",
            "विवाह",
            "वेडिंग"
        )) {

            return "Every wedding has a unique story. From emotional rituals to joyful celebrations, wedding photography helps preserve the moments you will want to revisit for years. Contact us to discuss your wedding plans.";

        }


        // ==========================================
        // SERVICES
        // ==========================================

        if (has(
            "service",
            "services",
            "हमारी सेवाएँ",
            "सेवाएँ",
            "photography",
            "what do you offer",
            "what do you do",
            "shoots",
            "photoshoot",
            "photoshoots"
        )) {

            return "HEERA Photography offers a wide range of photography and videography services:\n\n📸 Wedding Photography & Shoots:\n• Wedding Shoot\n• Cinematic Wedding Shoot\n• Destination Wedding Shoot\n• Vintage Wedding Shoot\n• Wedding Anniversary Shoot\n• Post Wedding Shoot\n• Candid Wedding Shoot\n• Traditional Wedding Shoot\n• Pre Wedding Shoot\n• Teaser Shoot\n\n📸 Other Photography & Shoots:\n• Drone Shoot\n• Newborn Shoot\n• Travel Shoot\n• Candid Photography\n\n🎥 Additional Services:\n• Albums\n• Traditional Videography\n• Cinematography\n\n🌿 Lifestyle Photoshoot:\n• Maternity Shoot\n• Portrait Shoot\n\n🏢 Commercial Photoshoot:\n• Fashion Shoot\n\nWhich service are you interested in? I'd be happy to help you with more details!";

        }


        // ------------------------------------------
        // PORTFOLIO AND GALLERY
        // ------------------------------------------

        if (has(
            "portfolio",
            "gallery",
            "photos",
            "photographs",
            "sample work",
            "previous work",
            "पोर्टफोलियो",
            "गैलरी",
            "तस्वीरें",
            "फोटो"
        )) {

            return "You can explore HEERA Photography's website gallery and portfolio to get an idea of our photography style. If you have a particular look in mind, tell us whether you prefer candid, traditional, romantic or cinematic photography.";

        }


        // ------------------------------------------
        // LOCATION
        // ------------------------------------------

        if (has(
            "location",
            "where are you",
            "area",
            "kolkata",
            "west bengal",
            "travel",
            "लोकेशन",
            "कहाँ",
            "कहां",
            "पता"
        )) {

            return "Please share your event location with us. Our team can confirm whether coverage is available for your venue and whether any travel arrangements are needed.";

        }


        // ------------------------------------------
        // CONTACT DETAILS
        // ------------------------------------------

        if (has(
            "contact",
            "संपर्क करें",
            "phone",
            "phone number",
            "mobile number",
            "email",
            "email address",
            "whatsapp",
            "contact details",
            "contact number",
            "reach you",
            "যোগাযোগ",
            "संपर्क",
            "फोन",
            "मोबाइल",
            "ईमेल",
            "व्हाट्सएप"
        )) {

            return "You can contact HEERA Photography through the following details:\n\n📞 Phone: +91 82098 25535\n📧 Email: heeraphotographyjaipur@gmail.com\n\nFor complete contact information and further enquiries, please visit our Contact Us page on this website.";

        }


        // ------------------------------------------
        // ASSISTANT IDENTITY
        // ------------------------------------------

        if (has(
            "who are you",
            "who r you",
            "what is your name",
            "whats your name",
            "your name",
            "introduce yourself",
            "tell me about yourself",
            "who created you",
            "who is your owner",
            "your owner",
            "are you a bot",
            "are you an ai",
            "your details",
            "chatbot details"
        )) {

            return "Hello! I'm HEERA Assistant, here to help you explore HEERA Photography's services, learn about packages, enquire about bookings, and find information for your special day. I'm your first point of contact for photography enquiries. How may I assist you today?";

        }


        // ------------------------------------------
        // ABOUT HEERA
        // ------------------------------------------

        if (has("about", "heera")) {

            return "HEERA Photography captures meaningful celebrations through photography and visual storytelling. Explore the website to learn more about our work and services.";

        }


        // ------------------------------------------
        // CUSTOMER COMPLAINTS
        // ------------------------------------------

        if (has(
            "not satisfied",
            "unsatisfied",
            "unhappy",
            "disappointed",
            "bad service",
            "poor service",
            "worst service",
            "not good",
            "very bad",
            "complaint",
            "issue",
            "problem",
            "waste of money",
            "not worth it",
            "unprofessional",
            "খারাপ",
            "संतुष्ट नह"
        )) {

            return "I'm sorry to hear that your experience has not met your expectations. At HEERA Photography, we value feedback and take concerns seriously. Could you please tell us a little more about what went wrong? You can also contact our team through the Contact Us page so we can understand your concern and help you find a suitable resolution. Thank you for bringing this to our attention.";

        }


        // ------------------------------------------
        // THANK YOU
        // ------------------------------------------

        if (has(
            "thank",
            "thanks",
            "ধন্যবাদ"
        )) {

            return "You're very welcome! Thank you for considering HEERA Photography to capture your special moments.";

        }


        // ------------------------------------------
        // HELP
        // ------------------------------------------

        if (has(
            "help",
            "options",
            "what can i ask",
            "मदद",
            "क्या पूछ",
            "सहायता"
        )) {

            return "I can help you explore:\n\n• Photography services\n• Wedding and pre-wedding shoots\n• Candid photography\n• Cinematic films\n• Packages and pricing enquiries\n• Booking and event locations\n• Contact information\n\nWhat would you like to know?";

        }


        // ------------------------------------------
        // DEFAULT RESPONSE
        // ------------------------------------------

        return "Thank you for your question! I'd be happy to help with your enquiry. I may not have the exact information you're looking for right now, and I don't want to give you incorrect details. Please explore the website or contact the HEERA Photography team through the Contact Us page for personalised assistance. We'll be happy to help you make your special moments memorable!";

    }


    // ==========================================
    // GET RESPONSE IN SELECTED LANGUAGE
    // ==========================================

    function getReply(message) {

        const englishReply = getReplyEnglish(message);

        if (selectedLanguage !== "hi") {
            return englishReply;
        }

        return hindiReplies[englishReply] ||

            "आपके सवाल के लिए धन्यवाद! आपकी मदद करके हमें खुशी होगी। कृपया अपनी ज़रूरत के बारे में थोड़ा और बताएँ या व्यक्तिगत सहायता के लिए HEERA Photography की टीम से संपर्क करें।";

    }


    // ==========================================
    // TYPING INDICATOR
    // ==========================================

    function showTypingIndicator() {

        const wrapper = document.createElement("div");

        wrapper.className = "message bot-message ai-typing";

        wrapper.innerHTML = `
            <span class="typing-robot">🤖</span>

            <span class="typing-content">

                <span class="typing-label">
                    ${languageCopy[selectedLanguage || "en"].thinking}
                </span>

                <span class="typing-dots">
                    <i></i>
                    <i></i>
                    <i></i>
                </span>

            </span>
        `;

        messages.appendChild(wrapper);

        messages.scrollTop = messages.scrollHeight;

        return wrapper;

    }


    // ==========================================
    // SEND MESSAGE
    // ==========================================

    function sendMessage(value) {

        const message = value.trim();

        if (!selectedLanguage || !message) return;

        addMessage(message, "user");

        input.value = "";

        input.focus();

        const typingIndicator = showTypingIndicator();

        window.setTimeout(() => {

            typingIndicator.remove();

            addMessage(getReply(message), "bot");

        }, 1100);

    }


    // ==========================================
    // FORM SUBMISSION
    // ==========================================

    form.addEventListener("submit", event => {

        event.preventDefault();

        sendMessage(input.value);

    });


    // ==========================================
    // SUGGESTION BUTTONS
    // ==========================================

    suggestions.forEach(button => {

        button.addEventListener("click", () => {

            sendMessage(
                button.dataset.message || button.textContent
            );

        });

    });

});


// ==========================================
// HEERA PRELOADER
// ==========================================

window.addEventListener("load", function () {

    const preloader = document.getElementById("preloader");

    if (!preloader) return;

    preloader.classList.add("preloader-hidden");

    setTimeout(() => {

        preloader.style.display = "none";

    }, 700);

});
