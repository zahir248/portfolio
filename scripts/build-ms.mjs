// Builds the Malay page (ms/index.html) from the English page (index.html).
// The structure, images and scripts stay identical; only the text is swapped.
// Every English string must be found, so a change to index.html that is not
// reflected here stops the build instead of leaving English text on the Malay page.
//
// Usage: node scripts/build-ms.mjs

import { readFile, writeFile, mkdir } from 'node:fs/promises';

let s = await readFile('index.html', 'utf8');
const crlf = s.includes('\r\n');
s = s.replace(/\r\n/g, '\n');

const missing = [];
function t(en, ms) {
    if (!s.includes(en)) { missing.push(en); return; }
    s = s.split(en).join(ms);
}

// ---------- Document and paths ----------
t('<html lang="en">', '<html lang="ms">');
t('<title>Zahir | Software developer</title>', '<title>Zahir | Pembangun perisian</title>');
t('content="Muhammad Zahiruddin (Zahir), software developer in Petaling Jaya. Creator of SekilasJom, a live map of Malaysia\'s elected representatives and state news."',
  'content="Muhammad Zahiruddin (Zahir), pembangun perisian di Petaling Jaya. Pembina SekilasJom, peta langsung wakil rakyat dan berita setiap negeri di Malaysia."');
t('href="style.css', 'href="../style.css');
t('href="images/', 'href="../images/');
t('src="images/', 'src="../images/');
t('srcset="images/', 'srcset="../images/');
t('href="site.webmanifest"', 'href="../site.webmanifest"');
t('href="file/', 'href="../file/');
t('src="chat.js', 'src="../chat.js');
t('src="site.js', 'src="../site.js');
t('-en.webp', '-ms.webp');
t('iesb.com.my/sekilasjom/en/parlimen/', 'iesb.com.my/sekilasjom/parlimen/');
t('href="https://iesb.com.my/sekilasjom/en"', 'href="https://iesb.com.my/sekilasjom/"');

// ---------- Header ----------
t('>Skip to the project</a>', '>Langkau ke projek</a>');
t('<nav aria-label="Main">', '<nav aria-label="Utama">');
t('class="nav-link">Project</a>', 'class="nav-link">Projek</a>');
t('class="nav-link nav-wide">Engineering</a>', 'class="nav-link nav-wide">Kejuruteraan</a>');
t('class="nav-link nav-wide">Skills</a>', 'class="nav-link nav-wide">Kemahiran</a>');
t('class="nav-link">About</a>', 'class="nav-link">Tentang</a>');
t('class="nav-link">Contact</a>', 'class="nav-link">Hubungi</a>');
t('<a class="lang-switch" href="ms/" lang="ms" hreflang="ms" aria-label="Baca dalam Bahasa Melayu">BM</a>',
  '<a class="lang-switch" href="../" lang="en" hreflang="en" aria-label="Read in English">EN</a>');

// ---------- Hero ----------
t('>Contact me</a>', '>Hubungi saya</a>');
t('>See the project</a>', '>Lihat projek</a>');
t('>Download résumé</a>', '>Muat turun resume</a>');
t('aria-label="Map of Malaysia divided into its 222 parliamentary seats"', 'aria-label="Peta Malaysia yang dibahagikan kepada 222 kerusi Parlimen"');
t('>South China Sea</span>', '>Laut China Selatan</span>');
t('>Pick a seat on the map, or type its name</label>', '>Pilih kerusi pada peta, atau taip namanya</label>');
t('placeholder="Type a seat, e.g. Miri"', 'placeholder="Taip kerusi, contohnya Miri"');
t('data-none="No seat matches that name."', 'data-none="Tiada kerusi yang sepadan."');
t('data-see="See who represents it"', 'data-see="Lihat wakil rakyatnya"');
t('Live from SekilasJom: {n} news stories from the past 72 hours, updated {t}. Darker states have more reports.',
  'Terus daripada SekilasJom: {n} berita dalam tempoh 72 jam lalu, dikemas kini {t}. Negeri yang lebih gelap mempunyai lebih banyak laporan.');
t('data-now="just now" data-min="{m} min ago" data-hour="{h} h ago"', 'data-now="sebentar tadi" data-min="{m} minit lalu" data-hour="{h} jam lalu"');

// ---------- Project ----------
t('Finding out who represents you in Malaysia, and what they are doing, used to mean searching through government portals, election results and many news sites. SekilasJom puts it on one map, in Malay and English, free for anyone.',
  'Dahulu, untuk mengetahui siapa wakil rakyat anda dan apa yang mereka lakukan, anda perlu mencari dalam portal kerajaan, keputusan pilihan raya dan banyak laman berita. SekilasJom mengumpulkannya pada satu peta, dalam bahasa Melayu dan bahasa Inggeris, percuma untuk semua.');
t('>Open SekilasJom <', '>Buka SekilasJom <');
t('aria-label="What people use it for"', 'aria-label="Kegunaan SekilasJom"');
t('<strong>Who is my MP?</strong>', '<strong>Siapa Ahli Parlimen saya?</strong>');
t('Search an area, postcode or name, or share a location. Each seat has its representative, votes, history and contact details.',
  'Cari kawasan, poskod atau nama, atau kongsi lokasi. Setiap kerusi memaparkan wakil rakyat, undi, sejarah dan butiran hubungan.');
t('<strong>What is happening here?</strong>', '<strong>Apa yang berlaku di sini?</strong>');
t('Headlines from 22 news outlets, grouped when they cover the same story and sorted by state and topic.',
  'Tajuk berita daripada 22 portal, dikumpulkan apabila melaporkan perkara yang sama dan disusun mengikut negeri serta topik.');
t('<strong>Was the promise kept?</strong>', '<strong>Adakah janji ditunaikan?</strong>');
t('Budget 2027 measures and their status, each backed by an official document.', 'Langkah Belanjawan 2027 dan statusnya, setiap satu disokong dokumen rasmi.');
t('<strong>Can I just ask?</strong>', '<strong>Boleh saya terus bertanya?</strong>');
t("Questions in plain words, answered from the site's own data with a source under every sentence.",
  'Soalan dalam ayat biasa, dijawab daripada data laman ini dengan sumber di bawah setiap ayat.');
t('alt="Seat page for P.107 Sungai Buloh: the MP, votes won and contact details beside a map of the seat"', 'alt="Halaman kerusi P.107 Sungai Buloh: Ahli Parlimen, undi diperoleh dan butiran hubungan di sebelah peta kerusi"');
t('alt="News panel listing the most widely reported stories beside the map of Malaysia"', 'alt="Panel berita yang menyenaraikan berita terkini di sebelah peta Malaysia"');
t('alt="Government commitment tracker with counts of measures in force, in progress and announced"', 'alt="Penjejak komitmen kerajaan dengan bilangan langkah yang berkuat kuasa, dalam pelaksanaan dan diumumkan"');
t('alt="Answer to the question who represents postcode 40150, with source links under each sentence"', 'alt="Jawapan kepada soalan siapa wakil rakyat poskod 40150, dengan pautan sumber di bawah setiap ayat"');

// ---------- A day on the server ----------
t('It updates itself, day and night.', 'Dikemas kini sendiri, siang dan malam.');
t('A site like this goes out of date within hours if nobody looks after it. These are the main jobs that run on the server each day, in Malaysian time.',
  'Laman seperti ini menjadi lapuk dalam beberapa jam jika tidak dijaga. Inilah kerja utama yang berjalan di pelayan setiap hari, mengikut waktu Malaysia.');
t('>Show all 11 jobs</button>', '>Tunjukkan semua 11 kerja</button>');
t('>12 am</span>', '>12 tgh mlm</span>');
t('>6 am</span>', '>6 pagi</span>');
t('>12 pm</span>', '>12 tgh hari</span>');
t('>6 pm</span>', '>6 petang</span>');
t('>Collect news from 22 outlets<', '>Kumpulkan berita daripada 22 portal<');
t('>every 5 min<', '>setiap 5 minit<');
t('>Summarise widely reported stories<', '>Ringkaskan berita yang banyak dilaporkan<');
t('>every 10 min<', '>setiap 10 minit<');
t('>Check for new election results<', '>Semak keputusan pilihan raya baharu<');
t('>every hour<', '>setiap jam<');
t(">Summarise MPs' speeches<", '>Ringkaskan ucapan Ahli Parlimen<');
t('>every hour, at :35<', '>setiap jam, minit ke-35<');
t('>Back up the database<', '>Sandarkan pangkalan data<');
t('>after 3 am<', '>selepas 3 pagi<');
t('>Watch official policy pages for changes<', '>Pantau perubahan laman dasar rasmi<');
t('>6.10 am<', '>6.10 pagi<');
t('>Update voters, population and economy<', '>Kemas kini pengundi, penduduk dan ekonomi<');
t('>6.30 and 6.50 am<', '>6.30 dan 6.50 pagi<');
t('>Read new parliamentary records<', '>Baca rekod baharu Parlimen<');
t('>7 am, 9 pm<', '>7 pagi, 9 malam<');
t('>Update prices and fuel<', '>Kemas kini harga barang dan minyak<');
t('>7 am, 7 pm<', '>7 pagi, 7 malam<');
t('>Write local news summaries by state<', '>Ringkaskan berita tempatan setiap negeri<');
t('>8.23 am, 5.23 pm<', '>8.23 pagi, 5.23 petang<');
t('>Refresh MPs, contacts, councils and schools<', '>Perbaharui data YB, PBT dan sekolah<');
t('>Sundays, 4 to 6 am<', '>Ahad, 4 hingga 6 pagi<');
t('Each main job records when it last finished. If one falls behind, the health page reports it. A separate check reads that page every hour from morning to night and opens a GitHub issue, so I get an email.',
  'Setiap kerja utama merekodkan masa terakhir ia selesai. Jika ada yang tertangguh, halaman kesihatan melaporkannya. Satu semakan berasingan membaca halaman itu setiap jam dari pagi hingga malam dan membuka isu di GitHub, lalu saya menerima e-mel.');

// ---------- Problems ----------
t('<li>Tests</li>', '<li>Ujian</li>');
t('<li>Build</li>', '<li>Binaan</li>');
t('<li>Server pulls</li>', '<li>Pelayan menarik kod</li>');
t('<li>Backup</li>', '<li>Sandaran</li>');
t('<li>Live</li>', '<li>Laman sebenar</li>');
t('The server fetches each release itself, so no server password is kept on GitHub. The database is backed up before its structure changes.',
  'Pelayan mengambil sendiri setiap keluaran, jadi tiada kata laluan pelayan disimpan di GitHub. Pangkalan data disandarkan sebelum strukturnya diubah.');

// ---------- Summary, project role and facts ----------
t('I build web systems, and keep them working after launch.',
  'Saya membina sistem web yang terus berfungsi.');
t('I\'m Muhammad Zahiruddin, a software developer in Petaling Jaya, open to full-stack roles. This map comes from SekilasJom, a live website I built for people in Malaysia.',
  'Saya Muhammad Zahiruddin, pembangun perisian di Petaling Jaya yang sedang mencari jawatan full-stack. Peta ini datang daripada SekilasJom, laman web yang saya bina untuk rakyat Malaysia.');
t('In short',
  'Secara ringkas');
t('What I do',
  'Apa yang saya buat');
t('I turn a real need into a website or system people can use: I find out what is needed, build it, test it, put it online and look after it.',
  'Saya menjadikan keperluan sebenar sebagai laman web atau sistem yang boleh digunakan: mengenal pasti keperluan, membina, menguji, melancarkan dan menjaganya.');
t('What this page shows',
  'Apa yang ada di sini');
t('One system in detail instead of a long list. SekilasJom has to stay correct every day while the news, prices and people in office keep changing.',
  'Satu sistem secara terperinci, bukan senarai yang panjang. SekilasJom perlu kekal tepat setiap hari walaupun berita, harga dan pemegang jawatan sentiasa berubah.');
t('Why it matters to you',
  'Kaitannya dengan anda');
t('Your systems need the same things: data people can trust, updates that don\'t stop the work, and someone who notices when something breaks.',
  'Sistem anda memerlukan perkara yang sama: data yang boleh dipercayai, kemas kini yang tidak mengganggu kerja, dan orang yang sedar apabila ada kerosakan.');
t('It is my own project. I decide what goes into it, and look after the data, the releases and the server. It started in October 2026.',
  'Ini projek saya sendiri. Saya menentukan kandungannya, serta menjaga data, pelancaran dan pelayannya. Projek ini bermula pada Oktober 2026.');
t('<strong>Useful for:</strong>',
  '<strong>Berguna untuk:</strong>');
t('More than 350 automated tests run on each push, on both SQLite and MySQL. Code that passes usually reaches the live site in about 10 minutes.',
  'Lebih 350 ujian automatik dijalankan pada setiap push, pada SQLite dan MySQL. Kod yang lulus biasanya sampai ke laman sebenar dalam kira-kira 10 minit.');
t('Getting the facts right, and keeping them right',
  'Memastikan fakta betul, dan kekal betul');
t('Show technical details',
  'Tunjukkan butiran teknikal');
t('Hide technical details',
  'Sembunyikan butiran teknikal');
t('Every fact needs a record behind it',
  'Setiap fakta perlu ada rekod');
t('My rule for this site: a fact about a representative, a vote or a policy needs a proper record behind it, such as Parliament\'s portal or election records. Wikipedia supplies photos and a cross-check, never the facts.',
  'Peraturan saya untuk laman ini: fakta tentang wakil rakyat, undi atau dasar mesti ada rekod yang sah, seperti portal Parlimen atau rekod pilihan raya. Wikipedia digunakan untuk foto dan semakan silang sahaja, bukan sumber fakta.');
t('reports and dashboards, where someone will ask where a number came from.',
  'laporan dan papan pemuka, apabila orang bertanya dari mana sesuatu angka datang.');
t('Imports apply sources in a fixed order: election records first, then Parliament\'s portal for sitting MPs, then manual corrections kept in their own file with a source. Each import is compared with Wikipedia, and every mismatch is listed for a person to check.',
  'Import menggunakan sumber mengikut turutan tetap: rekod pilihan raya dahulu, kemudian portal Parlimen bagi Ahli Parlimen semasa, kemudian pembetulan manual dalam fail berasingan berserta sumbernya. Setiap import dibandingkan dengan Wikipedia, dan setiap percanggahan disenaraikan untuk disemak oleh manusia.');
t('One event, 22 different headlines',
  'Satu peristiwa, 22 tajuk berbeza');
t('News outlets describe the same event in different words and in two languages. The site groups reports that mean the same thing, so readers see one story instead of many copies.',
  'Portal berita menerangkan peristiwa yang sama dengan ayat berbeza dan dalam dua bahasa. Laman ini mengumpulkan laporan yang sama maksudnya, jadi pembaca melihat satu berita, bukan banyak salinan.');
t('duplicate complaints, support tickets or customer records.',
  'aduan, tiket sokongan atau rekod pelanggan yang berulang.');
t('Headlines are matched by shared words first, then by meaning with Gemini embeddings. The cut-off was set by checking real headlines: 0.95 similarity within a language, 0.93 between Malay and English. Any lower and separate Budget announcements began to merge. Outlets tied to a state government are shown but not counted when a story is marked as trending.',
  'Tajuk dipadankan mengikut perkataan yang sama dahulu, kemudian mengikut makna menggunakan embedding Gemini. Ambang ditetapkan dengan menyemak tajuk sebenar: persamaan 0.95 dalam bahasa yang sama, 0.93 antara bahasa Melayu dengan bahasa Inggeris. Jika lebih rendah, pengumuman Belanjawan yang berlainan mula bergabung. Portal yang berkaitan dengan kerajaan negeri dipaparkan, tetapi tidak dikira semasa menentukan berita hangat.');
t('AI answers that must show their source',
  'Jawapan AI yang wajib menunjukkan sumber');
t('AI can sound sure and still be wrong. Here it may only use facts the site already holds, and every sentence links to its source so readers can check it.',
  'AI boleh kedengaran yakin walaupun salah. Di sini, AI hanya boleh menggunakan fakta yang sudah ada dalam laman, dan setiap ayat dipautkan kepada sumbernya supaya pembaca boleh menyemak.');
t('a staff assistant that answers from your own documents.',
  'pembantu kakitangan yang menjawab berdasarkan dokumen syarikat anda sendiri.');
t('The site finds the facts in its own data and numbers them, and the model only turns them into sentences. A sentence that cites no valid fact, or contains a number missing from the fact it cites, is removed before it is shown.',
  'Laman ini mencari fakta dalam datanya sendiri dan menomborkannya, dan model hanya menyusunnya menjadi ayat. Ayat yang tidak merujuk fakta yang sah, atau mengandungi angka yang tiada dalam fakta yang dirujuk, dibuang sebelum dipaparkan.');
t('Finding your area without taking your location',
  'Mencari kawasan anda tanpa mengambil lokasi anda');
t('Visitors can share their location to find their representative. The check happens on their own phone or computer, and the coordinates are not sent to the server.',
  'Pelawat boleh berkongsi lokasi untuk mencari wakil rakyat mereka. Semakan dibuat pada telefon atau komputer mereka sendiri, dan koordinat tidak dihantar ke pelayan.');
t('services that handle customer data and should hold as little of it as possible.',
  'perkhidmatan yang mengendalikan data pelanggan dan perlu menyimpan sesedikit mungkin.');
t('Seat boundaries are sent to the browser as GeoJSON, and a point-in-polygon check runs there. Public pages set no cookies.',
  'Sempadan kerusi dihantar ke pelayar sebagai GeoJSON, dan semakan titik dalam poligon dijalankan di situ. Halaman awam tidak menetapkan kuki.');
t('Changing the site without breaking it',
  'Mengubah laman tanpa merosakkannya');
t('Every change is tested automatically before visitors see it. If a test fails, the change stays out and the live site carries on as it was.',
  'Setiap perubahan diuji secara automatik sebelum dilihat pelawat. Jika satu ujian gagal, perubahan itu tidak dilancarkan dan laman sebenar terus berjalan seperti biasa.');
t('updating a system your staff use every day.',
  'mengemas kini sistem yang digunakan oleh kakitangan anda setiap hari.');
t('<summary>Technical detail</summary>',
  '<summary>Butiran teknikal</summary>');

// ---------- Skills ----------
t('What I can bring to a team', 'Kemahiran yang boleh saya sumbangkan');
t('<dt>Back end and data</dt>', '<dt>Bahagian belakang dan data</dt>');
t('Imports, scheduled jobs, APIs, caching and data checks.', 'Import data, kerja berjadual, API, cache dan semakan data.');
t('<dt>Front end</dt>', '<dt>Bahagian hadapan</dt>');
t('Interactive maps, phone layouts, keyboard access, two languages.', 'Peta interaktif, susun atur telefon, akses papan kekunci, dwibahasa.');
t('<dt>AI features</dt>', '<dt>Ciri AI</dt>');
t('Gemini and OpenAI APIs. Summaries, search by meaning and answers with sources, with limits on use and cost.',
  'API Gemini dan OpenAI. Ringkasan, carian mengikut makna dan jawapan bersumber, dengan had penggunaan dan kos.');
t('<dt>Testing and release</dt>', '<dt>Ujian dan pelancaran</dt>');
t('Automated tests, Git, CI/CD with GitHub Actions. SIT and UAT with users at work.', 'Ujian automatik, Git, CI/CD dengan GitHub Actions. SIT dan UAT bersama pengguna di tempat kerja.');
t('<dt>Servers and support</dt>', '<dt>Pelayan dan sokongan</dt>');
t('Monitoring, backups, migrations and fixing problems after launch.', 'Pemantauan, sandaran, migrasi dan pembetulan masalah selepas pelancaran.');
t('<dt>Working with people</dt>', '<dt>Bekerja dengan orang</dt>');
t('Gathering requirements, writing manuals and SOPs, training staff. Malay and English.', 'Mengumpulkan keperluan, menulis manual dan SOP, melatih kakitangan. Bahasa Melayu dan bahasa Inggeris.');
t('I have also used Flutter, Java, Spring Boot, Moodle, Stripe, ToyyibPay, Redis and Docker.', 'Saya juga pernah menggunakan Flutter, Java, Spring Boot, Moodle, Stripe, ToyyibPay, Redis dan Docker.');

// ---------- About ----------
t('alt="Portrait of Zahir"', 'alt="Potret Zahir"');
t('>About me</h2>', '>Tentang saya</h2>');
t('<p>I have <span id="statExperience" data-year="year" data-years="years" data-month="month" data-months="months">1 year 8 months</span> of full-time experience, after a six-month internship and a degree in software development at UTeM. I handle the whole job: finding out what is needed, building it, putting it online and teaching people to use it.</p>',
  '<p>Saya mempunyai <span id="statExperience" data-year="tahun" data-years="tahun" data-month="bulan" data-months="bulan">1 tahun 8 bulan</span> pengalaman sepenuh masa, selepas latihan industri selama enam bulan dan ijazah pembangunan perisian di UTeM. Saya mengendalikan keseluruhan kerja: mengenal pasti keperluan, membina sistem, melancarkannya dan mengajar pengguna.</p>');
t('>May 2025 to now<', '>Mei 2025 hingga kini<');
t('<h3>Software developer, Intensiti Elemen</h3>', '<h3>Pembangun perisian, Intensiti Elemen</h3>');
t("Build and maintain the company's web products in Laravel, PHP, MySQL and PostgreSQL. Handle payments, AI features, automated builds with GitHub Actions, deploys, migrations, production support and the team's NAS backups.",
  'Membina dan menyelenggara produk web syarikat menggunakan Laravel, PHP, MySQL dan PostgreSQL. Mengendalikan sistem pembayaran, ciri AI, binaan automatik dengan GitHub Actions, pelancaran, migrasi pangkalan data, sokongan sistem dan sandaran NAS pasukan.');
t('>Oct 2024 to Mar 2025<', '>Oktober 2024 hingga Mac 2025<');
t('<h3>Web developer intern, VX Ventures</h3>', '<h3>Pelatih pembangun web, VX Ventures</h3>');
t('Fixed bugs and tested live Laravel products for community, school and cooperative platforms, tested the Flutter app, and helped with deploys and database migrations.',
  'Membaiki pepijat dan menguji produk Laravel yang sedang digunakan bagi platform komuniti, sekolah dan koperasi, menguji aplikasi Flutter, serta membantu pelancaran dan migrasi pangkalan data.');
t('>2021 to 2025<', '>2021 hingga 2025<');
t('<h3>BSc Computer Science (Software Development), UTeM</h3>', '<h3>Ijazah Sarjana Muda Sains Komputer (Pembangunan Perisian), UTeM</h3>');
t('Honours, CGPA 3.68', 'Dengan Kepujian, PNGK 3.68');
t('<h3>Meta Front-End Developer and Meta Back-End Developer certificates</h3>', '<h3>Sijil Meta Front-End Developer dan Meta Back-End Developer</h3>');

// ---------- Contact ----------
t('>Hiring a developer?</h2>', '>Sedang mencari pembangun?</h2>');
t('I am looking for full-stack roles, or other roles that use web and mobile development, in the Klang Valley: in the office, hybrid or remote. I also take on freelance projects.',
  'Saya mencari jawatan full-stack, atau jawatan lain yang melibatkan pembangunan web dan mudah alih, di Lembah Klang: di pejabat, hibrid atau jarak jauh. Saya juga menerima projek bebas.');
t('Email is the fastest way to reach me. Messages from this form go to the same inbox.',
  'E-mel ialah cara paling cepat untuk menghubungi saya. Mesej daripada borang ini dihantar ke peti masuk yang sama.');
t('<label for="name">Your name</label>', '<label for="name">Nama anda</label>');
t('<label for="email">Your email</label>', '<label for="email">E-mel anda</label>');
t('<label for="subject">Subject</label>', '<label for="subject">Subjek</label>');
t('<label for="message">Message</label>', '<label for="message">Mesej</label>');
t('>Send the message</button>', '>Hantar mesej</button>');
t('Seat boundaries: Department of Statistics Malaysia', 'Sempadan kerusi: Jabatan Perangkaan Malaysia');

// ---------- Chatbot ----------
t('id="chatbotTitle">Ask about my work</h2>', 'id="chatbotTitle">Tanya tentang kerja saya</h2>');
t('AI assistant trained on this site', 'Pembantu AI berdasarkan kandungan laman ini');
t('aria-label="Close chat"', 'aria-label="Tutup sembang"');
t("Hi, I'm an AI version of Zahir. Ask me about SekilasJom, the tools I use, or how to reach me.",
  'Hai, saya versi AI Zahir. Tanyalah tentang SekilasJom, alat yang saya gunakan atau cara menghubungi saya.');
t('data-chat-prompt="How does SekilasJom work?">How does SekilasJom work?<', 'data-chat-prompt="Bagaimanakah SekilasJom berfungsi?">Bagaimana SekilasJom berfungsi?<');
t('data-chat-prompt="What tech stack do you use?">What tools do you use?<', 'data-chat-prompt="Apakah teknologi yang anda gunakan?">Teknologi apa yang anda guna?<');
t('data-chat-prompt="How can someone reach you for work?">How do I hire you?<', 'data-chat-prompt="Bagaimanakah cara menghubungi anda untuk urusan kerja?">Bagaimana hendak mengupah anda?<');
t('for="chatbotInput">Your message</label>', 'for="chatbotInput">Mesej anda</label>');
t('placeholder="Type a question"', 'placeholder="Taip soalan"');
t('class="chatbot-send">Send</button>', 'class="chatbot-send">Hantar</button>');
t('<span class="chatbot-toggle-open">Ask my AI</span>', '<span class="chatbot-toggle-open">Tanya AI saya</span>');
t('<span class="chatbot-toggle-close">Close</span>', '<span class="chatbot-toggle-close">Tutup</span>');

if (missing.length) {
    console.error('English text not found in index.html (update scripts/build-ms.mjs):');
    for (const m of missing) console.error('  - ' + m.slice(0, 100));
    process.exit(1);
}

await mkdir('ms', { recursive: true });
await writeFile('ms/index.html', crlf ? s.replace(/\n/g, '\r\n') : s);
console.log('ms/index.html written');
