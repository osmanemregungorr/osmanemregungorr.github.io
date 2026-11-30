
"use strict";

/* =========================================
   OSMAN EMRE GUNGOR — PORTFOLIO
   INTERACTIONS & TRANSLATIONS
========================================= */

const root = document.documentElement;

const themeToggle = document.getElementById("theme-toggle");
const languageToggle = document.getElementById("language-toggle");
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

const projectDialog = document.getElementById("project-dialog");
const dialogClose = document.getElementById("dialog-close");

let activeProject = null;


/* LOCAL STORAGE */

function readPreference(key, fallback) {
    try {
        return localStorage.getItem(key) || fallback;
    } catch {
        return fallback;
    }
}

function savePreference(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch {
        // The website remains functional without local storage.
    }
}


/* THEME */

let currentTheme = readPreference("portfolio-theme", "dark");

if (!["dark", "light"].includes(currentTheme)) {
    currentTheme = "dark";
}

function applyTheme(theme) {

    currentTheme = theme;
    root.dataset.theme = theme;

    themeToggle.textContent = theme === "dark" ? "☀" : "☾";

    const themeColor = document.querySelector('meta[name="theme-color"]');

    if (themeColor) {
        themeColor.content = theme === "dark" ? "#000000" : "#ffffff";
    }

    updateAccessibilityLabels();
    savePreference("portfolio-theme", theme);
}


/* TURKISH TRANSLATIONS */

const translations = {

    "About": "Hakkımda",
    "Projects": "Projeler",
    "Skills": "Yetkinlikler",
    "Experience": "Deneyim",
    "Education": "Eğitim",
    "Contact": "İletişim",

    "Mechatronics & Embedded Systems": "Mekatronik ve Gömülü Sistemler",
    "Where hardware meets software.": "Donanımın yazılımla buluştuğu yer.",

    "hero.description":
        "Fikirleri işlevsel teknolojilere dönüştürmek için elektronik, gömülü yazılım ve akıllı sistemler üzerine çalışıyorum.",

    "Explore my work": "Projelerimi keşfet",
    "View résumé ↗": "Özgeçmişimi incele ↗",

    "01 / About me": "01 / Hakkımda",
    "Curiosity into engineering.": "Meraktan mühendisliğe.",

    "about.intro":
        "Ege Üniversitesi Mekatronik öğrencisiyim. Donanım ve yazılımın kesiştiği teknolojilere ilgi duyuyorum.",

    "about.story":
        "Teknolojiye olan ilgim çocukluk yıllarımda otomobillere ve mekanik sistemlere duyduğum merakla başladı. Zamanla elektronik, mikrodenetleyiciler ve gömülü yazılım alanlarına yöneldim.",

    "about.experience":
        "Akademik projelerim ve stajlarım sayesinde elektronik üretimi, PCB montajı, donanım prototipleme, sensör entegrasyonu ve gömülü yazılım geliştirme alanlarında uygulamalı deneyim kazandım.",

    "about.focus":
        "Bugün teknik fikirleri işlevsel sistemlere dönüştürmeye ve yazılım geliştirme becerilerimi güçlendirmeye odaklanıyorum. Başlıca ilgi alanlarım gömülü sistemler, robotik, IoT, otomotiv teknolojileri ve bilgisayarlı görü.",

    "Started exploring electronics": "Elektroniğe ilk adım",
    "Internships": "Staj deneyimi",
    "Selected projects": "Seçili proje",

    "02 / Selected projects": "02 / Seçili projeler",
    "From ideas to reality.": "Fikirlerden gerçeğe.",

    "projects.description":
        "Gömülü sistemler, elektronik ve donanım prototipleme alanlarındaki çalışmalarımdan bir seçki.",

    "Graduation Project": "Bitirme Projesi",
    "Internship Project": "Staj Projesi",

    "Smart Plant Isolation Cabinet": "Akıllı Bitki İzolasyon Kabini",

    "project1.description":
        "Bitirme projesi kapsamında geliştirilen IoT destekli bitki izolasyon ve ortam kontrol sistemi. Temel sorumluluğum gömülü yazılım geliştirme ve kontrol algoritmalarıydı.",

    "Environmental Monitoring System": "Ortam İzleme Sistemi",

    "project2.description":
        "Dokuz Eylül Üniversitesi stajım sırasında geliştirilen, çevresel sensör verilerini toplamak ve görüntülemek için tasarlanmış mikrodenetleyici tabanlı sistem.",

    "Distance Measurement System": "Mesafe Ölçüm Sistemi",

    "project3.description":
        "Mesafe ölçümü, sensör entegrasyonu ve anlık veri işleme üzerine geliştirilen gömülü sistem prototipi.",

    "Embedded Learning Systems": "Gömülü Sistem Eğitim Setleri",

    "project4.description":
        "Donanım, programlama ve deneysel çalışmalar aracılığıyla uygulamalı öğrenmeyi desteklemek için geliştirilen elektronik ve mikrodenetleyici prototipleri.",

    "View project ↗": "Projeyi incele ↗",
    "Explore my GitHub ↗": "GitHub profilimi keşfet ↗",

    "03 / Technical skills": "03 / Teknik yetkinlikler",
    "A multidisciplinary foundation.": "Çok disiplinli bir temel.",

    "skills.description":
        "Elektronik, yazılım ve mekanik sistemleri uygulamalı mühendislik deneyimiyle bir araya getiriyorum.",

    "Electronics & Hardware": "Elektronik ve Donanım",

    "skill1.description":
        "Elektronik montaj, komponent seviyesinde yeniden işleme ve donanım arıza tespiti alanlarında uygulamalı deneyim.",

    "Embedded Systems": "Gömülü Sistemler",

    "skill2.description":
        "Akademik ve kişisel projeler aracılığıyla mikrodenetleyici tabanlı prototipleme, sensör entegrasyonu ve gömülü yazılım geliştirme.",

    "Software & Programming": "Yazılım ve Programlama",

    "skill3.description":
        "Bağımsız yazılım geliştirme ve gömülü programlama becerilerimi güçlendirmeye odaklanan proje tabanlı programlama deneyimi.",

    "Python — Learning": "Python — Öğrenme aşamasında",

    "Industrial Automation": "Endüstriyel Otomasyon",

    "skill4.description":
        "Endüstriyel kontrol, otomasyon ve mekanik hareket sistemleri üzerine akademik temel.",

    "Development Tools": "Geliştirme Araçları",

    "skill5.description":
        "Mikrodenetleyici programlama, prototipleme ve proje geliştirme süreçlerinde kullanılan geliştirme ortamları ve araçları.",

    "Engineering & Design": "Mühendislik ve Tasarım",

    "skill6.description":
        "Elektronik devre tasarımı, mekanik modelleme, prototipleme ve teknik dokümantasyon alanlarında uygulamalı ve akademik deneyim.",

    "Continuous learning": "Sürekli öğrenme",
    "Always building what's next.": "Her zaman bir adım ileriye.",

    "learning.description":
        "Şu anda araştırdığım veya daha derinlemesine öğrenmeyi hedeflediğim teknolojiler ve mühendislik kavramları.",

    "04 / Experience": "04 / Deneyim",
    "Learning by doing.": "Uygulayarak öğrenmek.",

    "experience.description":
        "Elektronik üretiminden gömülü sistem geliştirmeye uzanan, sınıf dışındaki uygulamalı deneyimlerim.",

    "Summer 2026 · 30 Working Days": "2026 Yazı · 30 İş Günü",
    "Dokuz Eylül University": "Dokuz Eylül Üniversitesi",
    "Technical Intern": "Teknik Stajyer",

    "Department of Management Information Systems":
        "Yönetim Bilişim Sistemleri Bölümü",

    "experience1.description":
        "Prof. Dr. Vahap Tecim danışmanlığında mikrodenetleyici tabanlı projeler, donanım prototipleme ve uygulamalı teknoloji geliştirme odaklı teknik stajımı tamamladım.",

    "experience1.task1":
        "Arduino ve Raspberry Pi platformlarını kullanarak gömülü sistem prototipleri geliştirdim.",

    "experience1.task2":
        "Proje planlama, komponent seçimi ve devre tasarımı süreçlerinde görev aldım.",

    "experience1.task3":
        "Sensör entegrasyonu, gömülü yazılım geliştirme ve donanım-yazılım entegrasyonu üzerine çalıştım.",

    "experience1.task4":
        "İşlevsel donanım prototipleri oluşturdum, test ettim ve hata ayıklama çalışmaları yürüttüm.",

    "experience1.task5":
        "Proje geliştirme, uygulama ve test süreçlerini belgeleyen teknik raporlar hazırladım.",

    "experience1.task6":
        "Tamamlanan prototipleri uygulamalı ve eğitim amaçlı kullanım için teslim ettim.",

    "February — June 2026": "Şubat — Haziran 2026",
    "Electronics Manufacturing Intern": "Elektronik Üretim Stajyeri",

    "Electronics Production & PCB Assembly":
        "Elektronik Üretimi ve PCB Montajı",

    "experience2.description":
        "Elektronik üretimi, baskılı devre kartı montajı ve komponent seviyesinde lehimleme üzerine bir dönem süren iş yeri stajımı tamamladım.",

    "experience2.task1":
        "Akaryakıt pompası sistemlerinde kullanılan elektronik devre kartlarının montajını gerçekleştirdim.",

    "experience2.task2":
        "Üretim kartlarında SMD ve delikten montajlı komponentlerin lehimleme işlemlerini gerçekleştirdim.",

    "experience2.task3":
        "Referans kartlara ve üretim gereksinimlerine göre elektronik komponentleri seçtim ve hazırladım.",

    "experience2.task4":
        "Sıcak hava ekipmanı kullanarak komponent sökme, değiştirme ve lehimleme düzeltme işlemleri gerçekleştirdim.",

    "experience2.task5":
        "Kablo hazırlama, konnektör lehimleme ve mekanik montaj çalışmalarına katıldım.",

    "experience2.task6":
        "Verilen üretim görevlerini bağımsız olarak tamamladım; montajlar deneyimli çalışanlar tarafından kontrol edildi.",

    "05 / Education & Achievements": "05 / Eğitim ve Başarılar",
    "Built on curiosity.": "Merak üzerine kurulu.",

    "education.description":
        "Akademik temeller, erken dönem deneyimler ve sürekli gelişim.",

    "2023 — Present": "2023 — Devam Ediyor",
    "Ege University": "Ege Üniversitesi",
    "Associate Degree in Mechatronics": "Mekatronik Ön Lisans Programı",
    "Ege Vocational School": "Ege Meslek Yüksekokulu",

    "education1.description":
        "Elektronik, mekanik, programlama ve endüstriyel otomasyonu bir araya getiren; laboratuvar çalışmaları, teknik projeler ve iş yeri stajlarıyla desteklenen çok disiplinli bir eğitim programı.",

    "Relevant coursework": "İlgili dersler",

    "FATİH Coding Camp": "FATİH Kodlama Kampı",
    "Participant · İzmir Team": "Katılımcı · İzmir Ekibi",

    "achievement1.description":
        "İzmir'i temsil eden dört kişilik bir ekiple kodlama ve teknoloji kampına katıldım. Proje çalışmalarımızı ziyaretçilere sundum, diğer ekiplerin projelerini inceledim ve ortak teknoloji geliştirme konusunda erken yaşta deneyim kazandım.",

    "Event Organization": "Etkinlik Organizasyonu",
    "Organizing Team Member": "Organizasyon Ekibi Üyesi",

    "achievement2.description":
        "Beş kişilik organizasyon ekibinde etkinlik hazırlığı, görsel tasarım, dekorasyon ve koordinasyon çalışmalarına katkı sağladım. Okulda basılarak sergilenen tanıtım materyallerini tasarladım.",

    "06 / Résumé": "06 / Özgeçmiş",
    "My journey, on paper.": "Kâğıda dökülen yolculuğum.",

    "resume.description":
        "Teknik geçmişime, deneyimlerime ve eğitimime daha yakından bir bakış.",

    "English CV": "İngilizce CV",
    "Turkish CV": "Türkçe CV",

    "resume.english.description":
        "Uluslararası kariyer fırsatları ve iş başvuruları için hazırlanan özgeçmiş.",

    "resume.turkish.description":
        "Türkiye'deki profesyonel fırsatlar ve iş başvuruları için hazırlanan özgeçmiş.",

    "Coming soon": "Yakında",

    "07 / Contact": "07 / İletişim",
    "Let's build something meaningful.": "Birlikte anlamlı şeyler geliştirelim.",

    "contact.description":
        "Profesyonel fırsatlara, teknik iş birliklerine ve yeni bağlantılara açığım.",

    "Get in touch ↗": "İletişime geç ↗",
    "Explore my projects and code.": "Projelerimi ve kodlarımı keşfet.",
    "Professional network.": "Profesyonel bağlantılar.",
    "Email": "E-posta",
    "Get in touch directly.": "Doğrudan iletişime geç.",
    "All rights reserved.": "Tüm hakları saklıdır.",

    "dialog.note":
        "Ek teknik dokümanlar ve proje fotoğrafları daha sonra eklenecektir.",

    /* TECHNICAL TERMS */

    "Electronics": "Elektronik",
    "Microcontrollers": "Mikrodenetleyiciler",
    "Sensors": "Sensörler",
    "Prototyping": "Prototipleme",
    "SMD Soldering": "SMD Lehimleme",
    "THT Soldering": "THT Lehimleme",
    "PCB Assembly": "PCB Montajı",
    "Hot-Air Rework": "Sıcak Hava ile Yeniden İşleme",
    "Multimeter": "Multimetre",
    "Bench Power Supply": "Laboratuvar Güç Kaynağı",
    "Basic Oscilloscope Use": "Temel Osiloskop Kullanımı",
    "Hardware Troubleshooting": "Donanım Arıza Tespiti",
    "Sensor Integration": "Sensör Entegrasyonu",
    "IoT Prototyping": "IoT Prototipleme",
    "PLC Fundamentals": "PLC Temelleri",
    "HMI Fundamentals": "HMI Temelleri",
    "Pneumatics": "Pnömatik",
    "Hydraulics": "Hidrolik",
    "Motor Drives": "Motor Sürücüleri",
    "PCB Design Fundamentals": "PCB Tasarım Temelleri",
    "SolidWorks Fundamentals": "SolidWorks Temelleri",
    "Circuit Design": "Devre Tasarımı",
    "Hardware Prototyping": "Donanım Prototipleme",
    "Technical Documentation": "Teknik Dokümantasyon",
    "Testing & Debugging": "Test ve Hata Ayıklama",
    "Computer Vision": "Bilgisayarlı Görü",
    "Software Architecture": "Yazılım Mimarisi",
    "Electronics Manufacturing": "Elektronik Üretimi",
    "Component Handling": "Komponent Hazırlama",
    "Embedded Programming": "Gömülü Programlama",
    "PLC Programming": "PLC Programlama",
    "Pneumatics & Hydraulics": "Pnömatik ve Hidrolik",
    "Machine Elements": "Makine Elemanları",
    "Materials Technology": "Malzeme Teknolojisi",
    "Computer-Aided Design": "Bilgisayar Destekli Tasarım",
    "Coding": "Kodlama",
    "Teamwork": "Takım Çalışması",
    "Project Presentation": "Proje Sunumu",
    "Technology": "Teknoloji",
    "Visual Design": "Görsel Tasarım",
    "Communication": "İletişim"
};


/* LANGUAGE MANAGEMENT */

const translatableElements = document.querySelectorAll("[data-i18n]");
const originalTexts = new Map();

translatableElements.forEach(element => {
    originalTexts.set(element, element.textContent.trim());
});

let currentLanguage = readPreference("portfolio-language", "en");

if (!["en", "tr"].includes(currentLanguage)) {
    currentLanguage = "en";
}

function applyLanguage(language) {

    currentLanguage = language;
    root.lang = language;

    translatableElements.forEach(element => {

        const key = element.dataset.i18n;

        if (language === "tr") {
            element.textContent = translations[key] || originalTexts.get(element);
        } else {
            element.textContent = originalTexts.get(element);
        }
    });

    languageToggle.textContent = language === "en" ? "TR" : "EN";

    document.title = language === "tr"
        ? "Osman Emre Güngör — Portfolyo"
        : "Osman Emre Güngör — Portfolio";

    updateAccessibilityLabels();

    if (activeProject) {
        renderProject(activeProject);
    }

    savePreference("portfolio-language", language);
}


/* ACCESSIBILITY */

function updateAccessibilityLabels() {

    const turkish = currentLanguage === "tr";

    themeToggle.setAttribute(
        "aria-label",
        currentTheme === "dark"
            ? (turkish ? "Açık temaya geç" : "Switch to light theme")
            : (turkish ? "Koyu temaya geç" : "Switch to dark theme")
    );

    languageToggle.setAttribute(
        "aria-label",
        turkish ? "İngilizceye geç" : "Switch to Turkish"
    );

    menuToggle.setAttribute(
        "aria-label",
        turkish ? "Menüyü aç veya kapat" : "Toggle navigation menu"
    );

    dialogClose.setAttribute(
        "aria-label",
        turkish ? "Kapat" : "Close"
    );

    document.querySelector(".scroll-indicator").setAttribute(
        "aria-label",
        turkish ? "Aşağı kaydır" : "Scroll down"
    );

    document.querySelector(".back-to-top").setAttribute(
        "aria-label",
        turkish ? "Yukarı dön" : "Back to top"
    );
}


/* BUTTON EVENTS */

themeToggle.addEventListener("click", () => {
    applyTheme(currentTheme === "dark" ? "light" : "dark");
});

languageToggle.addEventListener("click", () => {
    applyLanguage(currentLanguage === "en" ? "tr" : "en");
});


/* MOBILE MENU */

function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
}

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.classList.toggle("open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
});

navLinks.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 760) {
        closeMenu();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
        closeMenu();
    }
});


/* PROJECT DETAIL WINDOWS */

function renderProject(projectId) {

    const button = Array.from(
        document.querySelectorAll("[data-project]")
    ).find(item => item.dataset.project === projectId);

    if (!button) return;

    const card = button.closest(".project-card");

    document.getElementById("dialog-title").textContent =
        card.querySelector("h3").textContent.trim();

    document.getElementById("dialog-category").textContent =
        card.querySelector(".project-category").textContent.trim();

    document.getElementById("dialog-description").textContent =
        card.querySelector(".project-content p").textContent.trim();

    const tagsContainer = document.getElementById("dialog-tags");

    tagsContainer.replaceChildren();

    card.querySelectorAll(".project-technologies span").forEach(tag => {

        const newTag = document.createElement("span");

        newTag.textContent = tag.textContent.trim();

        tagsContainer.appendChild(newTag);
    });
}

document.querySelectorAll("[data-project]").forEach(button => {

    button.addEventListener("click", () => {

        activeProject = button.dataset.project;

        renderProject(activeProject);

        if (!projectDialog.open) {
            projectDialog.showModal();
        }
    });
});

dialogClose.addEventListener("click", () => {
    projectDialog.close();
});

projectDialog.addEventListener("click", event => {

    if (event.target === projectDialog) {
        projectDialog.close();
    }
});

projectDialog.addEventListener("close", () => {
    activeProject = null;
});


/* SCROLL ANIMATIONS */

const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

if ("IntersectionObserver" in window && !reducedMotion) {

    const revealObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("visible");
                revealObserver.unobserve(entry.target);
            }
        });

    }, {
        threshold: 0.08
    });

    document.querySelectorAll(
        ".section-heading, .project-card, .skill-card, " +
        ".experience-card, .education-card, .achievement-card, " +
        ".resume-card, .learning-focus, .contact-card"
    ).forEach(element => {

        element.classList.add("reveal-ready");

        revealObserver.observe(element);
    });
}


/* ACTIVE NAVIGATION LINK */

if ("IntersectionObserver" in window) {

    const navigationObserver = new IntersectionObserver(entries => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            const sectionId = entry.target.id;

            navLinks.querySelectorAll("a").forEach(link => {

                const active = link.getAttribute("href") === `#${sectionId}`;

                link.classList.toggle("active", active);

                if (active) {
                    link.setAttribute("aria-current", "location");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });

    }, {
        rootMargin: "-15% 0px -65% 0px",
        threshold: 0
    });

    document.querySelectorAll("main section[id]").forEach(section => {
        navigationObserver.observe(section);
    });
}


/* AUTOMATIC COPYRIGHT YEAR */

document.getElementById("current-year").textContent =
    new Date().getFullYear();


/* INITIALIZATION */

applyTheme(currentTheme);
applyLanguage(currentLanguage);
