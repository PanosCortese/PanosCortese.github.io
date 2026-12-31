/* ==========================================================================
   Dr. Panagiotis Kourtesis — Multilingual Scholarly Dictionary (EN / ΕΛ / FR)
   Supports English (en), Greek / Ελληνικά (el), and French / Français (fr)
   ========================================================================== */
(function () {
  const SUPPORTED = ['en', 'el', 'fr'];
  const params = new URLSearchParams(window.location.search);
  const urlLang = (params.get('lang') || '').toLowerCase();
  const initialLang = SUPPORTED.includes(urlLang)
    ? urlLang
    : (SUPPORTED.includes(localStorage.getItem('pk_lang')) ? localStorage.getItem('pk_lang') : 'en');

  if (SUPPORTED.includes(urlLang)) {
    localStorage.setItem('pk_lang', urlLang);
  }
  document.documentElement.setAttribute('lang', initialLang);

  const DICT = {
    /* ---------------- Global Shell, Header, Modals & Footer ---------------- */
    'brand.name': {
      en: 'Dr Panagiotis Kourtesis',
      el: 'Δρ Παναγιώτης Κουρτέσης',
      fr: 'Dr Panagiotis Kourtesis'
    },
    'theme.light': { en: '☀️ Light', el: '☀️ Φωτεινό', fr: '☀️ Clair' },
    'theme.dark': { en: '🌙 Dark', el: '🌙 Σκοτεινό', fr: '🌙 Sombre' },
    'search.btn': { en: '🔍 Search', el: '🔍 Αναζήτηση', fr: '🔍 Rechercher' },
    'search.mobile': {
      en: '🔍 Search papers, VR builds, scales, grants...',
      el: '🔍 Αναζήτηση άρθρων, εφαρμογών VR, κλιμάκων, έργων...',
      fr: '🔍 Rechercher articles, outils VR, échelles, projets...'
    },
    'search.placeholder': {
      en: 'Search VR headset builds, questionnaires, languages, papers, EU grants, or CV...',
      el: 'Αναζήτηση εφαρμογών VR, ερωτηματολογίων, γλωσσών, δημοσιεύσεων, έργων ΕΕ ή βιογραφικού...',
      fr: 'Rechercher outils VR, questionnaires, langues, publications, projets UE ou CV...'
    },
    'search.footer_left': {
      en: '↑↓ Navigate · Enter Open · Esc Close',
      el: '↑↓ Πλοήγηση · Enter Άνοιγμα · Esc Κλείσιμο',
      fr: '↑↓ Naviguer · Entrée Ouvrir · Échap Fermer'
    },
    'search.footer_right': {
      en: 'Indexes all 54 papers, 20 VR builds, 18 scale editions & CV',
      el: 'Ευρετήριο 54 δημοσιεύσεων, 20 εκδόσεων VR, 18 κλιμάκων & βιογραφικού',
      fr: 'Indexe 54 publications, 20 versions VR, 18 échelles & le CV'
    },
    'nav.home': { en: 'Home', el: 'Αρχική', fr: 'Accueil' },
    'nav.vr': { en: 'VR Assessments', el: 'Αξιολογήσεις VR', fr: 'Évaluations VR' },
    'nav.questionnaires': { en: 'Questionnaires', el: 'Ερωτηματολόγια', fr: 'Questionnaires' },
    'nav.publications': { en: 'Publications', el: 'Δημοσιεύσεις', fr: 'Publications' },
    'nav.projects': { en: 'Projects', el: 'Έργα', fr: 'Projets' },
    'nav.timeline': { en: 'Timeline', el: 'Χρονολόγιο', fr: 'Chronologie' },
    'nav.research': { en: 'Research', el: 'Έρευνα', fr: 'Recherche' },
    'nav.cv': { en: 'CV', el: 'Βιογραφικό', fr: 'CV' },

    'nav.desc.home': {
      en: 'Synopsis, autoplay showreel, live rankings & affiliations',
      el: 'Σύνοψη, βίντεο παρουσίασης, διεθνείς κατατάξεις & φορείς',
      fr: 'Synopsis, vidéo de présentation, classements & affiliations'
    },
    'nav.desc.vr': {
      en: '20 OpenXR PC VR & Android builds (Corsi-VR, DLRTT-VR, TMT-VR)',
      el: '20 ανοικτές εκδόσεις OpenXR PC VR & Android (Corsi-VR, DLRTT-VR, TMT-VR)',
      fr: '20 versions OpenXR PC VR & Android open-source (Corsi-VR, DLRTT-VR, TMT-VR)'
    },
    'nav.desc.questionnaires': {
      en: 'VRNQ, CSQ-VR & GSQ in 18+ downloadable language editions',
      el: 'VRNQ, CSQ-VR & GSQ σε 18+ διαθέσιμες γλωσσικές εκδόσεις',
      fr: 'VRNQ, CSQ-VR & GSQ disponibles en plus de 18 versions linguistiques'
    },
    'nav.desc.publications': {
      en: '54 verified articles, search, filters, APA & BibTeX export',
      el: '54 τεκμηριωμένες δημοσιεύσεις, φίλτρα, εξαγωγή APA & BibTeX',
      fr: '54 publications vérifiées, filtres, exportation APA & BibTeX'
    },
    'nav.desc.projects': {
      en: 'EU Horizon grants (€6.3M+) & 13 interactive XR video demos',
      el: 'Ευρωπαϊκά έργα Horizon (€6.3M+) & 13 διαδραστικά βίντεο XR',
      fr: 'Projets européens Horizon (6,3 M€+) & 13 démonstrations vidéo XR'
    },
    'nav.desc.timeline': {
      en: 'Interactive 2006–2027 Gantt & career milestones across 4 countries',
      el: 'Διαδραστικό διάγραμμα 2006–2027 & σταθμοί σταδιοδρομίας σε 4 χώρες',
      fr: 'Diagramme interactif 2006–2027 & jalons de carrière dans 4 pays'
    },
    'nav.desc.research': {
      en: '6 interdisciplinary themes, technical skills & free open APIs',
      el: '6 ερευνητικοί άξονες, μεθοδολογική εξειδίκευση & ανοικτά APIs',
      fr: '6 axes de recherche, compétences méthodologiques & APIs ouvertes'
    },
    'nav.desc.cv': {
      en: 'Native Living Web Curriculum Vitae with A4 Print / Save as PDF',
      el: 'Ζωντανό Διαδικτυακό Βιογραφικό με άμεση εκτύπωση / αποθήκευση PDF',
      fr: 'Curriculum Vitae Web dynamique avec impression / export PDF A4'
    },

    'subnav.jump': { en: 'Jump To:', el: 'Μετάβαση:', fr: 'Aller à :' },
    'next.heading': { en: 'Continue Exploring', el: 'Συνεχίστε την Περιήγηση', fr: 'Continuer l’Exploration' },
    'next.search_btn': {
      en: '🔍 Quick Search Any Topic (Ctrl+K)',
      el: '🔍 Γρήγορη Αναζήτηση (Ctrl+K)',
      fr: '🔍 Recherche Rapide (Ctrl+K)'
    },
    'btt.top': { en: '↑ Top', el: '↑ Κορυφή', fr: '↑ Haut' },
    'modal.close': { en: '✕ Close', el: '✕ Κλείσιμο', fr: '✕ Fermer' },
    'footer.roles': {
      en: '· Assistant Professor, The American College of Greece · MSCA Fellow, NKUA · Visiting Academic, University of Edinburgh',
      el: '· Επίκουρος Καθηγητής, Αμερικανικό Κολλέγιο Ελλάδος · Υπότροφος MSCA, ΕΚΠΑ · Επισκέπτης Ακαδημαϊκός, Πανεπιστήμιο Εδιμβούργου',
      fr: '· Professeur Assistant, The American College of Greece · Lauréat MSCA, NKUA · Chercheur Invité, Université d’Édimbourg'
    },

    /* ---------------- Home Page (index.html) ---------------- */
    'home.subnav.overview': { en: 'Overview', el: 'Επισκόπηση', fr: 'Aperçu' },
    'home.subnav.synopsis': { en: 'Synopsis & Video', el: 'Σύνοψη & Βίντεο', fr: 'Synopsis & Vidéo' },
    'home.subnav.affil': { en: 'Affiliations', el: 'Ακαδημαϊκοί Φορείς', fr: 'Affiliations' },
    'home.subnav.impact': { en: 'Impact & Rankings', el: 'Απήχηση & Κατατάξεις', fr: 'Impact & Classements' },
    'home.subnav.latest': { en: 'Latest Papers', el: 'Νέες Δημοσιεύσεις', fr: 'Articles Récents' },
    'home.subnav.contact': { en: 'Contact', el: 'Επικοινωνία', fr: 'Contact' },
    'home.subnav.profiles': { en: '16 Profiles', el: '16 Προφίλ', fr: '16 Profils' },

    'home.hero.title': {
      en: 'Dr Panagiotis Kourtesis',
      el: 'Δρ Παναγιώτης Κουρτέσης',
      fr: 'Dr Panagiotis Kourtesis'
    },
    'home.hero.subtitle': {
      en: 'Cyberpsychology Scholar | Human–Technology Interaction Researcher',
      el: 'Ερευνητής Κυβερνοψυχολογίας | Αλληλεπίδραση Ανθρώπου–Τεχνολογίας',
      fr: 'Chercheur en Cyberpsychologie | Interaction Homme–Technologie'
    },
    'home.hero.tagline': {
      en: 'Immersive Technologies (VR/XR), Cognition, Perception, and Digital Behaviour',
      el: 'Εμβυθιστικές Τεχνολογίες (VR/XR), Γνωστικές Λειτουργίες, Αντίληψη και Ψηφιακή Συμπεριφορά',
      fr: 'Technologies Immersives (VR/XR), Cognition, Perception et Comportement Numérique'
    },
    'home.hero.lead': {
      en: 'Dr. Panagiotis Kourtesis is a cyberpsychology scholar specializing in human–technology interaction, immersive technologies, cognition, perception, gaming, and the psychological effects of digital environments.',
      el: 'Ο Δρ. Παναγιώτης Κουρτέσης είναι ερευνητής κυβερνοψυχολογίας με εξειδίκευση στην αλληλεπίδραση ανθρώπου–τεχνολογίας, τις εμβυθιστικές τεχνολογίες (VR/XR), τη γνωστική λειτουργία, την αντίληψη, τα βιντεοπαιχνίδια και τις ψυχολογικές επιδράσεις των ψηφιακών περιβαλλόντων.',
      fr: 'Le Dr Panagiotis Kourtesis est chercheur en cyberpsychologie, spécialisé dans l’interaction homme–technologie, les technologies immersives (VR/XR), la cognition, la perception, le jeu vidéo et les effets psychologiques des environnements numériques.'
    },
    'home.cta.vr': {
      en: 'Open-Source VR Assessments →',
      el: 'Ανοικτές Αξιολογήσεις VR →',
      fr: 'Évaluations VR Open-Source →'
    },
    'home.cta.cv': {
      en: 'Living Web CV (HTML / Print PDF)',
      el: 'Πλήρες Βιογραφικό (HTML / Εκτύπωση PDF)',
      fr: 'CV Web Dynamique (HTML / PDF)'
    },
    'home.cta.q': {
      en: 'Questionnaires (VRNQ · CSQ-VR · GSQ)',
      el: 'Ερωτηματολόγια (VRNQ · CSQ-VR · GSQ)',
      fr: 'Questionnaires (VRNQ · CSQ-VR · GSQ)'
    },
    'home.cta.pubs': {
      en: '54 Publications',
      el: '54 Δημοσιεύσεις',
      fr: '54 Publications'
    },
    'home.cta.tl': {
      en: 'Career Timeline',
      el: 'Χρονολόγιο Καριέρας',
      fr: 'Chronologie'
    },

    'home.synopsis.heading': { en: 'SYNOPSIS', el: 'ΣΥΝΟΨΗ', fr: 'SYNOPSIS' },
    'home.certs.btn': {
      en: '📜 View 2026 Certificates (2)',
      el: '📜 Προβολή Πιστοποιητικών 2026 (2)',
      fr: '📜 Voir les Certificats 2026 (2)'
    },
    'home.synopsis.body_html': {
      en: `
        <p style="margin-top:0;">
          Welcome to my personal website. I am <strong>Panagiotis (Panos) Kourtesis</strong>, a <strong>cyberpsychology scholar</strong>
          specializing in <strong>human–technology interaction, immersive technologies, cognition, perception, gaming, and the psychological effects of digital environments</strong>.
        </p>
        <p>
          My work sits at the intersection of <strong>psychology, cognitive neuroscience, and interactive technologies</strong>, with a particular focus on how digital systems shape human behaviour, experience, performance, and wellbeing. I combine <strong>experimental psychology, neuropsychology, immersive virtual and extended reality (VR/XR), biometrics, and human–computer interaction</strong> to develop, evaluate, and apply digital tools for cognitive assessment, research, and intervention.
        </p>
        <p>
          I hold a <strong>PhD in Experimental Psychology and Cognitive Neuroscience</strong> from the <strong>University of Edinburgh</strong> (joint doctoral programme with Suor Orsola Benincasa University of Naples; passed with no corrections), hold the French national qualification as <em>Maître de Conférences</em> and <em>Chargé de Recherche</em> (<strong>CNU, Section 16</strong>), and completed postdoctoral research at the <strong>French National Institute for Research in Computer Science and Automation (INRIA)</strong>, where I contributed to the EU Horizon 2020 <em>TACTILITY</em> project.
        </p>
        <p>
          I currently serve as <strong>Assistant Professor (Research Track) of Cognitive Psychology</strong> and <strong>Head of the Psychology Network Lab (PsyNet Lab)</strong> at <strong>The American College of Greece</strong>, where I also lead the <strong>Neuro-HCI XR Research Team</strong> at the ACG Research Centre. I am also a <strong>Marie Skłodowska-Curie Fellow and Senior Researcher</strong> in the Departments of Psychology and Informatics and Telecommunications at the <strong>National and Kapodistrian University of Athens</strong>, and a <strong>Visiting Academic</strong> in the Department of Psychology at the <strong>University of Edinburgh</strong>.
        </p>
        <p style="margin-bottom:0;">
          My broader expertise includes <strong>cyberpsychology, immersive technologies, human–computer interaction, cognitive neuroscience, research design, data science, psychometrics, biometrics, and digital intervention development</strong>. My work also draws on advanced statistical analysis and modelling, user experience and interface design, project leadership, postgraduate and doctoral supervision, and software development in <strong>Unity, C#, Python, and R</strong>.
        </p>`,
      el: `
        <p style="margin-top:0;">
          Καλώς ήρθατε στην προσωπική μου ιστοσελίδα. Είμαι ο <strong>Παναγιώτης (Πάνος) Κουρτέσης</strong>, <strong>ερευνητής κυβερνοψυχολογίας</strong>
          με εξειδίκευση στην <strong>αλληλεπίδραση ανθρώπου–τεχνολογίας, τις εμβυθιστικές τεχνολογίες, τη γνωστική λειτουργία, την αντίληψη, τα βιντεοπαιχνίδια και τις ψυχολογικές επιδράσεις των ψηφιακών περιβαλλόντων</strong>.
        </p>
        <p>
          Το ερευνητικό μου έργο βρίσκεται στη τομή της <strong>ψυχολογίας, της γνωσιακής νευροεπιστήμης και των διαδραστικών τεχνολογιών</strong>, εστιάζοντας στον τρόπο με τον οποίο τα ψηφιακά συστήματα διαμορφώνουν την ανθρώπινη συμπεριφορά, την εμπειρία, την επίδοση και την ευεξία. Συνδυάζω την <strong>πειραματική ψυχολογία, τη νευροψυχολογία, την εμβυθιστική εικονική και εκτεταμένη πραγματικότητα (VR/XR), τις βιομετρικές μετρήσεις (eye-tracking, EEG, ECG, GSR) και την αλληλεπίδραση ανθρώπου–υπολογιστή (HCI)</strong> για την ανάπτυξη, στάθμιση και εφαρμογή ψηφιακών εργαλείων γνωστικής αξιολόγησης, έρευνας και παρέμβασης.
        </p>
        <p>
          Είμαι <strong>Διδάκτορας Πειραματικής Ψυχολογίας και Γνωσιακής Νευροεπιστήμης</strong> του <strong>Πανεπιστημίου του Εδιμβούργου</strong> (κοινό διδακτορικό με το Πανεπιστήμιο Suor Orsola Benincasa της Νάπολης· έγκριση χωρίς διορθώσεις), κάτοχος της γαλλικής εθνικής πιστοποίησης <em>Maître de Conférences</em> και <em>Chargé de Recherche</em> (<strong>CNU, Τμήμα 16: Ψυχολογία &amp; Εργονομία</strong>), και έχω ολοκληρώσει μεταδιδακτορική έρευνα στο <strong>Εθνικό Ινστιτούτο Έρευνας στην Πληροφορική και τον Αυτοματισμό της Γαλλίας (INRIA)</strong> στο ευρωπαϊκό έργο Horizon 2020 <em>TACTILITY</em>.
        </p>
        <p>
          Σήμερα υπηρετώ ως <strong>Επίκουρος Καθηγητής (Research Track) Γνωστικής Ψυχολογίας</strong> και <strong>Επικεφαλής του Εργαστηρίου Psychology Network Lab (PsyNet Lab)</strong> στο <strong>Αμερικανικό Κολλέγιο Ελλάδος (ACG)</strong>, όπου επίσης ηγούμαι της ερευνητικής ομάδας <strong>Neuro-HCI XR Research Team</strong> του Ερευνητικού Κέντρου ACG. Παράλληλα, είμαι <strong>Υπότροφος Marie Skłodowska-Curie (Επιστημονικά Υπεύθυνος του έργου GERIATRIC) και Κύριος Ερευνητής</strong> στα Τμήματα Ψυχολογίας και Πληροφορικής &amp; Τηλεπικοινωνιών του <strong>Εθνικού και Καποδιστριακού Πανεπιστημίου Αθηνών (ΕΚΠΑ)</strong>, καθώς και <strong>Επισκέπτης Ακαδημαϊκός</strong> στο Τμήμα Ψυχολογίας του <strong>Πανεπιστημίου του Εδιμβούργου</strong>.
        </p>
        <p style="margin-bottom:0;">
          Η ευρύτερη εξειδίκευσή μου περιλαμβάνει την <strong>κυβερνοψυχολογία, τις εμβυθιστικές τεχνολογίες, τον πειραματικό σχεδιασμό, την επιστήμη δεδομένων, την ψυχομετρία, τις βιομετρικές καταγραφές και την ανάπτυξη ψηφιακών παρεμβάσεων</strong>, καθώς και την προηγμένη στατιστική μοντελοποίηση, τον ανθρωποκεντρικό σχεδιασμό UX/UI, τη διοίκηση ευρωπαϊκών έργων, την επίβλεψη μεταπτυχιακών και διδακτορικών διατριβών και την ανάπτυξη λογισμικού σε <strong>Unity, C#, Python και R</strong>.
        </p>`,
      fr: `
        <p style="margin-top:0;">
          Bienvenue sur mon site académique. Je suis <strong>Panagiotis (Panos) Kourtesis</strong>, <strong>chercheur en cyberpsychologie</strong>
          spécialisé dans <strong>l’interaction homme–technologie, les technologies immersives, la cognition, la perception, le jeu vidéo et les effets psychologiques des environnements numériques</strong>.
        </p>
        <p>
          Mes travaux se situent au croisement de la <strong>psychologie, des neurosciences cognitives et des technologies interactives</strong>, avec un intérêt particulier pour la manière dont les systèmes numériques façonnent le comportement humain, l’expérience, la performance et le bien-être. J’associe la <strong>psychologie expérimentale, la neuropsychologie, la réalité virtuelle et étendue (VR/XR), la biométrie (oculométrie, EEG, ECG, GSR) et l’interaction homme–machine (IHM)</strong> afin de concevoir, valider et déployer des outils numériques ouverts d’évaluation cognitive, de recherche et d’intervention.
        </p>
        <p>
          Titulaire d’un <strong>Doctorat (PhD) en Psychologie Expérimentale et Neurosciences Cognitives</strong> de l’<strong>Université d’Édimbourg</strong> (en cotutelle avec l’Université Suor Orsola Benincasa de Naples ; obtenu sans corrections) et qualifié en France aux fonctions de <em>Maître de Conférences</em> et de <em>Chargé de Recherche</em> (<strong>CNU, Section 16 : Psychologie et Ergonomie</strong>), j’ai effectué un postdoctorat à l’<strong>Institut National de Recherche en Sciences et Technologies du Numérique (INRIA, Rennes)</strong> dans le cadre du projet européen Horizon 2020 <em>TACTILITY</em>.
        </p>
        <p>
          J’occupe actuellement les fonctions de <strong>Professeur Assistant (Research Track) de Psychologie Cognitive</strong> et <strong>Directeur du Psychology Network Lab (PsyNet Lab)</strong> à <strong>The American College of Greece</strong>, où je dirige également l’équipe <strong>Neuro-HCI XR Research Team</strong>. Je suis par ailleurs <strong>Lauréat Marie Skłodowska-Curie (porteur du projet GERIATRIC) et Chercheur Senior</strong> au sein des Départements de Psychologie et d’Informatique de l’<strong>Université Nationale et Capodistrienne d’Athènes (NKUA)</strong>, ainsi que <strong>Chercheur Invité</strong> au Département de Psychologie de l’<strong>Université d’Édimbourg</strong>.
        </p>
        <p style="margin-bottom:0;">
          Mon expertise englobe la <strong>cyberpsychologie, les technologies immersives, la méthodologie expérimentale, la science des données, la psychométrie, la biométrie et le développement d’interventions numériques</strong>, complétés par la modélisation statistique avancée (bayésienne et multivariée), le design UX/UI, la direction de projets européens, l’encadrement doctoral et le développement logiciel sous <strong>Unity, C#, Python et R</strong>.
        </p>`
    },

    'home.affil.acg.role': {
      en: 'Assistant Professor of Cognitive Psychology · Head of PsyNet Lab',
      el: 'Επίκουρος Καθηγητής Γνωστικής Ψυχολογίας · Επικεφαλής PsyNet Lab',
      fr: 'Professeur Assistant de Psychologie Cognitive · Directeur du PsyNet Lab'
    },
    'home.affil.acg.sub': {
      en: 'Leader, Neuro-HCI XR Research Team · The American College of Greece ↗',
      el: 'Επικεφαλής Neuro-HCI XR Research Team · Αμερικανικό Κολλέγιο Ελλάδος ↗',
      fr: 'Responsable de l’équipe Neuro-HCI XR · The American College of Greece ↗'
    },
    'home.affil.nkua.role': {
      en: 'Marie Skłodowska-Curie Fellow & Senior Researcher',
      el: 'Υπότροφος Marie Skłodowska-Curie & Κύριος Ερευνητής',
      fr: 'Lauréat Marie Skłodowska-Curie & Chercheur Senior'
    },
    'home.affil.nkua.sub': {
      en: 'Depts. of Psychology & Informatics · National & Kapodistrian Univ. of Athens ↗',
      el: 'Τμήματα Ψυχολογίας & Πληροφορικής · ΕΚΠΑ ↗',
      fr: 'Dépts. de Psychologie & d’Informatique · Université d’Athènes (NKUA) ↗'
    },
    'home.affil.ed.role': {
      en: 'Visiting Academic · PhD & MSc Supervision',
      el: 'Επισκέπτης Ακαδημαϊκός · Επίβλεψη Διδακτορικών & MSc',
      fr: 'Chercheur Invité · Encadrement Doctoral & Master'
    },
    'home.affil.ed.sub': {
      en: 'Department of Psychology · University of Edinburgh ↗',
      el: 'Τμήμα Ψυχολογίας · Πανεπιστήμιο του Εδιμβούργου ↗',
      fr: 'Département de Psychologie · Université d’Édimbourg ↗'
    },

    'home.impact.heading': {
      en: 'Live Bibliometric, Ranking & Open-Science Impact',
      el: 'Ζωντανή Βιβλιομετρική Απήχηση, Κατατάξεις & Ανοικτή Επιστήμη',
      fr: 'Impact Bibliométrique en Direct, Classements & Science Ouverte'
    },
    'home.impact.browse': {
      en: 'Browse All 54 Publications →',
      el: 'Όλες οι 54 Δημοσιεύσεις →',
      fr: 'Voir les 54 Publications →'
    },
    'kpi.scholar_cites': { en: 'Scholar Citations', el: 'Αναφορές Scholar', fr: 'Citations Scholar' },
    'kpi.hindex_triple': { en: 'h-index (GS / Scopus / WoS)', el: 'Δείκτης h (GS / Scopus / WoS)', fr: 'Indice h (GS / Scopus / WoS)' },
    'kpi.indexed_works': { en: 'Indexed Works', el: 'Δημοσιεύσεις', fr: 'Travaux Indexés' },
    'kpi.peer_reviews': { en: 'Verified Peer Reviews', el: 'Πιστοποιημένες Κρίσεις', fr: 'Évaluations Vérifiées' },
    'kpi.pi_grants': { en: 'PI / Co-PI Grants', el: 'Χρηματοδότηση ΕΥ / Co-PI', fr: 'Financements PI / Co-PI' },
    'kpi.vr_scales': { en: 'VR Builds / Scales', el: 'Εκδόσεις VR / Κλίμακες', fr: 'Outils VR / Échelles' },

    'home.chart.title': {
      en: 'Annual Citation Trajectory (2020 – 2026)',
      el: 'Ετήσια Πορεία Ετεροαναφορών (2020 – 2026)',
      fr: 'Trajectoire Annuelle des Citations (2020 – 2026)'
    },
    'home.chart.sub': {
      en: 'Google Scholar linear Y-axis · Click any year bar to inspect publications',
      el: 'Γραμμικός άξονας Google Scholar · Κάντε κλικ σε έτος για προβολή άρθρων',
      fr: 'Échelle linéaire Google Scholar · Cliquez sur une année pour filtrer'
    },
    'home.prod.title': {
      en: 'Research Productivity — Papers Per Year (2019 – 2027*)',
      el: 'Ερευνητική Παραγωγικότητα — Δημοσιεύσεις ανά Έτος (2019 – 2027*)',
      fr: 'Productivité Scientifique — Articles par Année (2019 – 2027*)'
    },
    'home.prod.sub': {
      en: '54 verified outputs stacked by type · Click any bar to filter by year',
      el: '54 δημοσιεύσεις ανά κατηγορία · Κάντε κλικ σε μπάρα για φιλτράρισμα έτους',
      fr: '54 travaux empilés par type · Cliquez sur une barre pour filtrer par année'
    },

    'home.hub.vr.pill': { en: 'MIT License · 20 Builds', el: 'Άδεια MIT · 20 Εκδόσεις', fr: 'Licence MIT · 20 Versions' },
    'home.hub.vr.title': { en: 'VR Cognitive Assessments →', el: 'Γνωστικές Αξιολογήσεις VR →', fr: 'Évaluations Cognitives VR →' },
    'home.hub.vr.desc': {
      en: 'Download standalone Android APKs and PC VR builds for TMT-VR, Corsi-VR, and DLRTT-VR with eye-tracking & pupillometry.',
      el: 'Κατεβάστε έτοιμες εκδόσεις Android APK και PC VR για τα TMT-VR, Corsi-VR και DLRTT-VR με καταγραφή βλέμματος & κορομετρία.',
      fr: 'Téléchargez les versions autonomes Android APK et PC VR pour TMT-VR, Corsi-VR et DLRTT-VR avec oculométrie et pupillométrie.'
    },
    'home.hub.q.pill': { en: '18 Ready Language Editions', el: '18 Γλωσσικές Εκδόσεις', fr: '18 Versions Linguistiques' },
    'home.hub.q.title': { en: 'Validated Questionnaires →', el: 'Σταθμισμένα Ερωτηματολόγια →', fr: 'Questionnaires Validés →' },
    'home.hub.q.desc': {
      en: 'Access scoring cut-offs and multi-language folders for VRNQ (350+ cites), CSQ-VR (316+ cites), and GSQ.',
      el: 'Πρόσβαση σε οδηγούς βαθμολόγησης, όρια cut-off και μεταφράσεις για τα VRNQ (350+ αναφορές), CSQ-VR (316+ αναφορές) και GSQ.',
      fr: 'Accédez aux seuils psychométriques et versions multilingues des échelles VRNQ (350+ citations), CSQ-VR (316+ citations) et GSQ.'
    },
    'home.hub.tl.pill': { en: '2006 – 2027+ · 4 Countries', el: '2006 – 2027+ · 4 Χώρες', fr: '2006 – 2027+ · 4 Pays' },
    'home.hub.tl.title': { en: 'Interactive Career Timeline →', el: 'Διαδραστικό Χρονολόγιο →', fr: 'Chronologie Interactive →' },
    'home.hub.tl.desc': {
      en: 'Explore academic appointments, €909K+ PI/Co-PI grants (€6.3M+ consortia), dual PhD milestones, and XR software releases.',
      el: 'Περιηγηθείτε στις ακαδημαϊκές θέσεις, τα ευρωπαϊκά έργα (€909K+ ΕΥ / €6.3M+ κοινοπραξίες), το διπλό διδακτορικό και τα εργαλεία XR.',
      fr: 'Explorez les postes académiques, financements européens (909 k€+ PI / 6,3 M€+ consortiums), le double doctorat et les logiciels XR.'
    },
    'home.latest.heading': {
      en: 'Latest Peer-Reviewed Publications (2026 – 2027)',
      el: 'Πρόσφατες Δημοσιεύσεις με Κριτές (2026 – 2027)',
      fr: 'Dernières Publications Évaluées par les Pairs (2026 – 2027)'
    },
    'home.latest.btn': {
      en: 'Search All 54 & Export BibTeX / APA →',
      el: 'Αναζήτηση & Εξαγωγή BibTeX / APA →',
      fr: 'Rechercher & Exporter BibTeX / APA →'
    },
    'home.contact.heading': { en: 'CONTACT', el: 'ΕΠΙΚΟΙΝΩΝΙΑ', fr: 'CONTACT' },
    'home.contact.sub': {
      en: 'For research collaborations, Horizon Europe consortia, PhD/MSc supervision, keynote invitations, or questionnaire adaptations:',
      el: 'Για ερευνητικές συνεργασίες, κοινοπραξίες Horizon Europe, επίβλεψη διδακτορικών/μεταπτυχιακών, προσκλήσεις ομιλιών ή σταθμίσεις ερωτηματολογίων:',
      fr: 'Pour toute collaboration scientifique, consortium Horizon Europe, encadrement doctoral/Master, conférence invitée ou adaptation d’échelle :'
    },
    'home.email.acg': { en: 'Academic Email (The American College of Greece)', el: 'Ακαδημαϊκό Email (Αμερικανικό Κολλέγιο Ελλάδος)', fr: 'Courriel Académique (The American College of Greece)' },
    'home.email.nkua': { en: 'Academic Email (University of Athens)', el: 'Ακαδημαϊκό Email (Πανεπιστήμιο Αθηνών / ΕΚΠΑ)', fr: 'Courriel Académique (Université d’Athènes / NKUA)' },
    'home.email.ed': { en: 'Academic Email (University of Edinburgh)', el: 'Ακαδημαϊκό Email (Πανεπιστήμιο Εδιμβούργου)', fr: 'Courriel Académique (Université d’Édimbourg)' },
    'home.email.personal': { en: 'Personal Email', el: 'Προσωπικό Email', fr: 'Courriel Personnel' },
    'btn.copy': { en: 'Copy', el: 'Αντιγραφή', fr: 'Copier' },
    'home.profiles.heading': {
      en: 'RESEARCH & SOCIAL MEDIA PROFILES',
      el: 'ΕΡΕΥΝΗΤΙΚΑ ΠΡΟΦΙΛ & ΚΟΙΝΩΝΙΚΑ ΔΙΚΤΥΑ',
      fr: 'PROFILS DE RECHERCHE & RÉSEAUX SOCIAUX'
    },
    'home.profiles.sub': {
      en: 'Hover over any official platform badge to highlight and click through directly',
      el: 'Περάστε τον δείκτη πάνω από κάθε επίσημο λογότυπο για επισήμανση και άμεση μετάβαση',
      fr: 'Survolez un logo officiel pour le mettre en surbrillance et ouvrir le profil correspondant'
    },

    /* ---------------- VR Assessments Page (vr-assessments.html) ---------------- */
    'vr.hero.title': { en: 'VR Cognitive Assessments', el: 'Γνωστικές Αξιολογήσεις Εικονικής Πραγματικότητας (VR)', fr: 'Évaluations Cognitives en Réalité Virtuelle (VR)' },
    'vr.hero.sub': {
      en: 'MIT License · OpenXR PC VR & Standalone Android · Eye-Tracking & Pupillometry',
      el: 'Ανοικτή Άδεια MIT · OpenXR PC VR & Αυτόνομο Android · Eye-Tracking & Κορομετρία',
      fr: 'Licence Ouverte MIT · OpenXR PC VR & Android Autonome · Oculométrie & Pupillométrie'
    },
    'vr.hero.lead': {
      en: 'Open-source immersive 3D neuropsychological batteries built in Unity for clinical and cognitive neuroscience research. Select an assessment suite or filter all 20 pre-compiled builds by your VR headset below.',
      el: 'Ανοικτές τρισδιάστατες νευροψυχολογικές συστοιχίες σε Unity για κλινική και γνωσιακή νευροεπιστημονική έρευνα. Επιλέξτε δοκιμασία ή φιλτράρετε τις 20 έτοιμες εκδόσεις ανάλογα με τη συσκευή VR που διαθέτετε.',
      fr: 'Batteries neuropsychologiques 3D immersives open-source développées sous Unity pour la recherche clinique et cognitive. Sélectionnez une batterie ou filtrez les 20 versions précompilées selon votre casque VR.'
    },
    'vr.tab.all.top': { en: 'Overview', el: 'Επισκόπηση', fr: 'Aperçu' },
    'vr.tab.all.title': { en: 'All 3 Suites (20 Builds)', el: 'Και οι 3 Συστοιχίες (20 Εκδόσεις)', fr: 'Les 3 Batteries (20 Versions)' },
    'vr.tab.all.sub': { en: 'Compare & browse all tools', el: 'Σύγκριση & προβολή όλων', fr: 'Comparer et parcourir tous les outils' },
    'vr.tab.corsi.sub': { en: 'Visuospatial Working Memory', el: 'Οπτικοχωρική Εργαζόμενη Μνήμη', fr: 'Mémoire de Travail Visuo-Spatiale' },
    'vr.tab.dlrtt.sub': { en: 'Processing Speed & Reaction Time', el: 'Ταχύτητα Επεξεργασίας & Χρόνος Αντίδρασης', fr: 'Vitesse de Traitement & Temps de Réaction' },
    'vr.tab.tmt.sub': { en: 'Executive Task-Switching (EN/GR)', el: 'Εκτελεστική Εναλλαγή Έργου (EN/ΕΛ)', fr: 'Flexibilité Exécutive (EN/GR)' },
    'vr.filter.label': { en: 'Filter Headset:', el: 'Φίλτρο Συσκευής:', fr: 'Filtrer Casque :' },
    'vr.filter.all': { en: 'All Builds', el: 'Όλες οι Εκδόσεις', fr: 'Toutes Versions' },

    /* ---------------- Questionnaires Page (questionnaires.html) ---------------- */
    'q.hero.title': { en: 'Questionnaires — VRNQ, GSQ & CSQ-VR', el: 'Ερωτηματολόγια — VRNQ, GSQ & CSQ-VR', fr: 'Questionnaires — VRNQ, GSQ & CSQ-VR' },
    'q.hero.sub': {
      en: 'Validated Psychometric Instruments · Free for Academic & Clinical Research',
      el: 'Σταθμισμένα Ψυχομετρικά Εργαλεία · Δωρεάν για Ακαδημαϊκή & Κλινική Έρευνα',
      fr: 'Instruments Psychométriques Validés · Gratuits pour la Recherche Académique & Clinique'
    },
    'q.hero.lead': {
      en: 'Standardized, open-science questionnaires developed for immersive Virtual Reality software evaluation, cybersickness assessment, and multi-genre video gaming proficiency. Select an instrument below to inspect subscales, validated cut-offs, live citations, and direct language downloads.',
      el: 'Τυποποιημένα ερωτηματολόγια ανοικτής επιστήμης για την αξιολόγηση λογισμικού Εικονικής Πραγματικότητας, τη μέτρηση της κυβερνοναυτίας (cybersickness) και την εμπειρία στα βιντεοπαιχνίδια. Επιλέξτε εργαλείο για υποκλίμακες, όρια cut-off, αναφορές και άμεση λήψη ανά γλώσσα.',
      fr: 'Questionnaires standardisés en science ouverte dédiés à l’évaluation de logiciels de Réalité Virtuelle, du cybermalaise (cybersickness) et des compétences vidéoludiques. Sélectionnez un instrument pour consulter ses sous-échelles, seuils validés et téléchargements multilingues.'
    },
    'q.compare.heading': {
      en: 'At-a-Glance Comparison (Click any row to switch & download)',
      el: 'Συνοπτική Σύγκριση (Κάντε κλικ σε οποιαδήποτε γραμμή για επιλογή & λήψη)',
      fr: 'Comparaison Synthétique (Cliquez sur une ligne pour afficher et télécharger)'
    },

    /* ---------------- Publications Page (publications.html) ---------------- */
    'pub.hero.title': { en: 'Publications', el: 'Επιστημονικές Δημοσιεύσεις', fr: 'Publications Scientifiques' },
    'pub.hero.sub': {
      en: 'Cyberpsychology, VR/XR & Human–Technology Interaction',
      el: 'Κυβερνοψυχολογία, Εμβυθιστικές Τεχνολογίες (VR/XR) & Αλληλεπίδραση Ανθρώπου–Τεχνολογίας',
      fr: 'Cyberpsychologie, Technologies Immersives (VR/XR) & Interaction Homme–Technologie'
    },
    'pub.hero.lead': {
      en: 'Browse all 54 verified publications by Dr Panagiotis Kourtesis on cyberpsychology, immersive technologies, human–technology interaction, cognition, perception, and gaming — click any topic/instrument tag on a card to filter instantaneously, or export APA 7th & BibTeX in 1 click.',
      el: 'Περιηγηθείτε στις 54 τεκμηριωμένες δημοσιεύσεις του Δρ. Παναγιώτη Κουρτέση στην κυβερνοψυχολογία, τις τεχνολογίες VR/XR, τη γνωστική νευροεπιστήμη, την αντίληψη και τα βιντεοπαιχνίδια — πατήστε οποιαδήποτε ετικέτα θέματος για άμεσο φιλτράρισμα ή εξάγετε APA 7th & BibTeX με 1 κλικ.',
      fr: 'Parcourez les 54 publications vérifiées du Dr Panagiotis Kourtesis en cyberpsychologie, réalité virtuelle/étendue, neurosciences cognitives, perception et jeu vidéo — cliquez sur n’importe quel mot-clé pour filtrer instantanément ou exportez en APA 7e & BibTeX en 1 clic.'
    },
    'pub.profiles.heading': {
      en: 'Researcher Profiles & Global Rankings',
      el: 'Ερευνητικά Προφίλ & Διεθνείς Κατατάξεις',
      fr: 'Profils Chercheur & Classements Mondiaux'
    },
    'pub.cert.top2': { en: '📜 View Top 2% Certificate', el: '📜 Πιστοποιητικό Top 2%', fr: '📜 Certificat Top 2 %' },
    'pub.cert.si': { en: '📜 View Top 1000 Certificate', el: '📜 Πιστοποιητικό Top 1000', fr: '📜 Certificat Top 1000' },
    'pub.summary.heading': {
      en: 'Live Multi-Platform Bibliometrics (Scholar · Scopus · Web of Science · SciVal)',
      el: 'Ζωντανά Βιβλιομετρικά Δεδομένα (Scholar · Scopus · Web of Science · SciVal)',
      fr: 'Bibliométrie Multi-Plateforme en Direct (Scholar · Scopus · Web of Science · SciVal)'
    },
    'pub.chart.heading': {
      en: 'Citations Per Year (Google Scholar)',
      el: 'Ετεροαναφορές ανά Έτος (Google Scholar)',
      fr: 'Citations par Année (Google Scholar)'
    },
    'pub.prod.heading': {
      en: 'Research Productivity — Papers Per Year (N = 54)',
      el: 'Ερευνητική Παραγωγικότητα — Δημοσιεύσεις ανά Έτος (N = 54)',
      fr: 'Productivité Scientifique — Articles par Année (N = 54)'
    },
    'pub.search.placeholder': {
      en: 'Search title, co-author, journal, DOI, or instrument (e.g. TMT-VR, VRNQ, CSQ-VR, MCI, ADHD)...',
      el: 'Αναζήτηση τίτλου, συγγραφέα, περιοδικού, DOI ή εργαλείου (π.χ. TMT-VR, VRNQ, CSQ-VR, MCI, ADHD)...',
      fr: 'Rechercher par titre, co-auteur, revue, DOI ou outil (ex. TMT-VR, VRNQ, CSQ-VR, MCI, ADHD)...'
    },
    'pub.clear': { en: '✕ Clear All Filters', el: '✕ Καθαρισμός Φίλτρων', fr: '✕ Réinitialiser les Filtres' },

    /* ---------------- Projects Page (projects.html) ---------------- */
    'proj.hero.title': {
      en: 'Projects, EU Grants & XR Innovations',
      el: 'Ερευνητικά Έργα, Χρηματοδοτήσεις ΕΕ & Καινοτομίες XR',
      fr: 'Projets de Recherche, Financements UE & Innovations XR'
    },
    'proj.hero.sub': {
      en: '€909K+ Led as PI / Co-PI · €6.3M+ Total EU & National Consortia · 13+ Interactive XR Prototypes',
      el: '€909K+ ως Επιστημονικά Υπεύθυνος / Co-PI · €6.3M+ Συνολικοί Προϋπολογισμοί Έργων · 13+ Πρωτότυπα XR',
      fr: '909 k€+ dirigés comme PI / Co-PI · 6,3 M€+ de Consortiums Européens & Nationaux · 13+ Prototypes XR'
    },
    'proj.hero.lead': {
      en: 'Funded European and national research initiatives spanning Horizon Europe, Horizon 2020, H.F.R.I., CHIST-ERA, and ERASMUS+, alongside immersive XR cognitive assessment, haptics, passive BCI, and scientific visualization prototypes.',
      el: 'Χρηματοδοτούμενα ευρωπαϊκά και εθνικά ερευνητικά έργα (Horizon Europe, Horizon 2020, ΕΛΙΔΕΚ, CHIST-ERA, ERASMUS+), καθώς και πρωτότυπα συστήματα γνωστικής αξιολόγησης XR, απτικής ανάδρασης, παθητικού BCI και επιστημονικής οπτικοποίησης.',
      fr: 'Projets de recherche européens et nationaux financés (Horizon Europe, Horizon 2020, H.F.R.I., CHIST-ERA, ERASMUS+), accompagnés de prototypes XR d’évaluation cognitive, d’haptique, d’interface cerveau–machine et de visualisation scientifique.'
    },
    'proj.filter.all': { en: 'All (21)', el: 'Όλα (21)', fr: 'Tous (21)' },
    'proj.filter.active': { en: 'Active Grants (2024–2027)', el: 'Ενεργά Έργα (2024–2027)', fr: 'Projets Actifs (2024–2027)' },
    'proj.filter.completed': { en: 'Completed Grants & PhD', el: 'Ολοκληρωμένα Έργα & Διδακτορικό', fr: 'Projets Terminés & Doctorat' },
    'proj.filter.demos': { en: '13 XR Video Demos', el: '13 Βίντεο Πρωτοτύπων XR', fr: '13 Démos Vidéo XR' },
    'proj.search.placeholder': {
      en: 'Filter by keyword (e.g. Horizon, haptics, autism, driving)...',
      el: 'Φιλτράρισμα με λέξη-κλειδί (π.χ. Horizon, haptics, autism, driving)...',
      fr: 'Filtrer par mot-clé (ex. Horizon, haptics, autism, driving)...'
    },
    'proj.funded.heading': {
      en: 'Funded Research Projects & Doctoral Innovation',
      el: 'Χρηματοδοτούμενα Ερευνητικά Έργα & Διδακτορική Καινοτομία',
      fr: 'Projets de Recherche Financés & Innovation Doctorale'
    },
    'proj.demos.heading': {
      en: 'Interactive XR Prototypes & Video Demos',
      el: 'Διαδραστικά Πρωτότυπα XR & Βίντεο Επίδειξης',
      fr: 'Prototypes XR Interactifs & Démonstrations Vidéo'
    },
    'proj.demos.sub': {
      en: 'Click any prototype thumbnail to watch high-definition XR footage',
      el: 'Κάντε κλικ σε οποιαδήποτε μικρογραφία για προβολή βίντεο υψηλής ευκρίνειας',
      fr: 'Cliquez sur une vignette pour visionner la démonstration XR en haute définition'
    },

    /* ---------------- Timeline Page (timeline.html) ---------------- */
    'tl.hero.title': {
      en: 'Interactive Career, Grant & XR Timeline',
      el: 'Διαδραστικό Χρονολόγιο Σταδιοδρομίας, Έργων & XR',
      fr: 'Chronologie Interactive de Carrière, Projets & XR'
    },
    'tl.hero.sub': {
      en: '2006 – 2027+ · Greece · United Kingdom · France · Italy',
      el: '2006 – 2027+ · Ελλάδα · Ηνωμένο Βασίλειο · Γαλλία · Ιταλία',
      fr: '2006 – 2027+ · Grèce · Royaume-Uni · France · Italie'
    },
    'tl.hero.lead': {
      en: 'Filter academic appointments, clinical foundations, €909K+ PI/Co-PI grants (€6.3M+ total EU & national budgets), dual doctoral training, Top 2% & Top 1000 Scholar recognitions, and open-source VR tools across two decades.',
      el: 'Φιλτράρετε ακαδημαϊκές θέσεις, κλινική εμπειρία, ερευνητικά έργα (€909K+ ΕΥ / €6.3M+ συνολικοί προϋπολογισμοί), το διπλό διδακτορικό, τις διακρίσεις Top 2% & Top 1000 Scholar και τα ανοικτά εργαλεία VR σε βάθος δύο δεκαετιών.',
      fr: 'Filtrez les postes académiques, l’expérience clinique, les projets financés (909 k€+ PI / 6,3 M€+ budgets totaux), le double doctorat, les distinctions Top 2 % & Top 1000 Scholar et les outils VR open-source sur deux décennies.'
    },
    'tl.gantt.heading': {
      en: 'Multi-Track Horizon Overview (2006 – 2027)',
      el: 'Πολυεπίπεδη Επισκόπηση Πορείας (2006 – 2027)',
      fr: 'Vue d’Ensemble Multi-Axes (2006 – 2027)'
    },
    'tl.gantt.sub': {
      en: 'Click any programme bar below to jump directly to its milestone details',
      el: 'Κάντε κλικ σε οποιαδήποτε μπάρα προγράμματος για άμεση μετάβαση στον αντίστοιχο σταθμό',
      fr: 'Cliquez sur une barre de programme ci-dessous pour accéder directement aux détails du jalon'
    },

    /* ---------------- Research Page (research.html) ---------------- */
    'res.hero.title': {
      en: 'Research Themes & Expertise',
      el: 'Ερευνητικοί Άξονες & Μεθοδολογική Εξειδίκευση',
      fr: 'Axes de Recherche & Expertise Méthodologique'
    },
    'res.hero.sub': {
      en: 'Research Themes & Expertise in Cyberpsychology, Human–Technology Interaction, and Cognition',
      el: 'Κυβερνοψυχολογία, Αλληλεπίδραση Ανθρώπου–Τεχνολογίας και Γνωσιακή Νευροεπιστήμη',
      fr: 'Cyberpsychologie, Interaction Homme–Technologie et Neurosciences Cognitives'
    },
    'res.hero.lead': {
      en: 'Explore the research themes and methodological expertise of Dr. Panagiotis Kourtesis across cyberpsychology, immersive technologies, human–technology interaction, cognition across the lifespan, perception, and digital assessment.',
      el: 'Εξερευνήστε τους ερευνητικούς άξονες και την τεχνική εξειδίκευση του Δρ. Παναγιώτη Κουρτέση στην κυβερνοψυχολογία, τις εμβυθιστικές τεχνολογίες (VR/XR), την αλληλεπίδραση ανθρώπου–τεχνολογίας, τη γνωστική γήρανση, την αντίληψη και την ψηφιακή αξιολόγηση.',
      fr: 'Explorez les thématiques de recherche et l’expertise méthodologique du Dr Panagiotis Kourtesis en cyberpsychologie, technologies immersives (VR/XR), interaction homme–technologie, vieillissement cognitif, perception et évaluation numérique.'
    },
    'res.disc.heading': { en: 'Research Themes by Discipline', el: 'Ερευνητικοί Άξονες ανά Επιστημονικό Πεδίο', fr: 'Thématiques de Recherche par Discipline' },
    'res.skills.heading': { en: 'Skills & Methodological Expertise', el: 'Τεχνικές Δεξιότητες & Μεθοδολογική Εξειδίκευση', fr: 'Compétences Techniques & Expertise Méthodologique' },
    'res.apis.eyebrow': { en: 'Open Infrastructure · 100% Free APIs', el: 'Ανοικτή Υποδομή · 100% Δωρεάν APIs', fr: 'Infrastructure Ouverte · APIs 100 % Gratuites' },
    'res.apis.heading': { en: 'Open-Science Data & Free API Integrations', el: 'Δεδομένα Ανοικτής Επιστήμης & Διασυνδέσεις Ανοικτών API', fr: 'Données en Science Ouverte & Intégrations d’APIs Gratuites' },
    'res.apis.sub': {
      en: 'This website is powered by structured JSON datasets synced via free, zero-cost open scholarly and developer APIs:',
      el: 'Αυτή η ιστοσελίδα τροφοδοτείται από δομημένα σύνολα δεδομένων JSON που συγχρονίζονται μέσω δωρεάν ανοικτών ακαδημαϊκών API:',
      fr: 'Ce site s’appuie sur des jeux de données JSON structurés synchronisés via des APIs académiques et logicielles gratuites et ouvertes :'
    },

    /* ---------------- Living Web CV Page (cv.html) ---------------- */
    'cv.print_btn': { en: '🖨 Print / Save as PDF', el: '🖨 Εκτύπωση / Αποθήκευση PDF', fr: '🖨 Imprimer / Enregistrer en PDF' },
    'cv.certs_btn': { en: '📜 Certificates (2)', el: '📜 Πιστοποιητικά (2)', fr: '📜 Certificats (2)' },
    'cv.tl_btn': { en: 'Timeline →', el: 'Χρονολόγιο →', fr: 'Chronologie →' },
    'cv.toc.heading': { en: 'CV Sections', el: 'Ενότητες Βιογραφικού', fr: 'Sections du CV' },
    'cv.search.placeholder': { en: 'Filter CV sections...', el: 'Φιλτράρισμα βιογραφικού...', fr: 'Filtrer le CV...' },
    'cv.sec.summary': { en: 'Executive Summary', el: 'Επιτελική Σύνοψη', fr: 'Synthèse Générale' },
    'cv.sec.metrics': { en: 'Live Bibliometric Indicators & Global Rankings', el: 'Ζωντανοί Βιβλιομετρικοί Δείκτες & Διεθνείς Κατατάξεις', fr: 'Indicateurs Bibliométriques en Direct & Classements Mondiaux' },
    'cv.sec.interests': { en: '1. Research Interests', el: '1. Ερευνητικά Ενδιαφέροντα', fr: '1. Thèmes de Recherche' },
    'cv.sec.education': { en: '2. Education & National Qualifications', el: '2. Εκπαίδευση & Εθνικές Πιστοποιήσεις', fr: '2. Formation & Qualifications Nationales' },
    'cv.sec.experience': { en: '3. Professional Experience', el: '3. Επαγγελματική & Ερευνητική Εμπειρία', fr: '3. Expérience Professionnelle' },
    'cv.sec.exp_acad': { en: '3.1 Academic & Research Experience', el: '3.1 Ακαδημαϊκή & Ερευνητική Εμπειρία', fr: '3.1 Expérience Académique & de Recherche' },
    'cv.sec.exp_clin': { en: '3.2 Clinical Experience', el: '3.2 Κλινική Εμπειρία', fr: '3.2 Expérience Clinique' },
    'cv.sec.teaching': { en: '4. Teaching Experience & Curriculum Development', el: '4. Διδακτική Εμπειρία & Ανάπτυξη Προγραμμάτων Σπουδών', fr: '4. Enseignement & Conception de Programmes' },
    'cv.sec.supervision': { en: "5. Doctoral Supervision & 6. Master's / Undergraduate Theses", el: '5. Επίβλεψη Διδακτορικών & 6. Μεταπτυχιακών / Πτυχιακών Εργασιών', fr: '5. Encadrement Doctoral & 6. Mémoires de Master / Licence' },
    'cv.sec.talks': { en: '7. Invited & Conference Presentations', el: '7. Προσκεκλημένες Ομιλίες & Παρουσιάσεις σε Συνέδρια', fr: '7. Conférences Invitées & Communications' },
    'cv.sec.editorial': { en: '9. Editorial Roles, Peer Review, Committees & Expert Panels', el: '9. Συντακτικές Επιτροπές, Κρίσεις Άρθρων & Ομάδες Εμπειρογνωμόνων', fr: '9. Comités Éditoriaux, Évaluation par les Pairs & Comités d’Experts' },
    'cv.sec.funding': { en: '10. Research Projects, Competitive Funding & Partnerships', el: '10. Ερευνητικά Έργα, Ανταγωνιστικές Χρηματοδοτήσεις & Συνεργασίες', fr: '10. Projets de Recherche, Financements Compétitifs & Partenariats' },
    'cv.sec.openscience': { en: '11. Open Research Tools, Datasets & Science Communication', el: '11. Ανοικτά Ερευνητικά Εργαλεία, Δεδομένα & Επικοινωνία της Επιστήμης', fr: '11. Outils Open-Source, Données Ouvertes & Médiation Scientifique' },
    'cv.sec.awards': { en: '12. Awards & Distinctions', el: '12. Βραβεία & Ακαδημαϊκές Διακρίσεις', fr: '12. Prix & Distinctions' },
    'cv.sec.memberships': { en: '13. Membership in Scientific Societies', el: '13. Μέλος Επιστημονικών Εταιρειών', fr: '13. Sociétés Savantes' }
  };

  function getLang() {
    const cur = document.documentElement.getAttribute('lang') || localStorage.getItem('pk_lang') || 'en';
    return SUPPORTED.includes(cur) ? cur : 'en';
  }

  function t(key, fallback) {
    const lang = getLang();
    const entry = DICT[key];
    if (entry && entry[lang] !== undefined) return entry[lang];
    if (entry && entry.en !== undefined) return entry.en;
    return fallback !== undefined ? fallback : key;
  }

  function tr(obj) {
    if (!obj || typeof obj !== 'object') return String(obj ?? '');
    const lang = getLang();
    return obj[lang] !== undefined ? obj[lang] : (obj.en !== undefined ? obj.en : '');
  }

  function applyDom(root) {
    const scope = root || document;
    scope.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n'), null);
      if (val !== null) el.textContent = val;
    });
    scope.querySelectorAll('[data-i18n-html]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-html'), null);
      if (val !== null) el.innerHTML = val;
    });
    scope.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-placeholder'), null);
      if (val !== null) el.setAttribute('placeholder', val);
    });
    scope.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const val = t(el.getAttribute('data-i18n-title'), null);
      if (val !== null) el.setAttribute('title', val);
    });
  }

  function setLang(nextLang) {
    if (!SUPPORTED.includes(nextLang)) return;
    localStorage.setItem('pk_lang', nextLang);
    document.documentElement.setAttribute('lang', nextLang);
    applyDom(document);
    window.dispatchEvent(new CustomEvent('pk:langchange', { detail: { lang: nextLang } }));
  }

  window.PK_I18N = {
    SUPPORTED,
    getLang,
    setLang,
    t,
    tr,
    applyDom,
    DICT
  };
})();
