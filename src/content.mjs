// All copy for kedem.world, Hebrew and English, side by side.
// Built to the KDM Sculpture brand (handoff of 18 Dec 2026). Items marked DRAFT need Avital and Theo's confirmation (see README).

export const SITE = 'https://www.kedem.world';
export const SCHOOL_URL = 'https://www.kdmjlm.org';
export const IVRI_URL = 'https://www.ivrifellows.com';
export const ARC_URL = 'https://www.arcforum.com';
export const EMAILS = [['Theo Landau', 'תיאו לנדאו', 'theo@kedem.world'], ['Avital Schreiber Levy', 'אביטל שרייבר לוי', 'avital@kedem.world']];
export const CONTACT_EMAIL = EMAILS.map((e) => e[2]).join(','); // one button writes to both

// Every page about a piece of the work. slug = its address (/en/<slug>/).
// PORTFOLIO is the four on home and /work; ALSO is listed under "Also at KDM".
export const PORTFOLIO = ['school', 'ivri', 'two', 'bama'];
export const ALSO = ['institute', 'arc', 'learning'];
export const VENTURES = [...PORTFOLIO, ...ALSO];
export const SLUG = { school: 'school', ivri: 'ivri', two: '2pt1', bama: 'bama', institute: 'institute', arc: 'arc', learning: 'learning' };

// Each institution keeps its own visual field (never KDM's colours on an established venture).
// kind: school = its emblem + Hebrew wordmark on its own blue; ivri = its mark on its pale teal;
// word = a neutral word-only placeholder until the venture's own identity arrives.
// photo: a real photograph shown on the venture's own page, under the field.
export const FIELDS = {
  school: { kind: 'school', url: SCHOOL_URL, photo: { src: '/img/work/school.webp', w: 1600, h: 1200, pos: '50% 40%' } },
  ivri: { kind: 'ivri', url: IVRI_URL },
  two: { kind: 'word', tone: 'stone', word: ['2.1', '2.1'] },
  bama: { kind: 'word', tone: 'ink', word: ['Stage of the Nation', 'במת האומה'], photo: { src: '/img/work/stage.webp', w: 1600, h: 1200, pos: '50% 62%' } },
  institute: { kind: 'word', tone: 'stone', word: ['KDM Institute', 'מכון KDM'] },
  arc: { kind: 'word', tone: 'stone', word: ['ARC', 'ARC'], url: ARC_URL, photo: { src: '/img/work/arc.webp', w: 1422, h: 1067, pos: '50% 30%' } },
  learning: { kind: 'word', tone: 'stone', word: ['Adult learning', 'לימוד למבוגרים'] },
};

export const COPY = {
  en: {
    dir: 'ltr',
    lang: 'en',
    other: 'he',
    otherLabel: 'עברית',
    otherAria: 'Read this page in Hebrew',
    brandAlt: 'KDM · קדם, home',
    brandSub: 'Kedem · Jerusalem',
    skip: 'Skip to content',
    menu: 'Menu',
    close: 'Close',
    nav: { work: 'The work', ideas: 'Ideas', people: 'People', contact: 'Contact' },
    meta: {
      title: 'KDM · Ancient wisdom. Future builders.',
      description: 'KDM (Kedem) builds institutions that form people across a whole life: schools, fellowships for young leaders, public stages for ideas, and work on what enables families to grow. Jerusalem.',
    },
    tagline: ['Ancient wisdom.', 'Future builders.'],
    home: {
      kicker: 'Cultural builders · Jerusalem',
      note: 'KDM builds schools, fellowships, and public stages in Jerusalem.',
      introLabel: 'KDM · Kedem',
      about: 'Who we are',
      pfTitle: ['What', 'we build.'],
      pfIntro: 'Institutions that form people across a whole life. Each keeps its own name and its own look. KDM builds them, or builds with them.',
      devLabel: 'In development',
      alsoLabel: 'Also at KDM',
      manifestoLabel: 'What we believe',
      photoCap: 'An open house for Kedem School, Jerusalem, autumn 2026.',
      photoAlt: 'Parents in conversation with the Kedem team at an open house in a Jerusalem living room',
      intro: 'We build institutions that form people across a whole life: schools, fellowships for young leaders, public stages for ideas, and work on what enables families to grow.',
      cta: 'Explore the work',
      figAlt: 'A limestone building in Mediterranean light',
      figCap: 'Art direction reference',
      workTitle: 'What we build.',
      workLead: 'Distinct institutions, one commitment to building culture.',
      workAll: 'View the portfolio',
      creed: 'Jewish. Zionist. Worldly. Centrist. Builders.',
      creedOpen: 'Israel has built a state, an army, and an economy the world envies. The next task is culture.', // DRAFT
      creedBody: 'Kedem is Hebrew for what came first, and its root points forward. We take the oldest and best of Jewish and Western civilization and build with it, to one standard: everything that bears the name should feel built, not branded.', // DRAFT
      ideasTitle: 'Ideas.',
      hero: {
        kicker: 'Ancient wisdom. Future builders.',
        title: ['We build', 'cultural institutions.'],
        lede: 'KDM is an independent firm in Jerusalem. We found schools, fellowships, and public stages, and we build them with partners. Our nonprofit, KDM Institute, carries the research and the public work.',
        cta: 'See the work',
        cta2: 'Build with us',
      },
      workLabel: 'The work',
      workAllLink: 'All of the work',
      indexDev: 'In development',
      stageCap: 'Konstantin Kisin in conversation with Yonatan Adiri, Binyanei HaUma, Jerusalem, 3 December 2026. Documentary photograph.',
      schoolCap: 'Reading the Greek myths. Documentary photograph, Jerusalem.',
      founders: {
        label: 'The founders',
        title: 'Who builds KDM.',
        story: 'KDM began with a school. In 2026 Theo Landau and Avital Schreiber Levy set out to found Kedem, a Jewish classical school in Jerusalem. The work showed them how much more needed building: fellowships for young leaders, public stages for serious argument, learning for adults. KDM is the firm they founded to build it.',
        more: 'More about the founders',
        people: [
          { key: 'theo', name: 'Theo Landau', role: 'Founder', short: 'Has spent his career founding schools and programs: Tohu Academy, the Amichai school in Tel Aviv, Moonshots, and IVRI Fellows. MA in educational leadership, Harvard.', alt: 'Theo Landau' },
          { key: 'avital', name: 'Avital Schreiber Levy', role: 'Founder', short: 'A Bezalel-trained designer and strategist. She founded Hi Fam in 2014 and has since worked with thousands of parents around the world. Author of Reclaim Play.', alt: 'Avital Schreiber Levy' },
        ],
      },
    },
    work: {
      title: 'The work.',
      lead: 'Four undertakings. Distinct institutions, connected by a commitment to building culture across a whole life.',
      alsoTitle: 'Also at KDM',
      armsTitle: 'Two arms, one name',
      arms: [
        { name: 'KDM', tag: 'The firm', body: 'Hired to build. Schools, conferences, fellowships, and programs for governments and institutions, from the first idea to opening day.', cta: ['Work with us', 'contact'] },
        { name: 'KDM Institute', tag: 'The nonprofit', body: 'Carries the mission: research, building new schools, fellowships, and scholarships.', cta: ['About the Institute', 'institute'] },
      ],
      more: 'Read more',
    },
    ventures: {
      school: {
        name: 'Kedem School',
        relation: 'Founded by KDM',
        say: 'Israel’s only Jewish classical school.',
        short: ['Mamad Torani elementary', 'Gan hova, grade 1, grade 2', 'Opening September 2027', 'Talbiyeh–Katamon, Jerusalem'],
        photoCap: 'Reading the Greek myths, Jerusalem.',
        badge: 'Kedem School emblem',
        line: 'Jewish classical education in Jerusalem.',
        fieldAlt: 'The Kedem School emblem and Hebrew wordmark',
        tag: 'Elementary · Opening September 2027',
        lead: 'Israel’s only Jewish classical school: a Mamad Torani elementary school in Jerusalem.',
        body: [
          'Kedem joins deep Torah learning with the best of classical education: languages from the first years, the great books, logic and proofs-based mathematics, poetry and music, and character first.',
          'Gan hova, grade 1, and grade 2 open in September 2027, in the Talbiyeh–Katamon area of Jerusalem. Registration opens on 1 January 2027.',
        ],
        facts: [['Opens', 'September 2027'], ['Grades', 'Gan hova, 1, and 2'], ['Where', 'Talbiyeh–Katamon, Jerusalem']],
        note: 'Kedem is being established, subject to final approval by the Ministry of Education.',
        photoAlt: 'A boy reading D’Aulaires’ Book of Greek Myths',
        link: 'Visit kdmjlm.org',
      },
      ivri: {
        name: 'IVRI Fellows',
        relation: 'Partner · Fellowship',
        line: 'A six-month fellowship for Israel’s next generation of builders.',
        lines: ['Israel turns one hundred in 2048.', 'The people who will shape it are being formed now.', 'IVRI is a fellowship for a few of them.'],
        short: ['Six months', 'Four sources', 'By nomination only'],
        fieldAlt: 'The IVRI mark, with the verse עַתָּה קֻמוּ וְעִבְרוּ',
        fieldCap: 'Ivri’s own mark and colours.',
        tag: 'Fellowship',
        lead: 'A six-month formation program for Israel’s next generation of builders.',
        body: [
          'IVRI reads four sources together: the Jewish canon, Western classical thought, Zionist thought, and Israeli high tech as living Zionism. Six months, one compass.',
          'Fellows join by nomination only. The fellowship is founded and directed by Theo Landau.',
        ],
        facts: [['Length', 'Six months'], ['Sources', 'Four'], ['Joining', 'By nomination only'], ['Director', 'Theo Landau']],
        link: 'Visit ivrifellows.com',
      },
      two: {
        name: '2.1',
        relation: 'KDM initiative · Identity in development',
        meta: 'A KDM Institute initiative · identity in development',
        line: 'Demography, families, and generational continuity.',
        tag: 'Research · Identity in development',
        lead: 'Research and policy on family and demography: what keeps Israel young, and what it will take to keep it that way.',
        body: [
          'Israel is the one developed country where families still choose to grow. 2.1 studies why, and works on the policy, the culture, and the institutions that will keep it so.',
          'The project is in its early stages at KDM Institute. Its own identity and site are in development.',
        ],
        facts: [['Arm', 'KDM Institute'], ['Field', 'Family and demography'], ['Status', 'In development']],
      },
      bama: {
        name: 'Stage of the Nation',
        relation: 'KDM initiative · Identity in development',
        meta: 'Programmed by KDM · identity in development',
        blurb: 'Public evenings of ideas at Binyanei HaUma. Most recently: Konstantin Kisin in conversation with Yonatan Adiri, 3 December 2026.',
        line: 'Public evenings of ideas in Jerusalem.',
        tag: 'Public program · Binyanei HaUma, Jerusalem',
        lead: 'Big ideas, live, on the stage of Binyanei HaUma (the ICC Jerusalem).',
        body: [
          'Stage of the Nation (Bamat HaUma) is the public program of the ICC Jerusalem. KDM runs its programming as consultants to the ICC: we choose the speakers, shape the conversations, and bring Jerusalem audiences face to face with the thinkers shaping the debate about Israel and the West.',
        ],
        facts: [['Venue', 'ICC Jerusalem (Binyanei HaUma)'], ['Our role', 'Programming']],
        photoAlt: 'Konstantin Kisin and Yonatan Adiri on stage at Binyanei HaUma, 3 December 2026',
        eventsTitle: 'Past evenings',
      },
      institute: {
        name: 'KDM Institute',
        relation: 'The nonprofit arm',
        line: 'Research, new schools, fellowships, and scholarships.',
        tag: 'Nonprofit · Research, schools, fellowships',
        lead: 'KDM’s nonprofit arm, for the work that serves the public: research, new schools, and fellowships.',
        body: [
          'The Institute carries the mission. It researches the questions Israeli education and society need answered, builds new schools such as Kedem, and runs fellowships for the people who will lead them.',
          'Its own site is on the way. If you’d like to support the Institute or take part in its work, write to us.',
        ],
        facts: [['Arm', 'Nonprofit'], ['Work', 'Research, schools, fellowships, scholarships']],
      },
      arc: {
        name: 'KDM at ARC',
        relation: 'Partner · A KDM pavilion, in the making',
        line: 'A pavilion for the Alliance for Responsible Citizenship.',
        tag: 'Partner · Alliance for Responsible Citizenship',
        lead: 'KDM is building a pavilion for ARC, the Alliance for Responsible Citizenship, to bring Israel’s builders into the conversation about the future of the West.',
        body: [
          'ARC gathers thinkers, leaders, and builders from across the world to make the case for a confident, responsible West. KDM is designing a pavilion to bring Israel into that room and show an Israel worth loving.',
        ],
        facts: [['Event', 'ARC, Alliance for Responsible Citizenship'], ['Our role', 'A KDM pavilion'], ['Status', 'In the making']],
        photoAlt: 'The hall at the ARC Conference 2026 (the pavilion is still in the making)',
        link: 'Visit arcforum.com',
      },
      learning: {
        name: 'Adult learning',
        relation: 'KDM program',
        line: 'Study sessions, talks, and evenings for adults.',
        tag: 'Study · Talks · Evenings',
        lead: 'Study sessions, talks, and evenings for adults who never stopped learning.',
        body: [
          'Parents ask us for the same education we are building for their children. So we teach it: text study, the great books, and conversations on education, culture, and the Jewish story.',
          'Sessions are announced to our mailing list first.',
        ],
        facts: [['Format', 'Study sessions, talks, and evenings'], ['Where', 'Jerusalem']],
      },
    },
    events: [
      {
        date: '3 December 2026',
        title: 'Konstantin Kisin',
        sub: 'Where Do We Go From Here?',
        body: 'Konstantin Kisin, the Soviet-born British satirist, author, and social commentator, in conversation with entrepreneur Yonatan Adiri, on AI, the challenges facing Western society, and Israel’s place in a changing world. His first appearance in Israel. In English.',
        place: 'Stage of the Nation · ICC Jerusalem',
      },
    ],
    ideas: {
      title: 'Ideas.',
      lead: 'Essays and conversations on culture, education, and the patient work of building.',
      draft: 'Design study · draft copy',
      read: 'Read',
      articles: [
        {
          slug: 'building-an-institution',
          kicker: 'Ideas · Editorial preview',
          title: 'What does it take to build an institution?',
          dek: 'Culture is not built by slogans. It is built in the rooms where people learn, think, and work together.',
          figAlt: 'An engraving of an open book and a pair of compasses',
          figCap: 'Engraving · art direction reference',
          body: [
            ['p', 'This is an editorial layout study. It shows the balance of readable type, generous space, and imagery in the KDM visual language. An approved essay will replace this draft.'],
            ['h2', 'From ideas to institutions.'],
            ['p', 'The work starts with a question about the kind of people we want to form, and continues through the careful construction of institutions in which they can flourish.'],
          ],
        },
      ],
      back: 'All ideas',
      toWork: 'Discover the work',
    },
    people: {
      title: 'The people.',
      lead: 'KDM is the Jerusalem-based work of Theo Landau and Avital Schreiber Levy.',
      list: [
        {
          name: 'Theo Landau',
          role: 'Founder', // DRAFT
          bio: 'A Jerusalem education entrepreneur. Founder of Tohu Academy, a boarding school for high-potential young people from Israel’s geographic and social periphery; a co-founder of the Amichai elementary school in Tel Aviv; founder of Moonshots, a studio for educational consulting and entrepreneurship; and founder and director of IVRI Fellows, a six-month fellowship for Israel’s next generation of builders. Previously an educator in south Tel Aviv’s Shapira neighborhood and a Jewish Agency shaliach in London. MA in educational leadership, Harvard. Made aliyah from London in 1997 and lives in Jerusalem with his family.',
        },
        {
          name: 'Avital Schreiber Levy',
          role: 'Founder', // DRAFT
          bio: 'Born in London, raised in Israel, and spent eight years in the US. After Pelech, Military Intelligence, and Bezalel (visual communication, with honors), Avital worked in branding and strategy for several years, then retrained as a parenting and marriage coach. She founded Hi Fam in 2014 and has since coached thousands of parents around the world, led retreats in Costa Rica, and spoken on stages from Abu Dhabi to California. Author of Reclaim Play. Mother of five.',
        },
      ],
    },
    contact: {
      title: 'Get in touch.',
      lead: 'To work with KDM, to support the Institute, or for anything else, write to us.',
      cta: 'Write to us both',
      ventures: 'Each institution has its own site:',
    },
    footer: { place: 'Kedem · Jerusalem' },
    misc: { back: 'The work', next: 'Next' },
  },

  he: {
    dir: 'rtl',
    lang: 'he',
    other: 'en',
    otherLabel: 'English',
    otherAria: 'Read this page in English',
    brandAlt: 'KDM · קדם, לדף הבית',
    brandSub: 'קדם · ירושלים',
    skip: 'דלגו לתוכן',
    menu: 'תפריט',
    close: 'סגירה',
    nav: { work: 'העשייה', ideas: 'רעיונות', people: 'אנשים', contact: 'צרו קשר' },
    meta: {
      title: 'KDM · חכמה עתיקה. בוני העתיד.',
      description: 'KDM (קדם) בונה מוסדות שמעצבים אנשים לאורך כל החיים: בתי ספר, תוכניות עמיתים למנהיגים צעירים, במות ציבוריות לרעיונות, ועבודה על מה שמאפשר למשפחות לגדול. ירושלים.',
    },
    tagline: ['חכמה עתיקה.', 'בוני העתיד.'],
    home: {
      kicker: 'בוני תרבות · ירושלים',
      note: 'KDM בונה בתי ספר, תוכניות עמיתים ובמות ציבוריות בירושלים.',
      introLabel: 'KDM · קדם',
      about: 'מי אנחנו',
      pfTitle: ['מה', 'אנחנו בונים.'],
      pfIntro: 'מוסדות שמעצבים אנשים לאורך כל החיים. לכל אחד שם משלו ומראה משלו. KDM בונה אותם, או בונה איתם.',
      devLabel: 'בפיתוח',
      alsoLabel: 'עוד ב־KDM',
      manifestoLabel: 'במה אנחנו מאמינים',
      photoCap: 'מפגש בית פתוח של בית הספר קדם, ירושלים, סתיו 2026.',
      photoAlt: 'הורים משוחחים עם צוות קדם במפגש בית פתוח בסלון ירושלמי',
      intro: 'אנחנו בונים מוסדות שמעצבים אנשים לאורך כל החיים: בתי ספר, תוכניות עמיתים למנהיגים צעירים, במות ציבוריות לרעיונות, ועבודה על מה שמאפשר למשפחות לגדול.',
      cta: 'הכירו את העשייה',
      figAlt: 'בניין אבן באור ים־תיכוני',
      figCap: 'דימוי להמחשה',
      workTitle: 'מה אנחנו בונים.',
      workLead: 'מוסדות שונים, מחויבות אחת לבניית תרבות.',
      workAll: 'לכל המיזמים',
      creed: 'יהודים. ציונים. פתוחים לעולם. ממלכתיים. בונים.',
      creedOpen: 'ישראל בנתה מדינה, צבא וכלכלה שהעולם מקנא בהם. המשימה הבאה היא תרבות.', // DRAFT
      creedBody: '״קדם״ הוא מה שהיה ראשון, ומאותו שורש באה גם ה״קדימה״. אנחנו לוקחים את המיטב של הציוויליזציה היהודית והמערבית ובונים איתו, ומחזיקים בסטנדרט אחד: כל מה שנושא את השם צריך להרגיש בנוי, לא ממותג.', // DRAFT
      ideasTitle: 'רעיונות.',
      hero: {
        kicker: 'חכמה עתיקה. בוני העתיד.',
        title: ['אנחנו בונים', 'מוסדות תרבות.'],
        lede: 'KDM היא חברה עצמאית בירושלים. אנחנו מקימים בתי ספר, תוכניות עמיתים ובמות ציבוריות, ובונים אותם יחד עם שותפים. מכון KDM, הזרוע ללא מטרות רווח שלנו, אחראי על המחקר ועל העשייה הציבורית.',
        cta: 'לעשייה שלנו',
        cta2: 'לבנות איתנו',
      },
      workLabel: 'העשייה',
      workAllLink: 'לכל העשייה',
      indexDev: 'בפיתוח',
      stageCap: 'קונסטנטין קיסין בשיחה עם יונתן אדירי, בנייני האומה, ירושלים, 3 בדצמבר 2026. צילום תיעודי.',
      schoolCap: 'קוראים מיתולוגיה יוונית. צילום תיעודי, ירושלים.',
      founders: {
        label: 'המייסדים',
        title: 'מי בונה את KDM.',
        story: 'KDM התחילה מבית ספר. ב־2026 יצאו תיאו לנדאו ואביטל שרייבר לוי להקים את קדם, בית ספר יהודי קלאסי בירושלים. תוך כדי העבודה התברר להם כמה עוד צריך לבנות: תוכניות עמיתים למנהיגים צעירים, במות ציבוריות לוויכוח רציני, לימוד למבוגרים. KDM היא החברה שהקימו כדי לבנות את כל זה.',
        more: 'עוד על המייסדים',
        people: [
          { key: 'theo', name: 'תיאו לנדאו', role: 'מייסד', short: 'את דרכו המקצועית הקדיש להקמת בתי ספר ותוכניות: אקדמיית תוהו, בית הספר עמיחי בתל אביב, Moonshots ו״עמיתי עברי״. תואר שני במנהיגות חינוכית, הרווארד.', alt: 'תיאו לנדאו' },
          { key: 'avital', name: 'אביטל שרייבר לוי', role: 'מייסדת', short: 'מעצבת ואסטרטגית, בוגרת בצלאל. ב־2014 הקימה את Hi\u00a0Fam, ומאז ליוותה אלפי הורים ברחבי העולם. כתבה את Reclaim Play.', alt: 'אביטל שרייבר לוי' },
        ],
      },
    },
    work: {
      title: 'העשייה.',
      lead: 'ארבעה מיזמים. מוסדות עם זהות משלהם, שמחברת ביניהם מחויבות לבניית תרבות לאורך כל החיים.',
      alsoTitle: 'עוד ב־KDM',
      armsTitle: 'שתי זרועות, שם אחד',
      arms: [
        { name: 'KDM', tag: 'החברה', body: 'שוכרים אותנו כדי לבנות: בתי ספר, כנסים, תוכניות עמיתים ותוכניות לממשלות ולמוסדות, מהרעיון הראשון ועד יום הפתיחה.', cta: ['לעבוד איתנו', 'contact'] },
        { name: 'מכון KDM', tag: 'ללא מטרות רווח', body: 'נושא את השליחות: מחקר, הקמת בתי ספר חדשים, תוכניות עמיתים ומלגות.', cta: ['על המכון', 'institute'] },
      ],
      more: 'להמשך',
    },
    ventures: {
      school: {
        name: 'בית הספר קדם',
        relation: 'הוקם בידי KDM',
        say: 'בית הספר היהודי הקלאסי היחיד בישראל.',
        short: ['יסודי ממ״ד תורני', 'גן חובה, כיתה א׳, כיתה ב׳', 'נפתח בספטמבר 2027', 'טלביה–קטמון, ירושלים'],
        photoCap: 'קוראים את המיתולוגיה היוונית, ירושלים.',
        badge: 'הסמל של בית הספר קדם',
        line: 'חינוך יהודי קלאסי בירושלים.',
        fieldAlt: 'הסמל של בית הספר קדם והשם ״קדם״',
        tag: 'יסודי · נפתח בספטמבר 2027',
        lead: 'בית הספר היהודי הקלאסי היחיד בישראל: בית ספר יסודי ממ״ד תורני בירושלים.',
        body: [
          'קדם מחבר בין לימוד תורה מעמיק למיטב החינוך הקלאסי: שפות כבר מהשנים הראשונות, ספרי המופת, לוגיקה ומתמטיקה שבנויה על הוכחות, שירה ומוזיקה, ומידות טובות לפני הכול.',
          'גן חובה, כיתה א׳ וכיתה ב׳ נפתחים בספטמבר 2027, באזור טלביה–קטמון בירושלים. ההרשמה נפתחת ב־1 בינואר 2027.',
        ],
        facts: [['נפתח', 'ספטמבר 2027'], ['כיתות', 'גן חובה, א׳ ו־ב׳'], ['איפה', 'טלביה–קטמון, ירושלים']],
        note: 'בית הספר בהקמה, בכפוף לאישור סופי של משרד החינוך.',
        photoAlt: 'ילד קורא בספר המיתולוגיה היוונית של דוליר',
        link: 'לאתר kdmjlm.org',
      },
      ivri: {
        name: 'עמיתי עברי',
        relation: 'שותפות · תוכנית עמיתים',
        line: 'תוכנית של חצי שנה לדור הבא של הבונים בישראל.',
        lines: ['ב־2048 ישראל תהיה בת מאה.', 'האנשים שיעצבו אותה מתעצבים עכשיו.', 'עברי היא תוכנית עמיתים למעטים מהם.'],
        short: ['חצי שנה', 'ארבעה מקורות', 'בהמלצה בלבד'],
        fieldAlt: 'הסמל של עברי, עם הפסוק עַתָּה קֻמוּ וְעִבְרוּ',
        fieldCap: 'הסמל והצבעים של עברי.',
        tag: 'תוכנית עמיתים',
        lead: 'תוכנית של חצי שנה לדור הבא של הבונים בישראל.',
        body: [
          'עברי קוראת ארבעה מקורות יחד: הקאנון היהודי, המחשבה הקלאסית המערבית, המחשבה הציונית, וההייטק הישראלי כציונות חיה. חצי שנה, מצפן אחד.',
          'מצטרפים בהמלצה בלבד. את התוכנית הקים ומנהל תיאו לנדאו.',
        ],
        facts: [['משך', 'חצי שנה'], ['מקורות', 'ארבעה'], ['הצטרפות', 'בהמלצה בלבד'], ['מנהל', 'תיאו לנדאו']],
        link: 'לאתר ivrifellows.com',
      },
      two: {
        name: '2.1',
        relation: 'מיזם של KDM · זהות בפיתוח',
        meta: 'מיזם של מכון KDM · זהות בפיתוח',
        line: 'דמוגרפיה, משפחות והמשכיות בין הדורות.',
        tag: 'מחקר · זהות בפיתוח',
        lead: 'מחקר ומדיניות על משפחה ודמוגרפיה: מה שומר על ישראל צעירה, ומה יידרש כדי שתישאר כזו.',
        body: [
          'ישראל היא המדינה המפותחת היחידה שבה משפחות עדיין בוחרות לגדול. 2.1 חוקר למה, ועובד על המדיניות, התרבות והמוסדות שישמרו על זה.',
          'הפרויקט נמצא בשלביו הראשונים במכון KDM. הזהות והאתר שלו בפיתוח.',
        ],
        facts: [['זרוע', 'מכון KDM'], ['תחום', 'משפחה ודמוגרפיה'], ['סטטוס', 'בפיתוח']],
      },
      bama: {
        name: 'במת האומה',
        relation: 'מיזם של KDM · זהות בפיתוח',
        meta: 'התוכן בניהול KDM · זהות בפיתוח',
        blurb: 'ערבי רעיונות פתוחים לציבור בבנייני האומה. לאחרונה: קונסטנטין קיסין בשיחה עם יונתן אדירי, 3 בדצמבר 2026.',
        line: 'ערבי רעיונות פתוחים לציבור בירושלים.',
        tag: 'תוכנית ציבורית · בנייני האומה, ירושלים',
        lead: 'רעיונות גדולים, על הבמה, בבנייני האומה בירושלים.',
        body: [
          'במת האומה היא התוכנית הציבורית של בנייני האומה. KDM מנהלת את התוכן שלה כיועצת לבנייני האומה: אנחנו בוחרים את הדוברים, בונים את השיחות ומביאים לקהל הירושלמי את ההוגים שמובילים היום את הדיון על ישראל ועל המערב.',
        ],
        facts: [['איפה', 'בנייני האומה, ירושלים'], ['התפקיד שלנו', 'ניהול התוכן']],
        photoAlt: 'קונסטנטין קיסין ויונתן אדירי על הבמה בבנייני האומה, 3 בדצמבר 2026',
        eventsTitle: 'ערבים שהיו',
      },
      institute: {
        name: 'מכון KDM',
        relation: 'הזרוע ללא מטרות רווח',
        line: 'מחקר, בתי ספר חדשים, תוכניות עמיתים ומלגות.',
        tag: 'ללא מטרות רווח · מחקר, בתי ספר, תוכניות עמיתים',
        lead: 'הזרוע של KDM ללא מטרות רווח, לעבודה שמשרתת את הציבור: מחקר, בתי ספר חדשים ותוכניות עמיתים.',
        body: [
          'המכון נושא את השליחות. הוא חוקר את השאלות שהחינוך והחברה בישראל צריכים לענות עליהן, מקים בתי ספר חדשים כמו קדם ומפעיל תוכניות עמיתים לאנשים שיובילו אותם.',
          'אתר משלו בדרך. רוצים לתמוך במכון או לקחת חלק בעבודה שלו? כתבו לנו.',
        ],
        facts: [['זרוע', 'ללא מטרות רווח'], ['תחומים', 'מחקר, בתי ספר, תוכניות עמיתים, מלגות']],
      },
      arc: {
        name: 'KDM ב־ARC',
        relation: 'שותפות · ביתן של KDM, בהכנה',
        line: 'ביתן לכנס Alliance for Responsible Citizenship.',
        tag: 'שותפות · Alliance for Responsible Citizenship',
        lead: 'KDM בונה ביתן לכנס ARC של Alliance for Responsible Citizenship, כדי להכניס את הבונים של ישראל לשיחה על עתיד המערב.',
        body: [
          'ARC מכנס הוגים, מנהיגים ובונים מכל העולם סביב מערב בטוח בעצמו ואחראי. KDM מתכננת ביתן שיביא את ישראל לחדר הזה ויראה ישראל שאפשר לאהוב.',
        ],
        facts: [['כנס', 'ARC, Alliance for Responsible Citizenship'], ['התפקיד שלנו', 'ביתן של KDM'], ['סטטוס', 'בהכנה']],
        photoAlt: 'האולם בכנס ARC 2026 (הביתן עדיין בהכנה)',
        link: 'לאתר arcforum.com',
      },
      learning: {
        name: 'לימוד למבוגרים',
        relation: 'תוכנית של KDM',
        line: 'שיעורים, הרצאות וערבים למבוגרים.',
        tag: 'לימוד · הרצאות · ערבים',
        lead: 'שיעורים, הרצאות וערבים למבוגרים שלא הפסיקו ללמוד.',
        body: [
          'הורים מבקשים מאיתנו את אותו חינוך שאנחנו בונים לילדים שלהם, אז אנחנו מלמדים אותו: לימוד טקסטים, ספרי המופת ושיחות על חינוך, על תרבות ועל הסיפור היהודי.',
          'המפגשים מתפרסמים קודם כול לרשימת התפוצה שלנו.',
        ],
        facts: [['מה', 'שיעורים, הרצאות וערבים'], ['איפה', 'ירושלים']],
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
    ideas: {
      title: 'רעיונות.',
      lead: 'מאמרים ושיחות על תרבות, על חינוך ועל מלאכת הבנייה הסבלנית.',
      draft: 'דוגמת עיצוב · טקסט טיוטה',
      read: 'לקריאה',
      articles: [
        {
          slug: 'building-an-institution',
          kicker: 'רעיונות · תצוגת מאמר',
          title: 'מה צריך כדי לבנות מוסד?',
          dek: 'תרבות לא נבנית מסיסמאות. היא נבנית בחדרים שבהם אנשים לומדים, חושבים ועובדים יחד.',
          figAlt: 'תחריט של ספר פתוח ומחוגה',
          figCap: 'תחריט · דימוי להמחשה',
          body: [
            ['p', 'זו דוגמה לעיצוב מאמר. היא מראה את האיזון בין טיפוגרפיה קריאה, מרחב ודימוי בשפה החזותית של KDM. מאמר מאושר יחליף את הטיוטה הזו.'],
            ['h2', 'מרעיונות למוסדות.'],
            ['p', 'העבודה מתחילה בשאלה אילו אנשים אנחנו רוצים לעצב, וממשיכה בבנייה הקפדנית של מוסדות שבהם הם יוכלו לפרוח.'],
          ],
        },
      ],
      back: 'כל הרעיונות',
      toWork: 'הכירו את העשייה',
    },
    people: {
      title: 'האנשים.',
      lead: 'KDM היא העשייה הירושלמית של תיאו לנדאו ואביטל שרייבר לוי.',
      list: [
        {
          name: 'תיאו לנדאו',
          role: 'מייסד', // DRAFT
          bio: 'יזם חינוכי ירושלמי. מייסד אקדמיית תוהו, פנימייה לנוער בעל פוטנציאל גבוה מהפריפריה הגיאוגרפית והחברתית של ישראל; ממייסדי בית הספר היסודי ׳עמיחי׳ בתל אביב; מייסד Moonshots, סטודיו לייעוץ וליזמות חינוכית; ומייסד ומנהל של ״עמיתי עברי״, תוכנית של חצי שנה לדור הבא של הבונים בישראל. בעבר מחנך בשכונת שפירא בדרום תל אביב ושליח הסוכנות היהודית בלונדון. בוגר תואר שני במנהיגות חינוכית מאוניברסיטת הרווארד. עלה מלונדון ב־1997, ומתגורר בירושלים עם משפחתו.',
        },
        {
          name: 'אביטל שרייבר לוי',
          role: 'מייסדת', // DRAFT
          bio: 'נולדה בלונדון, גדלה בישראל וחיה שמונה שנים בארצות הברית. אחרי פלך, אמ״ן ובצלאל (תקשורת חזותית, בהצטיינות) עבדה כמה שנים במיתוג ובאסטרטגיה, ואז עשתה הסבה לאימון הורים וזוגיות. ב־2014 הקימה את Hi\u00a0Fam, ומאז ליוותה אלפי הורים ברחבי העולם, הובילה ריטריטים בקוסטה ריקה והרצתה על במות מאבו דאבי ועד קליפורניה. כתבה את Reclaim Play. אמא לחמישה.',
        },
      ],
    },
    contact: {
      title: 'בואו נדבר.',
      lead: 'כדי לעבוד איתנו, לתמוך במכון או לכל דבר אחר, כתבו לנו.',
      cta: 'כתבו לשנינו',
      ventures: 'לכל מוסד יש אתר משלו:',
    },
    footer: { place: 'קדם · ירושלים' },
    misc: { back: 'העשייה', next: 'הבא' },
  },
};
