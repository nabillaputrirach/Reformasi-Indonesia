document.addEventListener('DOMContentLoaded', () => {

    // ==========================
    // 1. NAVBAR REVEAL
    // ==========================
    setTimeout(() => {
        const nav = document.querySelector('.reveal-nav');
        if (nav) nav.classList.add('active');
    }, 100);


    // ==========================
    // 2. NAVBAR STICKY
    // ==========================
    const navbar = document.querySelector('.navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });


    // ==========================
    // 3. MOBILE MENU
    // ==========================
    const menuToggle = document.getElementById('mobile-menu');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('is-active');
            navLinks.classList.toggle('active');
        });
    }


    // ==========================
    // 4. DATA PRESIDEN
    // ==========================
    const presidenData = {
        "PERIODE 1: BACHARUDDIN JUSUF HABIBIE (1998 – 1999)": {
            masa: "MASA TRANSISI PENUH TEKANAN",
            politik:
                "Segera setelah menjabat, B.J. Habibie melakukan liberalisasi politik secara menyeluruh dengan membuka keran kebebasan yang sebelumnya terkekang, termasuk membubarkan Departemen Penerangan sebagai alat sensor dan memberikan kebebasan pers tanpa perlu izin pemerintah. Langkah reformasi ini berlanjut dengan kemudahan pembentukan partai politik hingga muncul lebih dari 100 partai baru, serta pembubaran berbagai kelompok penekan dan organisasi massa yang terafiliasi dengan pemerintah sebelumnya. Di ranah kebijakan luar negeri, ia mengambil langkah kontroversial dengan memberikan hak penentuan nasib sendiri kepada rakyat Timor Timur melalui referendum yang akhirnya membawa wilayah tersebut memisahkan diri dari Indonesia. Puncak dari agenda demokratisasinya adalah penyelenggaraan Pemilu 1999 yang dianggap sebagai pemilu paling demokratis saat itu; namun, dinamika politik yang berkembang pascapemilu tersebut memaksa Habibie untuk mengundurkan diri setelah pertanggungjawabannya ditolak oleh MPR.",
            ekonomi:
                "Untuk memulihkan Indonesia dari keterpurukan akibat krisis moneter yang ditandai dengan ketidakstabilan nilai tukar, kebangkrutan perbankan, dan menipisnya cadangan devisa, B.J. Habibie menerapkan serangkaian kebijakan ekonomi yang fundamental. Ia menjalin kerja sama dengan Dana Moneter Internasional (IMF) untuk mendapatkan bantuan dana segar dengan syarat melakukan reformasi ekonomi yang ketat, serta mendirikan Badan Penyehatan Perbankan Nasional (BPPN) untuk menangani utang macet sekaligus menutup 16 bank yang tidak sehat guna menstabilkan sistem keuangan nasional. Selain itu, pemerintahan Habibie berani menghapus berbagai praktik monopoli dagang yang sebelumnya dikuasai oleh keluarga dan kroni rezim Orde Baru. Berkat langkah-langkah strategis tersebut, ekonomi Indonesia perlahan mulai stabil, di mana pertumbuhan yang sempat anjlok hingga minus 13,1% mulai menunjukkan tren perbaikan dan kepercayaan dunia usaha terhadap prospek ekonomi nasional pun berangsur pulih."
        },

        "PERIODE 2: ABDURRAHMAN WAHID (1999 – 2001)": {
            masa: "MASA DEMOKRASI AWAL",
            politik:
                "Fokus utama pemerintahan Abdurrahman Wahid (Gus Dur) adalah penegakan demokrasi sejati, penguatan persatuan bangsa, serta penghormatan terhadap hak asasi manusia dan keberagaman. Dalam upaya melakukan perubahan, ia membubarkan lembaga-lembaga warisan Orde Baru yang dinilai tidak relevan dan secara agresif membuka hubungan luar negeri untuk memperbaiki citra Indonesia di kancah internasional. Namun, langkah-langkah reformasi ini diiringi dengan konflik kekuasaan yang tajam antara Gus Dur dengan DPR serta partai-partai pendukungnya, akibat gaya kepemimpinan yang dianggap terlalu mandiri dan sering mengambil keputusan sepihak. Ketegangan politik yang terus memuncak ini akhirnya berujung pada pemberhentian Gus Dur oleh MPR melalui Sidang Istimewa pada Juli 2001, dengan alasan dugaan keterlibatan dalam kasus keuangan serta tuduhan ketidakmampuan dalam menjalankan pemerintahan. ",
            ekonomi:
                "Di sektor ekonomi, pemerintahan Gus Dur berhasil mencatatkan pertumbuhan positif di kisaran 4-5% per tahun, meskipun kepercayaan investor tetap rendah akibat situasi politik yang panas dan tidak menentu. Kebijakan strategis yang menonjol adalah pemberlakuan otonomi daerah secara penuh pada Januari 2001, yang memberikan wewenang besar bagi daerah untuk mengelola keuangan dan pembangunan secara mandiri, di samping upaya penertiban tata kelola keuangan negara yang masih berantakan pascakrisis. Selain itu, Gus Dur gencar melakukan diplomasi internasional dengan mengunjungi berbagai negara untuk menarik kembali minat pengusaha asing agar menanamkan modal di Indonesia. Kendati demikian, efektivitas langkah-langkah tersebut terkendala oleh kebijakan yang dinilai sering berubah-ubah dan kurang terencana secara matang, sehingga menciptakan ketidakpastian bagi pelaku usaha dalam menentukan langkah investasi."
        },

        "PERIODE 3: MEGAWATI SOEKARNOPUTRI (2001 – 2004)": {
            masa: "MASA STABILISASI NASIONAL",
            politik:
                "Fokus utama pemerintahan Megawati Soekarnoputri adalah mengembalikan ketertiban, stabilitas, dan keamanan nasional yang sempat mengalami gejolak pasca transisi kekuasaan sebelumnya. Dalam upaya menata kembali negara, ia melakukan konsolidasi hubungan antara eksekutif, legislatif, dan militer agar tercipta keseimbangan dalam pemerintahan. Pemerintahannya menangani berbagai konflik horizontal di daerah seperti Ambon dan Poso, serta mengambil langkah tegas terhadap gerakan separatis di Aceh dan Papua. Selain itu, masa jabatannya diuji dengan tantangan keamanan global pasca serangan 11 September di Amerika Serikat dan peristiwa Bom Bali 2002. Di tengah situasi tersebut, ia berhasil menyiapkan landasan krusial bagi demokrasi Indonesia dengan menyusun peraturan untuk pemilihan presiden secara langsung oleh rakyat yang pertama kali dijadwalkan pada tahun 2004.",
            ekonomi:
                "Masa pemerintahan Megawati sering disebut sebagai fase penyembuhan ekonomi, di mana stabilitas mulai kembali berjalan, inflasi dapat dikendalikan, dan nilai tukar Rupiah berangsur menguat. Kebijakan strategis yang diambil meliputi privatisasi sebagian saham perusahaan negara kepada pihak swasta untuk meningkatkan efisiensi, merestrukturisasi BUMN agar tidak membebani keuangan negara, serta berhasil mengurangi beban utang luar negeri melalui kesepakatan dengan IMF. Di tingkat akar rumput, pemerintah juga fokus pada pembangunan prasarana dasar seperti jalan, irigasi, dan sekolah di seluruh pelosok desa. Hasilnya, pertumbuhan ekonomi nasional mencapai angka 4-5%, kepercayaan investor berangsur pulih, dan posisi tawar Indonesia di pasar dunia kembali diperhitungkan."
        },

        "PERIODE 4: SUSILO BAMBANG YUDHOYONO (2004 – 2014)": {
            masa: "MASA PERTUMBUHAN DAN STABILITAS",
            politik:
                "Susilo Bambang Yudhoyono (SBY) mencatatkan sejarah sebagai presiden pertama yang dipilih langsung oleh rakyat dalam satu putaran dan berhasil menjabat selama dua periode. Selama sepuluh tahun kepemimpinannya, Indonesia menikmati stabilitas politik yang tinggi tanpa gejolak berarti, membuat kehidupan demokrasi berjalan dengan tenang dan teratur. Salah satu pencapaian diplomatik dan perdamaian yang paling monumental adalah tercapainya kesepakatan damai dengan Gerakan Aceh Merdeka (GAM) pascabencana Tsunami 2004, yang mengakhiri konflik puluhan tahun. Di panggung internasional, Indonesia semakin disegani melalui diplomasi aktif, seperti menjadi pemimpin di negara berkembang dan bergabung dalam kelompok G-20. Selain itu, pemerintahan SBY juga fokus pada penguatan institusi negara, khususnya lembaga anti korupsi, lembaga pengawas, serta sistem hukum nasional.",
            ekonomi:
                "Era ini dikenal sebagai masa dengan pertumbuhan ekonomi paling stabil dan tinggi sepanjang era Reformasi, dengan rata-rata pertumbuhan mencapai 5,5–6,5% per tahun, menjadikan Indonesia salah satu negara dengan pertumbuhan ekonomi tercepat di dunia. Keberhasilan ini didukung oleh pengelolaan ekonomi makro yang solid, di mana cadangan devisa meningkat pesat dan rasio utang negara terhadap PDB turun drastis dari 56% menjadi 24%. Secara sosial, pemerintah sukses menekan angka kemiskinan dari 16,7% menjadi sekitar 11,3% melalui berbagai program pro-rakyat seperti Bantuan Langsung Tunai (BLT), Program Nasional Pemberdayaan Masyarakat (PNPM), dan Bantuan Operasional Sekolah (BOS). Meski demikian, terdapat tantangan yang harus dihadapi, yakni ketergantungan yang cukup tinggi pada ekspor bahan mentah, ketertinggalan pembangunan infrastruktur, serta beban subsidi BBM yang sangat besar terhadap anggaran negara."
        }
    };


    // ==========================
    // 5. MODAL
    // ==========================
    const modal = document.getElementById('detailModal');
    const closeBtn = document.getElementById('closeModal');

    const modalTitle = document.getElementById('modalTitle');
    const modalMasa = document.getElementById('modalMasa');
    const modalPolitik = document.getElementById('modalPolitik');
    const modalEkonomi = document.getElementById('modalEkonomi');

    function openFloatingPage(title) {

        const data = presidenData[title];

        modalTitle.innerText = title;

        if (data) {
            modalMasa.innerText = data.masa;
            modalPolitik.innerText = data.politik;
            modalEkonomi.innerText = data.ekonomi;
        }

        modal.classList.add('is-visible');
    }


    // Tombol Selengkapnya
    document.querySelectorAll('.btn-solid-small').forEach(btn => {
        btn.addEventListener('click', (e) => {

            e.preventDefault();

            const parent = btn.closest('.pe-text');
            const title = parent.querySelector('h4').innerText;

            openFloatingPage(title);
        });
    });


    // Tombol Close
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            modal.classList.remove('is-visible');
        });
    }


    // Klik luar modal
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('is-visible');
            }
        });
    }


    // ==========================
    // 6. SMOOTH SCROLL
    // ==========================
    const anchorLinks = document.querySelectorAll('a[href^="#"]');

    const easeInOutCubic = (t, b, c, d) => {
        t /= d / 2;

        if (t < 1) {
            return c / 2 * t * t * t + b;
        }

        t -= 2;

        return c / 2 * (t * t * t + 2) + b;
    };

    anchorLinks.forEach(link => {

        link.addEventListener('click', function (e) {

            e.preventDefault();

            const targetId = this.getAttribute('href');

            if (targetId === '#') return;

            const targetElement = document.querySelector(targetId);

            if (!targetElement) return;

            const navbarHeight =
                document.querySelector('.navbar').offsetHeight;

            const targetPosition =
                targetElement.getBoundingClientRect().top +
                window.scrollY -
                navbarHeight -
                40;

            const startPosition = window.scrollY;
            const distance = targetPosition - startPosition;

            let startTime = null;

            function animation(currentTime) {

                if (startTime === null)
                    startTime = currentTime;

                const timeElapsed =
                    currentTime - startTime;

                const run =
                    easeInOutCubic(
                        timeElapsed,
                        startPosition,
                        distance,
                        1200
                    );

                window.scrollTo(0, run);

                if (timeElapsed < 1200) {
                    requestAnimationFrame(animation);
                }
            }

            requestAnimationFrame(animation);

            if (
                menuToggle &&
                menuToggle.classList.contains('is-active')
            ) {
                menuToggle.classList.remove('is-active');
                navLinks.classList.remove('active');
            }
        });
    });


    // ==========================
    // 7. REVEAL ANIMATION
    // ==========================
    const revealElements =
        document.querySelectorAll('.reveal');

    const revealObserver =
        new IntersectionObserver((entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add('active');

                    observer.unobserve(entry.target);
                }
            });

        }, {
            threshold: 0.15,
            rootMargin: "0px 0px -50px 0px"
        });

    revealElements.forEach(el =>
        revealObserver.observe(el)
    );


    // ==========================
    // 8. PARALLAX
    // ==========================
    const parallaxItems =
        document.querySelectorAll('.parallax-item');

    let ticking = false;

    function updateParallax() {

        const scrolled = window.scrollY;

        parallaxItems.forEach(item => {

            const rect =
                item.getBoundingClientRect();

            if (
                rect.top < window.innerHeight &&
                rect.bottom > 0
            ) {

                const speed =
                    parseFloat(
                        item.getAttribute('data-speed')
                    ) || 0.05;

                item.style.setProperty(
                    '--scroll-offset',
                    `${scrolled * speed}px`
                );
            }
        });

        ticking = false;
    }

    window.addEventListener('scroll', () => {

        if (!ticking) {

            window.requestAnimationFrame(
                updateParallax
            );

            ticking = true;
        }
    });

    updateParallax();
});