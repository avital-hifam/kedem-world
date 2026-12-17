// All copy for kedem.world, Hebrew and English.
// Items marked DRAFT need Avital and Theo's confirmation (see README).

export const SCHOOL_URL = 'https://www.kdmjlm.org';
export const IVRI_URL = 'https://www.ivrifellows.com';
export const ARC_URL = 'https://www.arcforum.com';
export const EMAILS = [['Theo Landau', 'תיאו לנדאו', 'theo@kedem.world'], ['Avital Schreiber Levy', 'אביטל שרייבר לוי', 'avital@kedem.world']];
export const CONTACT_EMAIL = EMAILS.map((e) => e[2]).join(','); // one button writes to both

// Page order is the order in the menu and on the home index.
export const VENTURES = ['school', 'ivri', 'toldot', 'arc', 'stage', 'institute', 'learning'];

// The portfolio on the home page, in order. img: a picture in public/img/work/; logo: a mark in public/img/logos/;
// a project with no img gets a typographic plate until its photograph arrives.
export const WORK = [
  { key: 'school', img: '/img/work/school.webp', logo: '/img/logos/kedem.svg', url: SCHOOL_URL },
  { key: 'ivri', img: '/img/work/ivri.webp', logo: '/img/logos/ivri.png', url: IVRI_URL },
  { key: 'toldot', img: '/img/work/toldot.svg' },
  { key: 'arc', img: '/img/work/arc.webp', url: ARC_URL, pos: '50% 30%' }, // placeholder: the ARC Conference 2026 hall; swap for the KDM pavilion once it exists
  { key: 'stage', img: '/img/work/stage.webp', pos: '50% 62%' }, // Kisin and Adiri at Binyanei HaUma, 3 Dec 2026
];

export const COPY = {
  en: {
    dir: 'ltr',
    lang: 'en',
    other: 'he',
    otherLabel: 'עברית',
    brand: 'KDM',
    brandSub: 'Kedem · Jerusalem',
    nav: { home: 'Home', work: 'The work', people: 'People', contact: 'Contact', stage: 'Bamat HaUma' },
    meta: {
      title: 'KDM · Kedem',
      description: 'KDM is a firm of cultural builders in Jerusalem. Ancient wisdom, future building: schools, fellowships, research, and stages for serious ideas.',
    },
    home: {
      kicker: 'KDM · Cultural builders · Jerusalem',
      title: ['Ancient wisdom.', 'Future building.'],
      epigraph: ['חַדֵּשׁ יָמֵינוּ כְּקֶדֶם', 'Renew our days as of old. Lamentations 5:21'],
      manifesto: {
        kicker: 'What we believe',
        open: 'Israel has built a state, an army, and an economy the world envies. The next task is culture.',
        body: [
          'Kedem is Hebrew for what came first, and its root points forward. That is the whole idea. We take the oldest and best of Jewish and Western civilization and build with it: schools that teach the great books, fellowships that form leaders, research that looks a generation ahead, and stages for serious ideas.',
          'We are cultural builders. We work for governments, institutions, and the public, and we hold ourselves to one standard: how we work is the brand. High-end, well made, and built to last.',
        ],
        creed: 'Jewish. Zionist. Worldly. Centrist. Builders.',
      },
      work: { kicker: 'The work', title: 'What we are building', all: 'More', visit: 'Visit' },
      arms: {
        title: 'Two arms, one name',
        list: [
          { name: 'KDM', tag: 'The firm', body: 'Hired to build. Schools, conferences, fellowships, and programs for governments and institutions, from the first idea to opening day.', cta: ['Work with us', '#contact'] },
          { name: 'KDM Institute', tag: 'The nonprofit', body: 'Carries the mission: research, building new schools, fellowships, and scholarships.', cta: ['About the Institute', 'institute/'] },
        ],
      },
      peopleKicker: 'Who we are',
      peopleTitle: 'Theo Landau and Avital Schreiber Levy',
      peopleBody: 'KDM is the shared project of an education entrepreneur and a brand builder, both raised between London and Jerusalem, both convinced that Israel is ready for institutions that take ideas seriously.',
      peopleCta: 'Meet them',
    },
    ventures: {
      school: {
        short: 'Kedem School',
        role: 'Founded by KDM · Opening September 2027',
        tag: 'Elementary · Opening September 2027',
        title: 'Kedem School',
        lead: 'Israel’s only Jewish classical school: a Mamad Torani elementary school in Jerusalem.',
        body: [
          'Kedem joins deep Torah learning with the best of classical education: languages from the first years, the great books, logic and proofs-based mathematics, poetry and music, and character first.',
          'Gan hova, grade 1, and grade 2 open in September 2027, in the Talbiyeh–Katamon area of Jerusalem. Registration opens on 1 January 2027.',
        ],
        facts: [['Opens', 'September 2027'], ['Grades', 'Gan hova, 1, and 2'], ['Where', 'Talbiyeh–Katamon, Jerusalem']],
        note: 'Kedem is being established, subject to final approval by the Ministry of Education.',
        link: ['Visit the school’s site', SCHOOL_URL],
      },
      toldot: {
        short: 'Toldot',
        role: 'KDM Institute · Research · Working name',
        tag: 'Research · Working name',
        title: 'Toldot',
        lead: 'Research and policy on family and demography: what keeps Israel young, and what it will take to keep it that way.',
        body: [
          'Israel is the one developed country where families still choose to grow. Toldot studies why, and works on the policy, the culture, and the institutions that will keep it so.',
          'Toldot is a working name. The project is in its early stages at KDM Institute.',
        ],
        facts: [['Arm', 'KDM Institute'], ['Field', 'Family and demography'], ['Status', 'In development']],
      },
      arc: {
        short: 'ARC',
        role: 'Partner · A KDM pavilion, in the making',
        tag: 'Partner · Alliance for Responsible Citizenship',
        title: 'KDM at ARC',
        lead: 'KDM is building a pavilion for ARC, the Alliance for Responsible Citizenship, to bring Israel’s builders into the conversation about the future of the West.',
        body: [
          'ARC gathers thinkers, leaders, and builders from across the world to make the case for a confident, responsible West. KDM is designing a pavilion to bring Israel into that room and show an Israel worth loving.',
        ],
        facts: [['Event', 'ARC, Alliance for Responsible Citizenship'], ['Our role', 'A KDM pavilion'], ['Status', 'In the making']],
        link: ['Visit ARC', ARC_URL],
      },
      institute: {
        short: 'KDM Institute',
        tag: 'Nonprofit · Research, schools, fellowships',
        title: 'KDM Institute',
        lead: 'KDM’s nonprofit arm, for the work that serves the public: research, new schools, and fellowships.',
        body: [
          'The Institute carries the mission. It researches the questions Israeli education and society need answered, builds new schools such as Kedem, and runs fellowships for the people who will lead them.',
          'Its own site is on the way. If you’d like to support the Institute or take part in its work, write to us.',
        ],
        facts: [['Arm', 'Nonprofit'], ['Work', 'Research, schools, fellowships, scholarships']],
      },
      ivri: {
        short: 'Ivri',
        role: 'Partner · Fellowship',
        tag: 'Fellowship',
        title: 'Ivri',
        lead: 'A fellowship in Hebrew identity and leadership for Israeli entrepreneurs.',
        body: [
          'Ivri brings together Israeli entrepreneurs to study the sources of Hebrew and Jewish identity, and to ask what they mean for the companies and the country they are building.',
          'The fellowship is founded and directed by Theo Landau.',
        ],
        facts: [['For', 'Israeli entrepreneurs'], ['Director', 'Theo Landau']],
        link: ['Visit Ivri', IVRI_URL],
      },
      learning: {
        short: 'Adult Learning',
        tag: 'Study · Talks · Evenings',
        title: 'Learning for grown-ups',
        lead: 'Study sessions, talks, and evenings for adults who never stopped learning.',
        body: [
          'Parents ask us for the same education we are building for their children. So we teach it: text study, the great books, and conversations on education, culture, and the Jewish story.',
          'Sessions are announced to our mailing list first.',
        ],
        facts: [['Format', 'Study sessions, talks, and evenings'], ['Where', 'Jerusalem']],
      },
      stage: {
        short: 'Bamat HaUma',
        role: 'Programmed by KDM · ICC Jerusalem',
        plateLead: 'Big ideas, live, at Binyanei HaUma. Most recently: Konstantin Kisin in conversation with Yonatan Adiri.',
        tag: 'Public program · ICC Jerusalem',
        title: 'Bamat HaUma',
        lead: 'The stage of the nation, at Binyanei HaUma: big ideas, live, in Jerusalem.',
        body: [
          'Bamat HaUma is the public program of the ICC Jerusalem (Binyanei HaUma). KDM runs its programming as consultants to the ICC: we choose the speakers, shape the conversations, and bring Jerusalem audiences face to face with the thinkers shaping the debate about Israel and the West.',
        ],
        facts: [['Venue', 'ICC Jerusalem (Binyanei HaUma)'], ['Our role', 'Programming']],
        eventsTitle: 'Past events',
      },
    },
    events: [
      {
        date: '3 December 2026',
        title: 'Konstantin Kisin',
        sub: 'Where Do We Go From Here?',
        body: 'Konstantin Kisin, the Soviet-born British satirist, author, and social commentator, in conversation with entrepreneur Yonatan Adiri, on AI, the challenges facing Western society, and Israel’s place in a changing world. His first appearance in Israel. In English.',
        place: 'Bamat HaUma · ICC Jerusalem',
      },
    ],
    people: {
      kicker: 'People',
      title: 'Who is building KDM',
      list: [
        {
          name: 'Theo Landau',
          role: 'Founder', // DRAFT
          bio: 'A Jerusalem education entrepreneur. Founder of Tohu Academy, a boarding school for high-potential young people from Israel’s geographic and social periphery; a co-founder of the Amichai elementary school in Tel Aviv; founder of Moonshots, a studio for educational consulting and entrepreneurship; and founder and director of Ivri, a fellowship in Hebrew identity and leadership for Israeli entrepreneurs. Previously an educator in south Tel Aviv’s Shapira neighborhood and a Jewish Agency shaliach in London. MA in educational leadership, Harvard. Made aliyah from London in 1997 and lives in Jerusalem with his family.',
        },
        {
          name: 'Avital Schreiber Levy',
          role: 'Founder', // DRAFT
          bio: 'Born in London, raised in Israel, and spent eight years in the US. After Pelech, Military Intelligence, and Bezalel (visual communication, with honors), Avital worked in branding and strategy for several years, then retrained as a parenting and marriage coach. She founded Hi Fam in 2014 and has since coached thousands of parents around the world, led retreats in Costa Rica, and spoken on stages from Abu Dhabi to California. Author of Reclaim Play. Mother of five.',
        },
      ],
    },
    contact: {
      kicker: 'Contact',
      title: 'Write to us.',
      body: 'To hire KDM, to support the Institute, or for anything else.',
      cta: 'Send an email',
    },
    footer: { line: 'KDM · Kedem · Jerusalem', school: 'Kedem School' },
    misc: { more: 'Read more', back: 'All of KDM', next: 'Next' },
  },

  he: {
    dir: 'rtl',
    lang: 'he',
    other: 'en',
    otherLabel: 'English',
    brand: 'KDM',
    brandSub: 'קדם · ירושלים',
    nav: { home: 'בית', work: 'מה אנחנו עושים', people: 'מי אנחנו', contact: 'צרו קשר', stage: 'במת האומה' },
    meta: {
      title: 'KDM · קדם',
      description: 'KDM היא חברה של בוני תרבות בירושלים: בתי ספר, תוכניות עמיתים, מחקר ובמות לרעיונות רציניים, מתוך החוכמה העתיקה ובשביל העתיד.',
    },
    home: {
      kicker: 'KDM · בוני תרבות · ירושלים',
      title: ['חוכמה עתיקה', 'שבונה את העתיד.'],
      epigraph: ['חַדֵּשׁ יָמֵינוּ כְּקֶדֶם', 'איכה ה, כא'],
      manifesto: {
        kicker: 'במה אנחנו מאמינים',
        open: 'ישראל בנתה מדינה, צבא וכלכלה שהעולם מקנא בהם. המשימה הבאה היא תרבות.',
        body: [
          '״קדם״ הוא מה שהיה ראשון, ומאותו שורש באה גם ה״קדימה״. זה כל הרעיון. אנחנו לוקחים את המיטב של הציוויליזציה היהודית והמערבית ובונים איתו: בתי ספר שמלמדים את ספרי המופת, תוכניות שמצמיחות מנהיגים, מחקר שמסתכל דור קדימה ובמות לרעיונות רציניים.',
          'אנחנו בוני תרבות. אנחנו עובדים עם ממשלות, עם מוסדות ועם הציבור הרחב, ומחזיקים בסטנדרט אחד: הדרך שבה אנחנו עובדים היא המותג. עבודה ברמה הגבוהה ביותר, עשויה היטב ובנויה להחזיק מעמד.',
        ],
        creed: 'יהודים וציונים, פתוחים לעולם ומחוברים למרכז, ובעיקר בונים.',
      },
      work: { kicker: 'העבודה', title: 'מה אנחנו בונים', all: 'להמשך', visit: 'לאתר' },
      arms: {
        title: 'שתי זרועות, שם אחד',
        list: [
          { name: 'KDM', tag: 'החברה', body: 'שוכרים אותנו כדי לבנות: בתי ספר, כנסים, תוכניות עמיתים ותוכניות לממשלות ולמוסדות, מהרעיון הראשון ועד יום הפתיחה.', cta: ['לעבוד איתנו', '#contact'] },
          { name: 'מכון KDM', tag: 'ללא מטרות רווח', body: 'נושא את השליחות: מחקר, הקמת בתי ספר חדשים, תוכניות עמיתים ומלגות.', cta: ['על המכון', 'institute/'] },
        ],
      },
      peopleKicker: 'מי אנחנו',
      peopleTitle: 'תיאו לנדאו ואביטל שרייבר לוי',
      peopleBody: 'KDM הוא הפרויקט המשותף של יזם חינוכי ושל בונת מותגים. שניהם גדלו בין לונדון לירושלים, ושניהם בטוחים שישראל בשלה למוסדות שמתייחסים לרעיונות ברצינות.',
      peopleCta: 'להכיר אותם',
    },
    ventures: {
      school: {
        short: 'בית הספר קדם',
        role: 'הוקם בידי KDM · נפתח בספטמבר 2027',
        tag: 'יסודי · נפתח בספטמבר 2027',
        title: 'בית הספר קדם',
        lead: 'בית הספר היהודי הקלאסי היחיד בישראל: בית ספר יסודי ממ״ד תורני בירושלים.',
        body: [
          'קדם מחבר בין לימוד תורה מעמיק למיטב החינוך הקלאסי: שפות כבר מהשנים הראשונות, ספרי המופת, לוגיקה ומתמטיקה שבנויה על הוכחות, שירה ומוזיקה, ומידות טובות לפני הכול.',
          'גן חובה, כיתה א׳ וכיתה ב׳ נפתחים בספטמבר 2027, באזור טלביה–קטמון בירושלים. ההרשמה נפתחת ב־1 בינואר 2027.',
        ],
        facts: [['נפתח', 'ספטמבר 2027'], ['כיתות', 'גן חובה, א׳ ו־ב׳'], ['איפה', 'טלביה–קטמון, ירושלים']],
        note: 'בית הספר בהקמה, בכפוף לאישור סופי של משרד החינוך.',
        link: ['לאתר בית הספר', SCHOOL_URL],
      },
      toldot: {
        short: 'תולדות',
        role: 'מכון KDM · מחקר · שם זמני',
        tag: 'מחקר · שם זמני',
        title: 'תולדות',
        lead: 'מחקר ומדיניות על משפחה ודמוגרפיה: מה שומר על ישראל צעירה, ומה יידרש כדי שתישאר כזו.',
        body: [
          'ישראל היא המדינה המפותחת היחידה שבה משפחות עדיין בוחרות לגדול. תולדות חוקר למה, ועובד על המדיניות, התרבות והמוסדות שישמרו על זה.',
          '״תולדות״ הוא שם זמני. הפרויקט נמצא בשלביו הראשונים במכון KDM.',
        ],
        facts: [['זרוע', 'מכון KDM'], ['תחום', 'משפחה ודמוגרפיה'], ['סטטוס', 'בפיתוח']],
      },
      arc: {
        short: 'ARC',
        role: 'שותפות · ביתן של KDM, בהכנה',
        tag: 'שותפות · Alliance for Responsible Citizenship',
        title: 'KDM ב־ARC',
        lead: 'KDM בונה ביתן לכנס ARC של Alliance for Responsible Citizenship, כדי להכניס את הבונים של ישראל לשיחה על עתיד המערב.',
        body: [
          'ARC מכנס הוגים, מנהיגים ובונים מכל העולם סביב מערב בטוח בעצמו ואחראי. KDM מתכננת ביתן שיביא את ישראל לחדר הזה ויראה ישראל שאפשר לאהוב.',
        ],
        facts: [['כנס', 'ARC, Alliance for Responsible Citizenship'], ['התפקיד שלנו', 'ביתן של KDM'], ['סטטוס', 'בהכנה']],
        link: ['לאתר ARC', ARC_URL],
      },
      institute: {
        short: 'מכון KDM',
        tag: 'ללא מטרות רווח · מחקר, בתי ספר, תוכניות עמיתים',
        title: 'מכון KDM',
        lead: 'הזרוע של KDM ללא מטרות רווח, לעבודה שמשרתת את הציבור: מחקר, בתי ספר חדשים ותוכניות עמיתים.',
        body: [
          'המכון נושא את השליחות. הוא חוקר את השאלות שהחינוך והחברה בישראל צריכים לענות עליהן, מקים בתי ספר חדשים כמו קדם ומפעיל תוכניות עמיתים לאנשים שיובילו אותם.',
          'אתר משלו בדרך. רוצים לתמוך במכון או לקחת חלק בעבודה שלו? כתבו לנו.',
        ],
        facts: [['זרוע', 'ללא מטרות רווח'], ['תחומים', 'מחקר, בתי ספר, תוכניות עמיתים, מלגות']],
      },
      ivri: {
        short: 'עברי',
        role: 'שותפות · תוכנית עמיתים',
        tag: 'תוכנית עמיתים',
        title: 'עברי',
        lead: 'תוכנית עמיתים לזהות עברית ומנהיגות ליזמים ישראלים.',
        body: [
          'עברי מפגישה יזמים ישראלים ללימוד של מקורות הזהות העברית והיהודית, ולשאלה מה הם אומרים על החברות ועל המדינה שהם בונים.',
          'את התוכנית הקים ומנהל תיאו לנדאו.',
        ],
        facts: [['למי', 'יזמים ישראלים'], ['מנהל', 'תיאו לנדאו']],
        link: ['לאתר עברי', IVRI_URL],
      },
      learning: {
        short: 'לימוד למבוגרים',
        tag: 'לימוד · הרצאות · ערבים',
        title: 'לימוד למבוגרים',
        lead: 'שיעורים, הרצאות וערבים למבוגרים שלא הפסיקו ללמוד.',
        body: [
          'הורים מבקשים מאיתנו את אותו חינוך שאנחנו בונים לילדים שלהם, אז אנחנו מלמדים אותו: לימוד טקסטים, ספרי המופת ושיחות על חינוך, על תרבות ועל הסיפור היהודי.',
          'המפגשים מתפרסמים קודם כול לרשימת התפוצה שלנו.',
        ],
        facts: [['מה', 'שיעורים, הרצאות וערבים'], ['איפה', 'ירושלים']],
      },
      stage: {
        short: 'במת האומה',
        role: 'התוכן בניהול KDM · בנייני האומה',
        plateLead: 'רעיונות גדולים, על הבמה, בבנייני האומה. לאחרונה: קונסטנטין קיסין בשיחה עם יונתן אדירי.',
        tag: 'תוכנית ציבורית · בנייני האומה',
        title: 'במת האומה',
        lead: 'רעיונות גדולים, על הבמה, בבנייני האומה בירושלים.',
        body: [
          'במת האומה היא התוכנית הציבורית של בנייני האומה בירושלים. KDM מנהלת את התוכן שלה כיועצת לבנייני האומה: אנחנו בוחרים את הדוברים, בונים את השיחות ומביאים לקהל הירושלמי את ההוגים שמובילים היום את הדיון על ישראל ועל המערב.',
        ],
        facts: [['איפה', 'בנייני האומה, ירושלים'], ['התפקיד שלנו', 'ניהול התוכן']],
        eventsTitle: 'אירועים שהיו',
      },
    },
    events: [
      {
        date: '3 בדצמבר 2026',
        title: 'קונסטנטין קיסין',
        sub: 'Where Do We Go From Here?',
        body: 'קונסטנטין קיסין, סאטיריקן, סופר ופרשן בריטי יליד ברית המועצות, בשיחה עם היזם יונתן אדירי על בינה מלאכותית, על האתגרים של החברה המערבית ועל מקומה של ישראל בעולם משתנה. ההופעה הראשונה שלו בישראל. באנגלית.',
        place: 'במת האומה · בנייני האומה',
      },
    ],
    people: {
      kicker: 'מי אנחנו',
      title: 'מי בונה את KDM',
      list: [
        {
          name: 'תיאו לנדאו',
          role: 'מייסד',
          bio: 'יזם חינוכי ירושלמי. מייסד אקדמיית תוהו, פנימייה לנוער בעל פוטנציאל גבוה מהפריפריה הגיאוגרפית והחברתית של ישראל; ממייסדי בית הספר היסודי ׳עמיחי׳ בתל אביב; מייסד Moonshots, סטודיו לייעוץ וליזמות חינוכית; ומייסד ומנהל של ״עברי״, תוכנית עמיתים לזהות עברית ומנהיגות ליזמים ישראלים. בעבר מחנך בשכונת שפירא בדרום תל אביב ושליח הסוכנות היהודית בלונדון. בוגר תואר שני במנהיגות חינוכית מאוניברסיטת הרווארד. עלה מלונדון ב־1997, ומתגורר בירושלים עם משפחתו.',
        },
        {
          name: 'אביטל שרייבר לוי',
          role: 'מייסדת',
          bio: 'נולדה בלונדון, גדלה בישראל וחיה שמונה שנים בארצות הברית. אחרי פלך, אמ״ן ובצלאל (תקשורת חזותית, בהצטיינות) עבדה כמה שנים במיתוג ובאסטרטגיה, ואז עשתה הסבה לאימון הורים וזוגיות. ב־2014 הקימה את Hi\u00a0Fam, ומאז ליוותה אלפי הורים ברחבי העולם, הובילה ריטריטים בקוסטה ריקה והרצתה על במות מאבו דאבי ועד קליפורניה. כתבה את Reclaim Play. אמא לחמישה.',
        },
      ],
    },
    contact: {
      kicker: 'צרו קשר',
      title: 'כתבו לנו.',
      body: 'כדי לעבוד איתנו, לתמוך במכון או לכל דבר אחר.',
      cta: 'שלחו מייל',
    },
    footer: { line: 'KDM · קדם · ירושלים', school: 'בית הספר קדם' },
    misc: { more: 'להמשך', back: 'כל KDM', next: 'הבא' },
  },
};
