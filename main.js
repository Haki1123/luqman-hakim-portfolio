/* =====================================
   LUQMAN HAKIM PERSONAL PORTFOLIO
   MAIN JAVASCRIPT
===================================== */


/* =====================================
   1. PROFILE DATA
===================================== */

const PROFILE = {

    name: "Luqman Hakim",

    role: "Student | Physics Enthusiast | Young Researcher",

    school: "MAN Insan Cendekia OKI",

    className: "Kelas XII",

    organization: "Koordinator Komisi Aspirasi MPK",

    organizationPeriod: "2 Tahun",

    university: "Nanyang Technological University",

    major: "Electrical & Electronic Engineering",

    scholarship: "Beasiswa Garuda",

    hobbies: "Tambahkan hobi kamu di sini",

    description:
        "Pelajar yang memiliki ketertarikan pada fisika, eksplorasi sains, riset, dan pengembangan teknologi. Saya percaya bahwa rasa ingin tahu, disiplin, dan kemauan untuk terus belajar merupakan fondasi untuk menciptakan masa depan yang lebih baik."

};


/* =====================================
   2. PHOTO DATABASE
===================================== */

const PHOTO = {

    hero: "ganteng 1.jpg",

    profile: "luqman ganteng.jpg",

    ntuBackground: "ntu.jfif",

    school: "ic.jfif",

    osn: "osn2026.jfif",

    omi: "omi2026.jfif",

    engineering: "eentu.jfif",

    ntuLogo: "ntulogo.jfif",

    aspiration: "komisi aspirasi.png"

};


/* =====================================
   3. ACHIEVEMENT DATABASE
===================================== */

const AWARDS = [

    {
        year: "2026",
        medal: "🥇",

        title:
            "Olimpiade Madrasah Indonesia (OMI)",

        description:
            "Medali Emas - Tingkat Nasional - Fisika Terintegrasi",

        category: "Fisika Terintegrasi",
        level: "Nasional"
    },

    {
        year: "2026",
        medal: "🥈",

        title:
            "Olimpiade Sains Nasional (OSN)",

        description:
            "Medali Perak - Tingkat Nasional - Fisika",

        category: "Fisika",
        level: "Nasional"
    },

    {
        year: "2026",
        medal: "🥈",

        title:
            "Kompetisi Sains Siswa Muslim Indonesia (KoSSMI)",

        description:
            "Medali Perak - Tingkat Nasional - Fisika",

        category: "Fisika",
        level: "Nasional"
    },

    {
        year: "2026",
        medal: "🥇",

        title:
            "World Young Inventors Exhibition (WYIE)",

        description:
            "Medali Emas - Internasional - Environment / Riset Beregu - Malaysia",

        category: "Environment / Riset Beregu",
        level: "Internasional"
    },

    {
        year: "2025",
        medal: "🥉",

        title:
            "Olimpiade Sains Nasional (OSN)",

        description:
            "Medali Perunggu - Tingkat Nasional - Fisika",

        category: "Fisika",
        level: "Nasional"
    }

];


/* =====================================
   4. ELEMENT SELECTOR
===================================== */

const app = document.getElementById("app");

const navMenu = document.getElementById("navMenu");

const menuToggle = document.getElementById("menuToggle");

let currentPage = "home";

let feedbackMessage = "";


/* =====================================
   5. IMAGE COMPONENT
===================================== */

function imageBox(filename, className = "", alt = "") {

    return `

        <div class="image-frame ${className}">

            <img
                src="photo/${encodeURIComponent(filename)}"
                alt="${alt}"
                loading="lazy"
            >

            <div class="missing-label">
                <span>
                    Foto belum ditemukan
                    <br>
                    ${filename}
                    <br>
                    Folder photo/
                </span>
            </div>

        </div>

    `;

}


/* =====================================
   6. HOME PAGE
===================================== */

function homePage() {

    return `

        <section class="hero page-enter">

            <div class="hero-content">

                <span class="eyebrow">
                    A STUDENT PORTFOLIO · 2026
                </span>

                <h1 class="hero-title">

                    Curiosity into

                    <span class="gradient-text">
                        meaningful impact.
                    </span>

                </h1>

                <p class="hero-description">

                    Halo, saya <strong>${PROFILE.name}</strong>.

                    Siswa kelas XII
                    ${PROFILE.school}
                    yang memiliki ketertarikan pada fisika,
                    sains, riset, dan teknologi.

                    Di sini, kamu dapat mengenal perjalanan,
                    pencapaian, pengalaman organisasi,
                    serta mimpi besar saya.

                </p>


                <div class="hero-buttons">

                    <button
                        class="btn btn-primary"
                        data-page="biodata"
                    >

                        Jelajahi Portfolio ↗

                    </button>


                    <button
                        class="btn btn-secondary"
                        data-page="prestasi"
                    >

                        Lihat Prestasi

                    </button>

                </div>


                <div class="hero-footnote">

                    ✦ Physics
                    · Research
                    · Leadership

                </div>

            </div>



            <!-- PROFILE CARD -->

            <div class="hero-card">

                <div class="card-top">

                    <span>PROFILE SNAPSHOT</span>

                    <span class="status">
                        Class XII Student
                    </span>

                </div>


                <div class="hero-person">

                    ${imageBox(
                        PHOTO.profile,
                        "",
                        "Foto Luqman Hakim"
                    )}

                    <div>

                        <h2>
                            ${PROFILE.name}
                        </h2>

                        <p>
                            Physics Enthusiast
                            <br>
                            Young Researcher
                        </p>

                        <div class="school-small">

                            <img
                                src="photo/${encodeURIComponent(PHOTO.school)}"
                                alt="Logo MAN IC OKI"
                            >

                            <span>
                                MAN Insan Cendekia OKI
                            </span>

                        </div>

                    </div>

                </div>


                <div class="hero-metrics">

                    <div class="metric">

                        <strong>05</strong>

                        <span>
                            Prestasi Utama
                        </span>

                    </div>


                    <div class="metric">

                        <strong>02</strong>

                        <span>
                            Tahun Organisasi
                        </span>

                    </div>


                    <div class="metric">

                        <strong>01</strong>

                        <span>
                            Dream University
                        </span>

                    </div>

                </div>

            </div>

        </section>

    `;

}


/* =====================================
   7. BIODATA PAGE
===================================== */

function biodataPage() {

    return `

        <section class="page-enter">

            <div class="page-heading">

                <div>

                    <span class="section-kicker">
                        01 — GET TO KNOW ME
                    </span>

                    <h1>
                        Di balik nama
                        <span>dan cerita.</span>
                    </h1>

                </div>


                <p>

                    Kenali identitas, lingkungan belajar,
                    dan perjalanan saya sejauh ini.

                </p>

            </div>



            <div class="bio-layout">


                <!-- PHOTO SECTION -->

                <article class="panel bio-photos">

                    <div class="photo-grid">

                        ${imageBox(
                            PHOTO.hero,
                            "photo-main",
                            "Foto utama Luqman"
                        )}

                        ${imageBox(
                            PHOTO.profile,
                            "photo-secondary",
                            "Foto profil Luqman"
                        )}

                        ${imageBox(
                            PHOTO.school,
                            "school-photo",
                            "Logo MAN IC OKI"
                        )}

                    </div>


                    <div class="bio-caption">

                        <h2>
                            ${PROFILE.name}
                        </h2>

                        <p>
                            ${PROFILE.school}
                            · Sumatera Selatan
                        </p>

                    </div>

                </article>



                <!-- BIO INFORMATION -->

                <div class="bio-info">


                    <article class="panel panel-padding">

                        <span class="section-kicker">
                            PERSONAL INTRODUCTION
                        </span>

                        <h2>
                            Hello, I'm ${PROFILE.name}.
                        </h2>

                        <p>
                            ${PROFILE.description}
                        </p>

                    </article>



                    <article class="panel panel-padding">

                        <div class="detail-grid">


                            <div class="detail-item">

                                <span>
                                    Nama Lengkap
                                </span>

                                <strong>
                                    ${PROFILE.name}
                                </strong>

                            </div>


                            <div class="detail-item">

                                <span>
                                    Status
                                </span>

                                <strong>
                                    ${PROFILE.className}
                                </strong>

                            </div>


                            <div class="detail-item">

                                <span>
                                    Sekolah
                                </span>

                                <strong>
                                    ${PROFILE.school}
                                </strong>

                            </div>


                            <div class="detail-item">

                                <span>
                                    Kelas
                                </span>

                                <strong>
                                    XII
                                </strong>

                            </div>


                            <div class="detail-item">

                                <span>
                                    Organisasi
                                </span>

                                <strong>
                                    ${PROFILE.organization}
                                </strong>

                            </div>


                            <div class="detail-item">

                                <span>
                                    Pengalaman
                                </span>

                                <strong>
                                    ${PROFILE.organizationPeriod}
                                </strong>

                            </div>


                            <div class="detail-item">

                                <span>
                                    Hobi
                                </span>

                                <strong>
                                    ${PROFILE.hobbies}
                                </strong>

                            </div>


                            <div class="detail-item">

                                <span>
                                    Dream Major
                                </span>

                                <strong>
                                    ${PROFILE.major}
                                </strong>

                            </div>


                        </div>

                    </article>


                </div>

            </div>

        </section>

    `;

}


/* =====================================
   8. PRESTASI PAGE
===================================== */

function prestasiPage() {


    const awardCards = AWARDS.map((award) => {

        return `

            <article class="panel award-card">

                <div class="medal">

                    ${award.medal}

                </div>


                <div>

                    <span class="award-year">

                        ${award.year}
                        ·
                        ${award.level.toUpperCase()}

                    </span>


                    <h3>
                        ${award.title}
                    </h3>


                    <p>
                        ${award.description}
                    </p>

                </div>

            </article>

        `;

    }).join("");



    return `

        <section class="page-enter">

            <div class="page-heading">

                <div>

                    <span class="section-kicker">
                        02 — MILESTONES & ACHIEVEMENTS
                    </span>

                    <h1>

                        Kerja keras punya

                        <span>cerita.</span>

                    </h1>

                </div>


                <p>

                    Setiap medali merupakan bagian dari perjalanan
                    untuk terus belajar, berkembang,
                    dan memberikan hasil terbaik.

                </p>

            </div>



            <!-- AWARDS -->

            <div class="award-grid">

                ${awardCards}

            </div>



            <!-- DOCUMENTATION -->

            <h2 class="section-subtitle">

                Dokumentasi Prestasi

            </h2>


            <div class="proof-grid">


                <article class="panel proof-card">

                    ${imageBox(
                        PHOTO.osn,
                        "proof-image",
                        "Dokumentasi OSN 2026"
                    )}

                    <h3>
                        Olimpiade Sains Nasional 2026
                    </h3>

                    <p>

                        Medali Perak tingkat Nasional
                        bidang Fisika.

                    </p>

                </article>



                <article class="panel proof-card">

                    ${imageBox(
                        PHOTO.omi,
                        "proof-image",
                        "Dokumentasi OMI 2026"
                    )}

                    <h3>
                        Olimpiade Madrasah Indonesia 2026
                    </h3>

                    <p>

                        Medali Emas tingkat Nasional
                        bidang Fisika Terintegrasi.

                    </p>

                </article>


            </div>

        </section>

    `;

}


/* =====================================
   9. IMPIAN PAGE
===================================== */

function impianPage() {

    return `

        <section class="page-enter">


            <div class="page-heading">

                <div>

                    <span class="section-kicker">
                        03 — MY FUTURE DESTINATION
                    </span>

                    <h1>

                        A bigger dream,

                        <span>a wider horizon.</span>

                    </h1>

                </div>


                <p>

                    Salah satu tujuan akademik saya
                    adalah melanjutkan pendidikan di bidang
                    Electrical Engineering di Singapura.

                </p>

            </div>



            <div class="dream-layout">


                <!-- NTU IMAGE -->

                <article class="panel dream-photo">

                    ${imageBox(
                        PHOTO.engineering,
                        "",
                        "Ilustrasi Electrical Engineering NTU"
                    )}


                    <div class="dream-overlay">

                        <span>
                            MY DREAM UNIVERSITY
                        </span>

                        <h2>

                            Nanyang Technological
                            University.

                        </h2>

                    </div>

                </article>



                <!-- NTU DESCRIPTION -->

                <article class="panel ntu-info">


                    <div class="ntu-brand">

                        <img
                            class="ntu-logo"
                            src="photo/${encodeURIComponent(PHOTO.ntuLogo)}"
                            alt="Logo NTU"
                        >


                        <div>

                            <h2>
                                Nanyang Technological University
                            </h2>

                            <p>
                                Singapore
                            </p>

                        </div>

                    </div>



                    <p>

                        Nanyang Technological University (NTU)
                        merupakan universitas yang berlokasi
                        di Singapura.

                        NTU memiliki lingkungan akademik
                        dengan fokus pada pendidikan,
                        penelitian, pengembangan teknologi,
                        dan inovasi.

                    </p>


                    <p>

                        Salah satu bidang yang menjadi tujuan
                        saya adalah Electrical & Electronic
                        Engineering (EEE).

                        Bidang ini mempelajari berbagai aspek
                        teknologi listrik dan elektronik,
                        mulai dari rangkaian, sistem tenaga,
                        semikonduktor, komunikasi,
                        hingga teknologi digital.

                    </p>


                    <div class="fact-chips">

                        <span>
                            Electrical Engineering
                        </span>

                        <span>
                            Research
                        </span>

                        <span>
                            Innovation
                        </span>

                        <span>
                            Technology
                        </span>

                    </div>



                    <a
                        class="source-link"
                        href="https://www.ntu.edu.sg/about-us"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        Profil Resmi NTU ↗

                    </a>


                    <a
                        class="source-link"
                        href="https://www.ntu.edu.sg/eee/admissions/programmes/undergraduate-programmes"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        Program EEE ↗

                    </a>


                </article>


            </div>



            <!-- DREAM DETAILS -->

            <div class="dream-bottom">


                <article class="panel goal-card">

                    <div class="goal-icon">
                        ⚡
                    </div>


                    <h3>
                        Electrical & Electronic Engineering
                    </h3>


                    <p>

                        Saya ingin mendalami hubungan antara
                        fisika, matematika, dan teknologi.

                        Electrical Engineering membuka peluang
                        untuk mempelajari rangkaian elektronik,
                        sistem tenaga, komunikasi,
                        semikonduktor, dan sistem kendali.

                        Saya berharap dapat mengembangkan
                        kemampuan untuk menciptakan teknologi
                        yang bermanfaat bagi masyarakat.

                    </p>

                </article>



                <article class="panel goal-card">

                    <div class="goal-icon">
                        🎓
                    </div>


                    <h3>
                        Beasiswa Garuda
                    </h3>


                    <p>

                        Beasiswa Garuda merupakan salah satu
                        program beasiswa yang ingin saya
                        pelajari dan persiapkan sebagai bagian
                        dari perjalanan menuju pendidikan
                        tinggi.

                        Saya ingin mempersiapkan prestasi
                        akademik, kemampuan bahasa,
                        dan seluruh persyaratan yang dibutuhkan.

                    </p>


                    <a
                        class="source-link"
                        href="https://beasiswagaruda.kemdiktisaintek.go.id/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        Situs Beasiswa Garuda ↗

                    </a>

                </article>


            </div>



            <div class="note">

                <strong>My personal goals:</strong>

                NTU dan Beasiswa Garuda merupakan target
                pendidikan yang sedang saya perjuangkan.
                Saya percaya setiap impian membutuhkan
                persiapan, konsistensi, dan proses panjang.

            </div>


        </section>

    `;

}


/* =====================================
   10. ORGANISASI PAGE
===================================== */

function organisasiPage() {

    return `

        <section class="page-enter">


            <div class="page-heading">

                <div>

                    <span class="section-kicker">
                        04 — LEADERSHIP & COMMUNITY
                    </span>

                    <h1>

                        Belajar memimpin,

                        <span>belajar mendengar.</span>

                    </h1>

                </div>


                <p>

                    Organisasi menjadi ruang belajar
                    untuk membangun tanggung jawab,
                    komunikasi, dan kepemimpinan.

                </p>

            </div>



            <div class="org-grid">


                <!-- MPK -->

                <article class="panel org-card">


                    <div class="org-heading">


                        <img
                            class="org-logo"
                            src="photo/${encodeURIComponent(PHOTO.aspiration)}"
                            alt="Logo Komisi Aspirasi"
                        >


                        <div>

                            <span>
                                STUDENT ORGANIZATION
                            </span>

                            <h2>
                                MPK MAN IC OKI
                            </h2>

                        </div>

                    </div>



                    <p>

                        Majelis Permusyawaratan Kelas (MPK)
                        merupakan wadah perwakilan siswa
                        yang menjadi ruang komunikasi,
                        penyampaian aspirasi, dan partisipasi
                        dalam kehidupan organisasi sekolah.

                    </p>


                    <ul class="org-list">

                        <li>
                            Menjadi jembatan komunikasi
                            dan aspirasi antarsiswa.
                        </li>

                        <li>
                            Mendorong budaya dialog,
                            tanggung jawab, dan partisipasi.
                        </li>

                        <li>
                            Melatih kepemimpinan,
                            koordinasi, dan penyelesaian masalah.
                        </li>

                        <li>
                            Membangun lingkungan sekolah
                            yang lebih terbuka terhadap aspirasi.
                        </li>

                    </ul>


                    <span class="org-tag">

                        Koordinator Komisi Aspirasi
                        · 2 Tahun

                    </span>


                </article>



                <!-- SCHOOL -->

                <article class="panel org-card">


                    <div class="org-heading">


                        <img
                            class="org-logo"
                            src="photo/${encodeURIComponent(PHOTO.school)}"
                            alt="Logo MAN IC OKI"
                        >


                        <div>

                            <span>
                                MY SCHOOL
                            </span>

                            <h2>
                                MAN Insan Cendekia OKI
                            </h2>

                        </div>

                    </div>



                    <p>

                        MAN Insan Cendekia merupakan
                        madrasah yang mengintegrasikan
                        pendidikan agama dengan
                        pengembangan ilmu pengetahuan
                        dan teknologi.

                        Lingkungan pendidikan ini
                        mendorong siswa untuk memiliki
                        karakter, kemampuan akademik,
                        kreativitas, dan jiwa kepemimpinan.

                    </p>


                    <ul class="org-list">

                        <li>
                            Tempat saya belajar
                            dan mengembangkan potensi akademik.
                        </li>

                        <li>
                            Ruang bertumbuh melalui kegiatan
                            riset, kompetisi, dan organisasi.
                        </li>

                        <li>
                            Berlokasi di Ogan Komering Ilir,
                            Sumatera Selatan.
                        </li>

                    </ul>


                    <a
                        class="source-link"
                        href="https://manicoki.sch.id/"
                        target="_blank"
                        rel="noopener noreferrer"
                    >

                        Website MAN IC OKI ↗

                    </a>


                </article>


            </div>



            <div class="note">

                <strong>My organizational journey:</strong>

                Menjadi Koordinator Komisi Aspirasi
                MPK MAN IC OKI selama dua tahun.
                Pengalaman ini menjadi kesempatan
                untuk belajar mendengarkan,
                menyampaikan aspirasi, dan
                menjalankan tanggung jawab.

            </div>


        </section>

    `;

}


/* =====================================
   11. FEEDBACK PAGE
===================================== */

function feedbackPage() {

    return `

        <section class="page-enter">


            <div class="page-heading">

                <div>

                    <span class="section-kicker">
                        05 — YOUR THOUGHTS MATTER
                    </span>

                    <h1>

                        Let's make it

                        <span>better together.</span>

                    </h1>

                </div>


                <p>

                    Kritik, saran, dan apresiasi
                    sangat berarti untuk pengembangan
                    website portfolio ini.

                </p>

            </div>



            <div class="feedback-layout">


                <article class="panel feedback-about">

                    <div class="feedback-icon">
                        ✎
                    </div>


                    <h2>
                        Kritik dan Saran
                    </h2>


                    <p>

                        Terima kasih telah mengunjungi
                        portfolio saya.

                        Saya sangat terbuka terhadap
                        kritik dan saran yang membangun.

                        Silakan berikan masukan mengenai
                        desain, konten, pengalaman pengguna,
                        maupun hal lainnya.

                    </p>

                </article>



                <form
                    class="panel feedback-form"
                    id="feedbackForm"
                >


                    <div class="form-group">

                        <label for="visitorName">
                            Nama Kamu
                        </label>

                        <input
                            type="text"
                            id="visitorName"
                            placeholder="Masukkan nama..."
                            maxlength="60"
                        >

                    </div>



                    <div class="form-group">

                        <label for="feedbackType">
                            Jenis Tanggapan
                        </label>

                        <select id="feedbackType">

                            <option>
                                Saran Desain
                            </option>

                            <option>
                                Kritik dan Evaluasi
                            </option>

                            <option>
                                Apresiasi
                            </option>

                            <option>
                                Lainnya
                            </option>

                        </select>

                    </div>



                    <div class="form-group">

                        <label for="feedbackMessage">
                            Pesan Kamu
                        </label>

                        <textarea
                            id="feedbackMessage"
                            required
                            minlength="5"
                            maxlength="1500"
                            placeholder="Tuliskan kritik atau saran..."
                        ></textarea>

                    </div>



                    <button
                        type="submit"
                        class="btn btn-primary"
                    >

                        Kirim Pesan ↗

                    </button>



                    <div
                        class="feedback-result"
                        id="feedbackResult"
                    >

                        <strong>
                            Pesan berhasil disiapkan!
                        </strong>


                        <p id="feedbackPreview"></p>


                        <button
                            type="button"
                            class="copy-button"
                            id="copyFeedback"
                        >

                            Salin Pesan

                        </button>

                    </div>


                </form>


            </div>


        </section>

    `;

}


/* =====================================
   12. PAGE DATABASE
===================================== */

const PAGES = {

    home: homePage,

    biodata: biodataPage,

    prestasi: prestasiPage,

    impian: impianPage,

    organisasi: organisasiPage,

    feedback: feedbackPage

};


/* =====================================
   13. IMAGE FALLBACK
===================================== */

function setupImageFallbacks() {

    const images = app.querySelectorAll(".image-frame img");

    images.forEach((img) => {

        const wrapper = img.closest(".image-frame");

        img.addEventListener("error", () => {

            wrapper.classList.add("is-missing");

        }, { once: true });

    });


    const otherImages = app.querySelectorAll(
        ".hero-person img, .school-small img, .ntu-logo, .org-logo"
    );

    otherImages.forEach((img) => {

        img.addEventListener("error", () => {

            img.style.opacity = "0";

        }, { once: true });

    });

}


/* =====================================
   14. NAVIGATION ACTIVE STATE
===================================== */

function updateNavigation(page) {

    document.querySelectorAll("[data-page]").forEach((button) => {

        button.classList.toggle(
            "active",
            button.dataset.page === page
        );

    });

}


/* =====================================
   15. CLOSE MOBILE MENU
===================================== */

function closeMenu() {

    navMenu.classList.remove("show");

    menuToggle.setAttribute("aria-expanded", "false");

}


/* =====================================
   16. PAGE RENDERER
===================================== */

function renderPage(page, options = {}) {

    const selectedPage = PAGES[page] ? page : "home";

    currentPage = selectedPage;


    // Render konten sesuai halaman yang dipilih

    app.innerHTML = PAGES[selectedPage]();


    // Update title

    const pageNames = {

        home: "Home",

        biodata: "Biodata",

        prestasi: "Prestasi",

        impian: "Impian",

        organisasi: "Organisasi",

        feedback: "Kritik & Saran"

    };


    document.title =
        `${PROFILE.name} | ${pageNames[selectedPage]}`;


    // Update navbar

    updateNavigation(selectedPage);


    // Image fallback

    setupImageFallbacks();


    // Tutup menu mobile

    closeMenu();


    // Aktifkan form feedback

    if (selectedPage === "feedback") {

        setupFeedbackForm();

    }


    // Update URL hash

    if (!options.skipHash) {

        history.pushState(
            { page: selectedPage },
            "",
            `#${selectedPage}`
        );

    }


    // Scroll ke atas

    if (!options.keepScroll) {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }

}


/* =====================================
   17. FEEDBACK FORM
===================================== */

function setupFeedbackForm() {

    const form = document.getElementById("feedbackForm");

    const result = document.getElementById("feedbackResult");

    const preview = document.getElementById("feedbackPreview");

    const copyButton = document.getElementById("copyFeedback");


    form.addEventListener("submit", (event) => {

        event.preventDefault();


        const name =

            document.getElementById("visitorName")
                .value.trim() || "Anonim";


        const type =

            document.getElementById("feedbackType")
                .value;


        const message =

            document.getElementById("feedbackMessage")
                .value.trim();


        feedbackMessage =

            `Kritik & Saran Portfolio Luqman Hakim

Nama: ${name}

Jenis: ${type}

Pesan:
${message}`;


        preview.textContent = feedbackMessage;


        result.classList.add("visible");


        copyButton.textContent = "Salin Pesan";


    });



    // COPY FEEDBACK

    copyButton.addEventListener("click", async () => {

        if (!feedbackMessage) return;


        try {

            await navigator.clipboard.writeText(feedbackMessage);

            copyButton.textContent = "Berhasil Disalin ✓";

        } catch (error) {

            preview.textContent =
                feedbackMessage +
                "\n\nSilakan salin teks di atas secara manual.";

            copyButton.textContent = "Salin Manual";

        }

    });

}


/* =====================================
   18. NAVIGATION CLICK
===================================== */

document.addEventListener("click", (event) => {

    const button = event.target.closest("[data-page]");

    if (!button) return;


    event.preventDefault();


    const page = button.dataset.page;


    renderPage(page);

});


/* =====================================
   19. MOBILE MENU
===================================== */

menuToggle.addEventListener("click", () => {

    const isOpen = navMenu.classList.toggle("show");

    menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
    );

});


/* =====================================
   20. BROWSER BACK / FORWARD
===================================== */

window.addEventListener("popstate", () => {

    const page = window.location.hash.replace("#", "") || "home";

    renderPage(page, {
        skipHash: true
    });

});


/* =====================================
   21. INITIALIZE WEBSITE
===================================== */

document.getElementById("year").textContent =
    new Date().getFullYear();


const initialPage =

    window.location.hash.replace("#", "") || "home";


renderPage(initialPage, {
    skipHash: true
});