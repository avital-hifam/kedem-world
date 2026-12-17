// All copy for kedem.world, Hebrew and English.
// Items marked DRAFT need Avital and Theo's confirmation (see README).

export const SCHOOL_URL = 'https://www.kdmjlm.org';
export const IVRI_URL = 'https://www.ivrifellows.com';
export const CONTACT_EMAIL = 'shalom@kdmjlm.org'; // DRAFT: switch to an @kedem.world address once it exists

// Page order is the order in the menu and on the home index.
export const VENTURES = ['school', 'upper', 'institute', 'ivri', 'learning', 'stage'];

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
      description: 'KDM is a firm of cultural builders in Jerusalem. With KDM Institute, its nonprofit arm, it builds schools, fellowships, research, and public programmes.',
    },
    home: {
      kicker: 'Jerusalem',
      title: ['Cultural', 'builders.'],
      lead: 'KDM is Theo Landau and Avital Schreiber Levy’s firm. We build institutions of real calibre, in Israel and for the world: schools, fellowships, public programmes, and the ideas behind them.',
      arms: {
        title: 'Two arms, one name',
        list: [
          { name: 'KDM', tag: 'The firm', body: 'Hired to build. Schools, conferences, fellowships, and programmes for governments and institutions, from the first idea to opening day.', cta: ['Work with us', '#contact'] },
          { name: 'KDM Institute', tag: 'The nonprofit', body: 'Carries the mission: research, building new schools, fellowships, and scholarships.', cta: ['About the Institute', 'institute/'] },
        ],
      },
      indexTitle: 'The work',
      featureKicker: 'Bamat HaUma · ICC Jerusalem',
      peopleKicker: 'Who we are',
      peopleTitle: 'Theo Landau and Avital Schreiber Levy',
      peopleBody: 'KDM is the shared project of an education entrepreneur and a brand builder, both raised between London and Jerusalem, both convinced that Israel is ready for institutions that take ideas seriously.',
      peopleCta: 'Meet them',
    },
    ventures: {
      school: {
        short: 'Kedem School',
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
      upper: {
        short: 'Middle & High School',
        tag: 'Planned',
        title: 'A middle school and a high school',
        lead: 'The school grows with its children.',
        body: [
          'Kedem opens as an elementary school, and a middle school and a high school are planned to follow, so that a child can go all the way from gan to graduation in one place.',
          'The plans are being drawn up now. Families of the elementary school will be the first to hear.',
        ],
        facts: [['Status', 'Planned']],
        link: ['Follow the school', SCHOOL_URL],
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
        tag: 'Public programme · ICC Jerusalem',
        title: 'Bamat HaUma',
        lead: 'The stage of the nation, at Binyanei HaUma: big ideas, live, in Jerusalem.',
        body: [
          'Bamat HaUma is the public programme of the ICC Jerusalem (Binyanei HaUma). KDM runs its programming as consultants to the ICC: we choose the speakers, shape the conversations, and bring Jerusalem audiences face to face with the thinkers shaping the debate about Israel and the West.',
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
      description: 'KDM היא חברה של בוני תרבות בירושלים. יחד עם מכון KDM, הזרוע ללא מטרות רווח, היא בונה בתי ספר, תוכניות עמיתים, מחקר ותוכניות ציבוריות.',
    },
    home: {
      kicker: 'ירושלים',
      title: ['בוני', 'תרבות.'],
      lead: 'KDM היא החברה של תיאו לנדאו ואביטל שרייבר לוי. אנחנו בונים מוסדות ברמה הגבוהה ביותר, בישראל ובשביל העולם: בתי ספר, תוכניות עמיתים, תוכניות ציבוריות והרעיונות שמאחוריהם.',
      arms: {
        title: 'שתי זרועות, שם אחד',
        list: [
          { name: 'KDM', tag: 'החברה', body: 'שוכרים אותנו כדי לבנות: בתי ספר, כנסים, תוכניות עמיתים ותוכניות לממשלות ולמוסדות, מהרעיון הראשון ועד יום הפתיחה.', cta: ['לעבוד איתנו', '#contact'] },
          { name: 'מכון KDM', tag: 'ללא מטרות רווח', body: 'נושא את השליחות: מחקר, הקמת בתי ספר חדשים, תוכניות עמיתים ומלגות.', cta: ['על המכון', 'institute/'] },
        ],
      },
      indexTitle: 'מה אנחנו עושים',
      featureKicker: 'במת האומה · בנייני האומה',
      peopleKicker: 'מי אנחנו',
      peopleTitle: 'תיאו לנדאו ואביטל שרייבר לוי',
      peopleBody: 'KDM הוא הפרויקט המשותף של יזם חינוכי ושל בונת מותגים. שניהם גדלו בין לונדון לירושלים, ושניהם בטוחים שישראל בשלה למוסדות שמתייחסים לרעיונות ברצינות.',
      peopleCta: 'להכיר אותם',
    },
    ventures: {
      school: {
        short: 'בית הספר קדם',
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
      upper: {
        short: 'חטיבה ותיכון',
        tag: 'בתכנון',
        title: 'חטיבת ביניים ותיכון',
        lead: 'בית הספר גדל יחד עם הילדים.',
        body: [
          'קדם נפתח כבית ספר יסודי, ובהמשך מתוכננות חטיבת ביניים ותיכון, כך שילד יוכל ללמוד אצלנו מגן חובה ועד סוף י״ב.',
          'התוכניות נכתבות עכשיו, והמשפחות של בית הספר היסודי ישמעו עליהן ראשונות.',
        ],
        facts: [['סטטוס', 'בתכנון']],
        link: ['לאתר בית הספר', SCHOOL_URL],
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
