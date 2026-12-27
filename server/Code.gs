// Stupid Pots: answers server (Google Apps Script; writes to the "Stupid Pots answers" Sheet)
// Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone
// Only signed-in @gghs.school.nz Google accounts are accepted: every request carries a Google sign-in token that is checked here.

const CLIENT_ID = '769994313570-m1hrs55qfpdh6ukbcm2v7kf3absuae1j.apps.googleusercontent.com';
const DOMAIN = 'gghs.school.nz';
const TEACHERS = ['nic.taewa@gghs.school.nz'];
const SHEET_ID = '1X0dhPh3MNI4Z8yZOIB1F7gCkzYl_sld3D5T7FH3eumk';  // the "Stupid Pots answers" Sheet

// Assessments that live as teacher-owned Google Docs (one copy per student).
const ASSESS = {
  // Year 11 (Argonautika is the exam unit, so it has no Doc)
  // Each has one Doc with a Task tab and tabs to work in (Roman Religion: an introduction and three characteristics). part goes in the Doc's file name. tpl = the id of the Doc that
  // students' copies are made from (in GGHS Classics > Templates; tools/assessment-doc.js makes its words).
  'y11-rr4': { course: 'Year 11', unit: 'Roman Religion', part: 'assessment', title: 'Roman Religion assessment: describe a social institution', tpl: '1ALemMrqdeo6zlF52TccHo78jYO4g9WrIpWVFA1WeIKI', due: '' },
  'y11-rs2': { course: 'Year 11', unit: 'Roman Society', part: 'assessment', title: 'Roman Society assessment: describe a social process', tpl: '1ySrsNy-chyFOFXir7Lb9dC8j9DRVGmLVsFY2as3LU78', due: '' },
  'y11-ss2': { course: 'Year 11', unit: 'Spartan Society', part: 'assessment', title: 'Spartan Society assessment: describe a social structure', tpl: '1fc-4Ke-tyJw9QJVxamWyPGRqqZqdBCI_iqxwRYYTIlQ', due: '' },
  'y11-cm2': { course: 'Year 11', unit: 'Creation Myth', part: 'assessment', title: 'Creation Myth assessment: how narratives relate to a religious tradition', tpl: '1NX7F_uVw5951mc0_RnbYdmCNzV19XXplhb7qGbeLTwk', due: '' },
  'y11-gm2': { course: 'Year 11', unit: 'Gender and Myth', part: 'assessment', title: 'Gender and Myth assessment: explain a sociological theory', tpl: '1hf8ToTbOVO4C1X3rm5vK1p6vINX9E-l4eg9x_VU8DXM', due: '' },
  // The first version of Roman Religion's Doc, its two old portfolios, and the other units' old placeholder Docs. No page offers them now (since 23 Dec 2026); kept so that Docs already made still have a name.
  'y11-rr3': { course: 'Year 11', unit: 'Roman Religion', part: 'assessment', title: 'Roman Religion assessment (first version): describe a social institution', tpl: '1Vdkt54Y3Ppu5MNZf0DcBKDc0HVM-E-k5kUDF8bc1rDA', due: '' },
  'y11-rr': { course: 'Year 11', unit: 'Roman Religion', part: 'Portfolio 1', title: 'Roman Religion portfolio 1: Beliefs and sacrifice', due: '' },
  'y11-rr2': { course: 'Year 11', unit: 'Roman Religion', part: 'Portfolio 2', title: 'Roman Religion portfolio 2: Divination, public and private', due: '' },
  'y11-rs': { course: 'Year 11', unit: 'Roman Society', title: 'Roman Society internal assessment', due: '' },
  'y11-ss': { course: 'Year 11', unit: 'Spartan Society', title: 'Spartan Society internal assessment', due: '' },
  'y11-cm': { course: 'Year 11', unit: 'Creation Myth', title: 'Creation Myth internal assessment', due: '' },
  'y11-gm': { course: 'Year 11', unit: 'Gender and Myth', title: 'Gender and Myth internal assessment', due: '' },
  // Year 12: one Doc each with a Task tab and tabs to work in, like Year 11. The ids without a 2 are the old placeholder Docs; no page offers them now (since 23 Dec 2026).
  'y12-gr2': { course: 'Year 12', unit: 'Greek Religion', part: 'assessment', title: 'Greek Religion assessment: examine sociological theories', tpl: '1LnBWVvE06rFqla5mNK6GZYw7Np08bAdslx92pUf4P6E', due: '' },
  'y12-dv2': { course: 'Year 12', unit: 'Deviance', part: 'assessment', title: 'Deviance assessment: examine a social process', tpl: '1XNjH-pIib9cQ97Y0htvkXPTX4PNhdTvYcwjIgyRoaN4', due: '' },
  'y12-il2': { course: 'Year 12', unit: 'Iliad vs Troy', part: 'assessment', title: 'Iliad vs Troy assessment: Homeric epic and modern media', tpl: '1mZ5Hi0nbVOxv9Gj0VBNz6eEVAu6aNVWyVfmZpqHPBH0', due: '' },
  'y12-dr2': { course: 'Year 12', unit: 'Death of the Roman Republic', part: 'assessment', title: 'Death of the Roman Republic assessment: the Battle of Actium', tpl: '1Sk52LicuXi4jNOovXD5ksIeOKzLO899XtIH3LM7Xs9c', due: '' },
  'y12-gr': { course: 'Year 12', unit: 'Greek Religion', title: 'Greek Religion internal assessment', due: '' },
  'y12-dv': { course: 'Year 12', unit: 'Deviance', title: 'Deviance internal assessment', due: '' },
  'y12-il': { course: 'Year 12', unit: 'Iliad vs Troy', title: 'Iliad vs Troy internal assessment', due: '' },
  'y12-dr': { course: 'Year 12', unit: 'Death of the Roman Republic', title: 'Death of the Roman Republic internal assessment', due: '' },
  // Year 13
  'y13-me': { course: 'Year 13', unit: 'Medusa', title: 'Medusa internal assessment', due: '' },
  'y13-me2': { course: 'Year 13', unit: 'Medusa', part: 'assessment', title: 'Medusa assessment: lasting influences', due: '', tpl: '1ynGePQaLzCHKeaJtIoOIgJdg2omy4-gCMORj0ENmgDY' },
  'y13-ot': { course: 'Year 13', unit: 'Odyssey through Time', title: 'Odyssey through Time internal assessment', due: '' },
  'y13-ot2': { course: 'Year 13', unit: 'Odyssey through Time', part: 'assessment', title: 'Odyssey through Time assessment: lasting influences', due: '', tpl: '1x-vIBQdqemViGmPw678TGY2FoHLhNQ5CkqUDbTQtVHI' },
  'y13-uw': { course: 'Year 13', unit: 'The Underworld through Time', part: 'assessment', title: 'Underworld assessment: lasting influences', due: '', tpl: '1bKGLMrNrKRWtAOBhkyFBYlyqQlNI3zcAuzGHhzJ1OmA' },
  'y13-id': { course: 'Year 13', unit: 'Ideologies', title: 'Ideologies internal assessment', due: '' },
  // Ideologies topic options (test): one Doc per topic.
  'y13-id-pots': { course: 'Year 13', unit: 'Ideologies', part: 'Greek vase painting', title: 'Ideologies: Greek vase painting', due: '' },
  'y13-id-pots2': { course: 'Year 13', unit: 'Ideologies', part: 'Greek vase painting', title: 'Ideologies: Greek vase painting', due: '', tpl: '1Df-OHfwlNINu-z9ZFno0qIjzylDjlTyDrGJrbygtgTU' },
  'y13-id-pompeii': { course: 'Year 13', unit: 'Ideologies', part: 'Pompeii', title: 'Ideologies: Pompeii', due: '' },
  'y13-id-pompeii2': { course: 'Year 13', unit: 'Ideologies', part: 'Pompeii', title: 'Ideologies: Pompeii', due: '', tpl: '1H1xrm0B9QfkrDoGiTFjerrxGx-Oe9O8Y7xSesZYasC0' },
  'y13-id-ovid': { course: 'Year 13', unit: 'Ideologies', part: 'Ovid’s Metamorphoses', title: 'Ideologies: Ovid’s Metamorphoses', due: '' },
  'y13-id-ovid2': { course: 'Year 13', unit: 'Ideologies', part: 'Ovid’s Metamorphoses', title: 'Ideologies: Ovid’s Metamorphoses', due: '', tpl: '1TaxPkApdI_yOZ2Zous5I9IQfl-CMdiWxSGT2GbmpGuk' },
  'y13-id-aristophanes': { course: 'Year 13', unit: 'Ideologies', part: 'Aristophanes', title: 'Ideologies: Aristophanes', due: '' },
  'y13-id-aristophanes2': { course: 'Year 13', unit: 'Ideologies', part: 'Aristophanes', title: 'Ideologies: Aristophanes', due: '', tpl: '1-LdQBjfyjq3jjfBrl6-R-WvJ7-FXSyVj7yfaJLrT4Ho' },
  'y13-id-plato': { course: 'Year 13', unit: 'Ideologies', part: 'Plato', title: 'Ideologies: Plato', due: '' },
  'y13-id-plato2': { course: 'Year 13', unit: 'Ideologies', part: 'Plato', title: 'Ideologies: Plato', due: '', tpl: '1d7QQCdIHr8fY-dLE1lFIKAxhMOWpvw9qqeKrymRXCDE' },
  'y13-id-greece': { course: 'Year 13', unit: 'Ideologies', part: 'Ancient Greece', title: 'Ideologies: Ancient Greece', due: '' },
  'y13-id-greece2': { course: 'Year 13', unit: 'Ideologies', part: 'Ancient Greece', title: 'Ideologies: Ancient Greece', due: '', tpl: '1vKNcHLR5yPVf_u_lX4tiNqMoohsFmmryCN3EO-IacGg' },
  'y13-al': { course: 'Year 13', unit: 'Alexander the Great', title: 'Alexander the Great internal assessment', due: '' }
};
const YEARS = ['y11', 'y12', 'y13'];
// Units where each student chooses a topic (option ids must match the unit's options in its tasks.js).
// Course selector (Year 13 pilot): pick groups work the same way, with unit ids as the options.
// Students can change a choice until the teacher closes it (a row with Email '*' and Topic 'closed').
const OPTIONS = { 'y13-id': ['pots', 'pompeii', 'ovid', 'aristophanes', 'plato', 'greece'], 'y13-t1': ['y13-me', 'y13-ot', 'y13-uw'] };
// Units that have My notes: each student gets one notes Doc per unit, made with their first note.
const NOTE_UNITS = {
  'y11-rs': ['Year 11', 'Roman Society'], 'y11-ss': ['Year 11', 'Spartan Society'], 'y11-rr': ['Year 11', 'Roman Religion'], 'y11-cm': ['Year 11', 'Creation Myths'], 'y11-ar': ['Year 11', 'Argonautika'], 'y11-gm': ['Year 11', 'Gender and Myth'],
  'y12-gr': ['Year 12', 'Greek Religion'], 'y12-dv': ['Year 12', 'Deviance'], 'y12-il': ['Year 12', 'Iliad vs Troy'], 'y12-dr': ['Year 12', 'Death of the Roman Republic'],
  'y13-me': ['Year 13', 'Medusa'], 'y13-ot': ['Year 13', 'Odyssey through Time'], 'y13-al': ['Year 13', 'Alexander the Great'], 'y13-uw': ['Year 13', 'The Underworld through Time'], 'y13-vi': ['Year 13', 'Virgil’s Aeneid'], 'y13-ra': ['Year 13', 'Roman Art and Architecture'],
  'y13-id-pots': ['Year 13', 'Ideologies: Greek vase painting'], 'y13-id-pompeii': ['Year 13', 'Ideologies: Pompeii'], 'y13-id-ovid': ['Year 13', 'Ideologies: Ovid’s Metamorphoses'], 'y13-id-aristophanes': ['Year 13', 'Ideologies: Aristophanes'], 'y13-id-plato': ['Year 13', 'Ideologies: Plato'], 'y13-id-greece': ['Year 13', 'Ideologies: Ancient Greece']
};
const ROOT_FOLDER = 'GGHS Classics';

function doGet(e) {
  // Where each class is up to in the booklet is public, so the year pages can show it before sign-in.
  if (e && e.parameter && e.parameter.track) return out_({ ok: true, track: track_() });
  return ContentService.createTextOutput('GGHS Classics server is running. Version 12: class lists, gradebook, Sparta page 2, card pictures, End of unit, Year 11, 12 and 13 assessments with tabs, Announcements, Feedback bank, My notes (every unit), Topic quizzes, Gadgets, Class discussion, Peer marking.');
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    const u = verify_(q.token);
    const teacher = TEACHERS.indexOf(u.email) >= 0;
    const S = sheet_('Students', ['Email', 'Name', 'Class', 'First seen', 'Last seen', 'Visits']);

    // Can this person come in? Asked by gate.js. Also notes a first sign-in, so the teacher can see who is waiting to be added.
    if (q.action === 'access') {
      withLock_(() => {
        if (!S.getDataRange().getValues().some((x, i) => i && String(x[0]).toLowerCase() === u.email)) S.appendRow([u.email, safe_(u.name), '', new Date(), new Date(), 1]);
      });
      return out_({ ok: true, allowed: teacher || allowed_(u.email) });
    }
    // With "class list only" switched on, students who are not on a list get nothing else. Teachers are never locked out.
    if (!teacher && q.action !== 'hello' && !allowed_(u.email)) throw new Error('You are not on a class list yet. Ask your teacher to add you.');

    // Olympian Wars: the teacher's own pictures for the cards. Anyone signed in may see them, only the teacher may change them.
    if (/^cardart(save|remove)?$/.test(q.action)) {
      if (q.action !== 'cardart') {
        if (!teacher) throw new Error('Teachers only.');
        cardArtSet_(String(q.god), q.action === 'cardartsave' ? String(q.img) : '', String(q.by || ''));
      }
      return out_({ ok: true, teacher: teacher, art: cardArt_(q.have || {}) });
    }
    const W = sheet_('Submissions', ['Time', 'Email', 'Name', 'Page', 'Page title', 'Task', 'Answer', 'Mark', 'Comment', 'Marked']);

    if (q.action === 'hello') {
      withLock_(() => {
        const v = S.getDataRange().getValues();
        for (let i = 1; i < v.length; i++) {
          if (String(v[i][0]).toLowerCase() === u.email) {
            S.getRange(i + 1, 5, 1, 2).setValues([[new Date(), (Number(v[i][5]) || 0) + 1]]);
            return;
          }
        }
        S.appendRow([u.email, safe_(u.name), '', new Date(), new Date(), 1]);
      });
      return out_({ ok: true, name: u.name, email: u.email, teacher: teacher });
    }

    if (q.action === 'submit') {
      const text = String(q.text || '').trim().slice(0, 20000);
      if (!text) throw new Error('Nothing to submit.');
      withLock_(() => { W.getRange('D:D').setNumberFormat('@'); W.appendRow([new Date(), u.email, safe_(u.name), String(q.page), safe_(q.title), safe_(q.task || 'Thick description'), safe_(text), '', '', '']); });
      return out_({ ok: true });
    }

    if (q.action === 'mine') {
      const v = W.getDataRange().getValues(), r = [];
      for (let i = 1; i < v.length; i++) {
        if (String(v[i][1]).toLowerCase() === u.email && pg_(v[i][3]) === String(q.page)) {
          r.push({ time: v[i][0], task: v[i][5], answer: v[i][6], mark: v[i][7], comment: v[i][8] });
        }
      }
      return out_({ ok: true, items: r });
    }

    if (q.action === 'myall') {
      const v = W.getDataRange().getValues(), r = [];
      for (let i = 1; i < v.length; i++) {
        if (String(v[i][1]).toLowerCase() === u.email) {
          r.push({ time: v[i][0], page: pg_(v[i][3]), title: v[i][4], task: v[i][5], answer: v[i][6], mark: v[i][7], comment: v[i][8], marked: v[i][9], self: v[i][10] || '' });
        }
      }
      return out_({ ok: true, items: r });
    }

    // Self-check: the student ticks what their answer did against the checklist. Saved on their latest submission for that task (column K).
    if (q.action === 'selfcheck') {
      const txt = safe_(String(q.self || '').slice(0, 2000));
      const row = withLock_(() => {
        const v = W.getDataRange().getValues();
        for (let i = v.length - 1; i >= 1; i--) {
          if (String(v[i][1]).toLowerCase() === u.email && pg_(v[i][3]) === String(q.page) && String(v[i][5]) === String(q.task)) {
            if (W.getLastColumn() < 11 || !W.getRange(1, 11).getValue()) W.getRange(1, 11).setValue('Self-check');
            W.getRange(i + 1, 11).setValue(txt); return i + 1;
          }
        }
        return 0;
      });
      if (!row) throw new Error('Submit your answer first.');
      return out_({ ok: true });
    }

    if (q.action === 'list') {
      if (!teacher) throw new Error('Teachers only.');
      const v = W.getDataRange().getValues(), r = [];
      for (let i = 1; i < v.length; i++) {
        r.push({ row: i + 1, time: v[i][0], email: v[i][1], name: v[i][2], page: pg_(v[i][3]), title: v[i][4], task: v[i][5], answer: v[i][6], mark: v[i][7], comment: v[i][8], marked: v[i][9], self: v[i][10] || '' });
      }
      const s = S.getDataRange().getValues().slice(1).map(x => ({ email: x[0], name: x[1], cls: x[2], first: x[3], last: x[4], visits: x[5] }));
      return out_({ ok: true, items: r, students: s });
    }

    if (q.action === 'mark') {
      if (!teacher) throw new Error('Teachers only.');
      const row = Number(q.row);
      if (!(row > 1 && row <= W.getLastRow())) throw new Error('Unknown answer.');
      withLock_(() => W.getRange(row, 8, 1, 3).setValues([[safe_(q.mark || ''), safe_(q.comment || ''), new Date()]]));
      return out_({ ok: true });
    }

    if (q.action === 'mcq') {
      const R = sheet_('Retrieval', ['Time', 'Email', 'Name', 'Page', 'Set', 'Score', 'Total', 'Answers']);
      withLock_(() => R.appendRow([new Date(), u.email, safe_(u.name), safe_(q.page), safe_(q.set || ''), Number(q.score) || 0, Number(q.total) || 0, safe_(JSON.stringify(q.answers || []))]));
      return out_({ ok: true });
    }

    if (q.action === 'portal') {
      const D = docsSheet_(), R = sheet_('Retrieval', ['Time', 'Email', 'Name', 'Page', 'Set', 'Score', 'Total', 'Answers']);
      const subs = W.getDataRange().getValues().slice(1).filter(x => String(x[1]).toLowerCase() === u.email)
        .map(x => ({ time: x[0], page: pg_(x[3]), title: x[4], task: x[5], answer: x[6], mark: x[7], comment: x[8], marked: x[9], self: x[10] || '' }));
      const mcq = R.getDataRange().getValues().slice(1).filter(x => String(x[1]).toLowerCase() === u.email)
        .map(x => ({ time: x[0], page: String(x[3]), set: x[4], score: x[5], total: x[6] }));
      const docs = {};
      D.getDataRange().getValues().slice(1).forEach(x => { if (String(x[0]).toLowerCase() === u.email) docs[x[2]] = docRow_(x); });
      return out_({ ok: true, subs, mcq, docs, assess: ASSESS, choices: myChoices_(u.email), closed: closed_(), goals: endGoals_(u.email), announcements: announcements_(), together: together_(), notes: noteLinks_(u.email) });
    }

    // My notes: puts a note in the student's own notes Doc for this unit, under the name of the section they were on.
    // sections = the unit's section names in booklet order, so that a new heading goes in the right place.
    if (q.action === 'addnote') {
      const unit = String(q.unit), note = String(q.note || '').trim();
      if (!Object.prototype.hasOwnProperty.call(NOTE_UNITS, unit)) throw new Error('Unknown unit.');
      if (!note) throw new Error('Write something first.');
      if (note.length > 5000) throw new Error('That note is too long to add in one go. Add it in two parts.');
      const list = (Array.isArray(q.sections) ? q.sections : []).slice(0, 80).map(x => String(x).trim().slice(0, 200)).filter(Boolean);
      const id = noteDoc_(u, unit);
      noteAdd_(id, note, String(q.section || '').trim().slice(0, 200) || 'General notes', list);
      return out_({ ok: true, url: docUrl_(id) });
    }

    // Choices (topics and unit picks): students can choose and change until the teacher closes that choice.
    if (q.action === 'choose') {
      const unit = String(q.unit), opt = String(q.option);
      if (!OPTIONS[unit] || OPTIONS[unit].indexOf(opt) < 0) throw new Error('Unknown choice.');
      withLock_(() => {
        if (closed_().indexOf(unit) >= 0) throw new Error('Your teacher has closed this choice. Ask them if you need to change it.');
        const C = choicesSheet_(), v = C.getDataRange().getValues();
        for (let i = v.length - 1; i >= 1; i--) if (String(v[i][0]).toLowerCase() === u.email && String(v[i][2]) === unit) C.deleteRow(i + 1);
        C.appendRow([u.email, safe_(u.name), unit, opt, new Date(), 'student']);
      });
      return out_({ ok: true, choices: myChoices_(u.email), closed: closed_() });
    }

    if (q.action === 'setchoice') {
      if (!teacher) throw new Error('Teachers only.');
      const email = String(q.email || '').toLowerCase(), unit = String(q.unit), opt = String(q.option || '');
      if (!OPTIONS[unit] || (opt && (email === '*' ? opt !== 'closed' : OPTIONS[unit].indexOf(opt) < 0))) throw new Error('Unknown choice.');
      withLock_(() => {
        const C = choicesSheet_(), v = C.getDataRange().getValues();
        for (let i = v.length - 1; i >= 1; i--) if (String(v[i][0]).toLowerCase() === email && String(v[i][2]) === unit) C.deleteRow(i + 1);
        if (opt) C.appendRow([email, safe_(q.name || ''), unit, opt, new Date(), 'teacher']);
      });
      return out_({ ok: true, choices: allChoices_(), closed: closed_() });
    }

    if (q.action === 'opendoc') {
      const a = ASSESS[q.aid];
      if (!a) throw new Error('Unknown assessment.');
      const url = withLock_(() => {
        const D = docsSheet_(), v = D.getDataRange().getValues();
        for (let i = 1; i < v.length; i++) if (String(v[i][0]).toLowerCase() === u.email && v[i][2] === q.aid) return 'https://docs.google.com/document/d/' + v[i][3] + '/edit';
        const tpl = DriveApp.getFileById(template_(q.aid));
        const f = tpl.makeCopy(a.course + ' ' + a.unit + (a.part ? ' ' + a.part : '') + ' · ' + u.name, folder_([a.course, a.unit]));
        f.addEditor(u.email);
        D.appendRow([u.email, safe_(u.name), q.aid, f.getId(), new Date(), '', '', '', '']);
        return 'https://docs.google.com/document/d/' + f.getId() + '/edit';
      });
      return out_({ ok: true, url });
    }

    if (q.action === 'submitdoc') {
      withLock_(() => {
        const D = docsSheet_(), v = D.getDataRange().getValues();
        for (let i = 1; i < v.length; i++) if (String(v[i][0]).toLowerCase() === u.email && v[i][2] === q.aid) {
          const f = DriveApp.getFileById(v[i][3]);
          try { f.removeEditor(u.email); } catch (e) {}
          f.addCommenter(u.email);
          D.getRange(i + 1, 6).setValue(new Date());
          return;
        }
        throw new Error('Create your Doc first.');
      });
      return out_({ ok: true });
    }

    if (q.action === 'course') {
      if (!teacher) throw new Error('Teachers only.');
      const pages = q.pages || [];
      const subs = [];
      W.getDataRange().getValues().forEach((x, i) => { if (i && pages.indexOf(pg_(x[3])) >= 0) subs.push({ row: i + 1, time: x[0], email: x[1], name: x[2], page: pg_(x[3]), title: x[4], task: x[5], answer: x[6], mark: x[7], comment: x[8], marked: x[9], self: x[10] || '' }); });
      const R = sheet_('Retrieval', ['Time', 'Email', 'Name', 'Page', 'Set', 'Score', 'Total', 'Answers']);
      const mcq = R.getDataRange().getValues().slice(1).filter(x => pages.indexOf(String(x[3])) >= 0).map(x => ({ time: x[0], email: x[1], name: x[2], page: String(x[3]), set: x[4], score: x[5], total: x[6], answers: x[7] }));
      const D = docsSheet_(), docs = [], given = {};
      D.getDataRange().getValues().forEach((x, i) => {
        if (!i || pages.indexOf(x[2]) < 0) return;
        const r = docRow_(x); r.row = i + 1; r.email = x[0]; r.name = x[1];
        try { const f = DriveApp.getFileById(x[3]); r.edited = f.getLastUpdated(); r.words = docWords_(x[3], x[2], given); } catch (e) {}
        docs.push(r);
      });
      const students = S.getDataRange().getValues().slice(1).map(x => ({ email: x[0], name: x[1], cls: x[2] }));
      return out_({ ok: true, subs, mcq, docs, students, assess: ASSESS, choices: allChoices_(), closed: closed_() });
    }

    // Class lists: one row per student in the 'Class list' tab. Removing a student only takes them off the list; their work stays.
    if (['classes', 'addstudents', 'removestudent', 'setlistonly'].indexOf(q.action) >= 0) {
      if (!teacher) throw new Error('Teachers only.');
      if (q.action === 'addstudents') {   // adds new students, and moves any who are already in another class
        const cls = String(q.cls), list = (q.students || []).slice(0, 200);
        if (YEARS.indexOf(cls) < 0) throw new Error('Unknown class.');
        const good = list.map(x => ({ email: String(x.email || '').trim().toLowerCase(), name: String(x.name || '').trim().slice(0, 100) }));
        if (!good.length) throw new Error('No students to add.');
        good.forEach(x => { if (!/^[^\s@,;<>]+@gghs\.school\.nz$/.test(x.email)) throw new Error('Not a school email: ' + x.email); });
        withLock_(() => {
          const L = classSheet_(), v = L.getDataRange().getValues(), at = {};
          for (let i = 1; i < v.length; i++) at[String(v[i][0]).trim().toLowerCase()] = i + 1;
          good.forEach(x => {
            const row = at[x.email];
            if (row) { L.getRange(row, 3).setValue(cls); if (x.name) L.getRange(row, 2).setValue(safe_(x.name)); }
            else { L.appendRow([safe_(x.email), safe_(x.name), cls, new Date()]); at[x.email] = L.getLastRow(); }
          });
        });
      }
      if (q.action === 'removestudent') {
        const email = String(q.email || '').toLowerCase();
        withLock_(() => {
          const L = classSheet_(), v = L.getDataRange().getValues();
          for (let i = v.length - 1; i >= 1; i--) if (String(v[i][0]).trim().toLowerCase() === email) L.deleteRow(i + 1);
        });
      }
      if (q.action === 'setlistonly') {
        if (q.on && !classList_().length) throw new Error('Add your students first. Nobody is on a class list yet.');
        PropertiesService.getScriptProperties().setProperty('classListOnly', q.on ? '1' : '0');
      }
      return out_(classes_(S));
    }

    // Gradebook: marks and progress for one year's pages, without the answers themselves (so it loads quickly).
    if (q.action === 'gradebook') {
      if (!teacher) throw new Error('Teachers only.');
      const pages = q.pages || [], r = classes_(S);
      r.subs = W.getDataRange().getValues().slice(1).map(x => ({ time: x[0], email: String(x[1]).toLowerCase(), page: pg_(x[3]), task: x[5], mark: x[7], comment: x[8], marked: x[9] })).filter(x => pages.indexOf(x.page) >= 0);
      r.docs = docsSheet_().getDataRange().getValues().slice(1).filter(x => pages.indexOf(x[2]) >= 0).map(x => Object.assign(docRow_(x), { email: String(x[0]).toLowerCase() }));
      r.choices = allChoices_();
      return out_(r);
    }

    if (q.action === 'unlock' || q.action === 'markdoc') {
      if (!teacher) throw new Error('Teachers only.');
      const D = docsSheet_(), row = Number(q.row);
      if (!(row > 1 && row <= D.getLastRow())) throw new Error('Unknown Doc.');
      withLock_(() => {
        const x = D.getRange(row, 1, 1, 9).getValues()[0];
        if (q.action === 'unlock') {
          const f = DriveApp.getFileById(x[3]);
          try { f.removeCommenter(x[0]); } catch (e) {}
          f.addEditor(x[0]);
          D.getRange(row, 6).setValue('');
        } else {
          D.getRange(row, 7, 1, 3).setValues([[safe_(q.mark || ''), safe_(q.comment || ''), new Date()]]);
        }
      });
      return out_({ ok: true });
    }

    // Booklet tracker: where each class is up to (one class per year). Everyone signed in can read it; only teachers set it.
    if (q.action === 'track') {
      return out_({ ok: true, track: track_() });
    }

    if (q.action === 'settrack') {
      if (!teacher) throw new Error('Teachers only.');
      // year is 'y13' for the class, or 'y13/pots' for one topic of an options unit.
      const y = String(q.year), base = y.split('/')[0], opt = y.split('/')[1];
      if (YEARS.indexOf(base) < 0) throw new Error('Unknown year.');
      const unit = String(q.unit || ''), step = Math.max(0, Math.floor(Number(q.step) || 0));
      if (unit.indexOf(base + '-') !== 0) throw new Error('That unit is not in this year.');
      if (opt && (!OPTIONS[unit] || OPTIONS[unit].indexOf(opt) < 0)) throw new Error('Unknown topic.');
      withLock_(() => {
        const T = trackSheet_(), v = T.getDataRange().getValues();
        for (let i = 1; i < v.length; i++) if (String(v[i][0]) === y) { T.getRange(i + 1, 2, 1, 3).setValues([[unit, step, new Date()]]); return; }
        T.appendRow([y, unit, step, new Date()]);
      });
      return out_({ ok: true, track: track_() });
    }

    // Announcements: the teacher writes one for a year's class, and students see it at the top of that year's page (it comes with 'portal').
    if (['announcements', 'announce', 'unannounce'].indexOf(q.action) >= 0) {
      if (!teacher) throw new Error('Teachers only.');
      if (q.action === 'announce') {   // a new one, or a change to the one with this id
        const y = String(q.year), id = String(q.id || ''), text = String(q.text || '').trim().slice(0, 2000);
        if (YEARS.indexOf(y) < 0) throw new Error('Unknown year.');
        if (!text) throw new Error('Write something first.');
        withLock_(() => {
          const A = announceSheet_();
          if (!id) { A.appendRow([Utilities.getUuid(), y, safe_(text), new Date(), '']); return; }
          const i = A.getDataRange().getValues().findIndex((x, k) => k && String(x[0]) === id);
          if (i < 0) throw new Error('That announcement has already been taken down.');
          A.getRange(i + 1, 3).setValue(safe_(text)); A.getRange(i + 1, 5).setValue(new Date());
        });
      }
      if (q.action === 'unannounce') {
        withLock_(() => {
          const A = announceSheet_(), i = A.getDataRange().getValues().findIndex((x, k) => k && String(x[0]) === String(q.id));
          if (i > 0) A.deleteRow(i + 1);
        });
      }
      return out_({ ok: true, announcements: announcements_() });
    }

    // Feedback bank: comments the teacher uses often, one bank for every year. Only the teacher can see it.
    if (['bank', 'banksave', 'bankremove'].indexOf(q.action) >= 0) {
      if (!teacher) throw new Error('Teachers only.');
      if (q.action === 'banksave') {   // a new one, or a change to the one with this id
        const id = String(q.id || ''), text = String(q.text || '').trim().slice(0, 1000);
        if (!text) throw new Error('Write something first.');
        withLock_(() => {
          const B = bankSheet_(), v = B.getDataRange().getValues();
          if (!id) { if (!v.some((x, k) => k && String(x[1]) === text.replace(/^'/, ''))) B.appendRow([Utilities.getUuid(), safe_(text), new Date(), '']); return; }
          const i = v.findIndex((x, k) => k && String(x[0]) === id);
          if (i < 0) throw new Error('That comment has already been deleted.');
          B.getRange(i + 1, 2).setValue(safe_(text)); B.getRange(i + 1, 4).setValue(new Date());
        });
      }
      if (q.action === 'bankremove') {
        withLock_(() => {
          const B = bankSheet_(), i = B.getDataRange().getValues().findIndex((x, k) => k && String(x[0]) === String(q.id));
          if (i > 0) B.deleteRow(i + 1);
        });
      }
      return out_({ ok: true, bank: bank_() });
    }

    // Gadgets (gadgets/): the results of each one the teacher ran in class, for Analytics. One row for the gadget (no email) and one for each student.
    if (['gadgets', 'gadgetsave', 'gadgetremove'].indexOf(q.action) >= 0) {
      if (!teacher) throw new Error('Teachers only.');
      if (q.action === 'gadgetsave') {
        const g = q.gadget || {}, id = String(g.id || ''), rows = (g.rows || []).slice(0, 200);
        if (!id || YEARS.indexOf(String(g.year)) < 0) throw new Error('Nothing to save.');
        const line = (email, name, r) => { const t = JSON.stringify(r || {}); if (t.length > 49000) throw new Error('That result is too long to save.'); return [id, new Date(Number(g.time) || Date.now()), String(g.gadget), String(g.year), String(g.unit || ''), safe_(String(g.title || '').slice(0, 500)), safe_(email), safe_(name), t]; };
        const all = [line('', '', g.setup)].concat(rows.map(r => line(String(r.email).toLowerCase(), String(r.name), r.result)));
        withLock_(() => {
          const H = gadgetSheet_();
          if (H.getDataRange().getValues().some(x => String(x[0]) === id)) return;   // it was sent twice
          const at = H.getLastRow() + 1, more = at + all.length - 1 - H.getMaxRows();
          if (more > 0) H.insertRowsAfter(H.getMaxRows(), more);
          H.getRange(at, 1, all.length, 9).setValues(all);
        });
        return out_({ ok: true });
      }
      if (q.action === 'gadgetremove') {
        withLock_(() => {
          const H = gadgetSheet_(), v = H.getDataRange().getValues(), i = v.findIndex((x, k) => k && String(x[0]) === String(q.id));
          if (i > 0) H.deleteRows(i + 1, v.filter((x, k) => k && String(x[0]) === String(q.id)).length);   // one gadget's rows sit together
        });
      }
      const v = gadgetSheet_().getDataRange().getValues().slice(1).filter(x => x[0]), head = x => ({ id: String(x[0]), time: x[1], gadget: String(x[2]), year: String(x[3]), unit: String(x[4]), title: String(x[5]) });
      if (q.id && q.action === 'gadgets') {   // one gadget, with everybody's answers
        const mine = v.filter(x => String(x[0]) === String(q.id)), top = mine.find(x => !x[6]);
        if (!top) throw new Error('Those results have been deleted.');
        return out_({ ok: true, gadget: Object.assign(head(top), { setup: JSON.parse(top[8]), rows: mine.filter(x => x[6]).map(x => ({ email: String(x[6]), name: String(x[7]), result: JSON.parse(x[8]) })) }) });
      }
      const n = {}; v.forEach(x => { if (x[6]) n[x[0]] = (n[x[0]] || 0) + 1; });
      return out_({ ok: true, gadgets: v.filter(x => !x[6]).map(x => Object.assign(head(x), { students: n[x[0]] || 0 })).reverse() });   // newest first
    }

    // Class discussion and peer marking: see talk_ and peer_ below.
    if (/^talk(ask|state|post|hide)?$/.test(q.action)) return out_(talk_(q, u, teacher));
    if (/^peer(set|state|swap|find|hold|back|send|mark)?$/.test(q.action)) return out_(peer_(q, u, teacher));

    // Spartan mother game (Year 11 Spartan Society, units/y11-ss/game.js): each student's family and results, one row per student per year.
    // No name, mother's or son's, is used twice in one year. Students get back only Spartan names and results. Real names and emails go to the teacher only, and only when the teacher page asks.
    if (['sparta', 'spartasave', 'spartareset'].indexOf(q.action) >= 0) {
      const P = sheet_('Sparta', ['Year', 'Email', 'Name', 'Mother', 'Son', 'Results', 'Updated']);
      const now = spartaYear_(), find = v => v.findIndex((x, i) => i && Number(x[0]) === now && String(x[1]).toLowerCase() === u.email);
      if (q.action === 'spartasave') {
        const mother = String(q.mother), son = String(q.son), sent = q.picks || {};
        if (SPARTA_NAMES.mothers.indexOf(mother) < 0 || SPARTA_NAMES.sons.indexOf(son) < 0) throw new Error('Pick your names from the lists.');
        const mine = withLock_(() => {
          const v = P.getDataRange().getValues(), i = find(v);
          const used = (c, name) => i < 0 && v.some((x, k) => k && Number(x[0]) === now && x[c] === name);
          if (used(4, son)) throw new Error('That son’s name is already taken in your class. Please pick another.');
          if (used(3, mother)) throw new Error('That mother’s name is already taken in your class. Please pick another.');
          // What is saved first is final: a choice can only gain its coin result, and a result never changes.
          const r = i < 0 ? {} : spartaPicks_(v[i][5]);
          for (let n = 1; n <= 14; n++) {
            const k = 's' + n, a = r[k], b = String(sent[k] || '');
            if (/^[ab]([01]\d)?$/.test(b) && (!a || (a.length === 1 && b[0] === a))) r[k] = b;
          }
          if (i < 0) P.appendRow([now, u.email, safe_(u.name), mother, son, JSON.stringify(r), new Date()]);
          else P.getRange(i + 1, 6, 1, 2).setValues([[JSON.stringify(r), new Date()]]);
          return { mother: i < 0 ? mother : v[i][3], son: i < 0 ? son : v[i][4], picks: r };
        });
        return out_({ ok: true, mine: mine });
      }
      if (q.action === 'spartareset') {   // lets one student start again
        if (!teacher) throw new Error('Teachers only.');
        withLock_(() => {
          const v = P.getDataRange().getValues();
          for (let i = v.length - 1; i >= 1; i--) if (Number(v[i][0]) === now && String(v[i][1]).toLowerCase() === String(q.email || '').toLowerCase()) P.deleteRow(i + 1);
        });
      }
      const v = P.getDataRange().getValues(), i = find(v), year = Number(q.year) || now;
      const years = v.slice(1).map(x => Number(x[0])).concat(now).filter((y, k, a) => y && a.indexOf(y) === k).sort((a, b) => b - a);
      return out_({
        ok: true, teacher: teacher, year: year, years: years,
        mine: i < 0 ? null : { mother: v[i][3], son: v[i][4], picks: spartaPicks_(v[i][5]) },
        sons: v.slice(1).filter(x => Number(x[0]) === year).map(x => {
          const r = { mother: x[3], son: x[4], picks: spartaPicks_(x[5]) };
          if (String(x[1]).toLowerCase() === u.email) r.me = true;
          if (teacher && q.names) { r.email = x[1]; r.name = x[2]; r.updated = x[6]; }
          return r;
        })
      });
    }

    // End of unit page (units/end-of-unit.js). 'endreflect' = the student looking at themselves: always with their name.
    // 'endreview' = what they thought of the unit: a student can hide their name, and then no name or email is saved with it and none is
    // sent to the teacher page. The row is found again by a scrambled key, and rows are kept in key order with no time, so the order gives nobody away.
    if (['endunit', 'endreflect', 'endreview', 'endclass'].indexOf(q.action) >= 0) {
      const unit = String(q.unit), F = sheet_('Reflections', ['Unit', 'Email', 'Name', 'How sure (1 to 4)', 'Proudest of', 'Feedback used', 'Next time', 'Updated']);
      if (!/^y1[123]-[a-z-]{2,30}$/.test(unit)) throw new Error('Unknown unit.');
      const V = sheet_('Unit reviews', ['Unit', 'Key', 'Email', 'Name', 'Helped most', 'Dragged or lost me', 'Change next year']);
      const text = s => { s = String(s || '').trim().slice(0, 2000); return s ? "'" + s : ''; };   // the ' keeps it exactly as typed
      const put = (sh, col, who, row) => withLock_(() => {
        const v = sh.getDataRange().getValues(), i = v.findIndex((x, k) => k && String(x[0]) === unit && String(x[col]).toLowerCase() === who);
        if (i < 0) sh.appendRow(row); else sh.getRange(i + 1, 1, 1, row.length).setValues([row]);
        if (sh === V && sh.getLastRow() > 2) sh.getRange(2, 1, sh.getLastRow() - 1, row.length).sort(2);
        SpreadsheetApp.flush();
      });
      const refl = x => ({ sure: endJson_(x[3], {}), proud: String(x[4]), feedback: String(x[5]), goal: String(x[6]), updated: x[7] });
      const rev = x => ({ helped: endJson_(x[4], []), dragged: String(x[5]), change: String(x[6]), hide: !x[2] });
      if (q.action === 'endreflect') {
        const sure = {};
        Object.keys(q.sure || {}).slice(0, 60).forEach(k => { const n = Number(q.sure[k]); if (k.indexOf(unit + '-') === 0 && k.length < 60 && [1, 2, 3, 4].indexOf(n) >= 0) sure[k] = n; });
        const t = [text(q.proud), text(q.feedback), text(q.goal)];
        if (!Object.keys(sure).length && !t.join('')) throw new Error('Nothing to send yet.');
        put(F, 1, u.email, [unit, u.email, safe_(u.name), JSON.stringify(sure)].concat(t, [new Date()]));
        return out_({ ok: true });
      }
      if (q.action === 'endreview') {
        const helped = END_HELPED.filter(h => (q.helped || []).indexOf(h) >= 0), t = [text(q.dragged), text(q.change)];
        if (!helped.length && !t.join('')) throw new Error('Nothing to send yet.');
        const key = endKey_(u.email);
        put(V, 1, key, [unit, key, q.hide ? '' : u.email, q.hide ? '' : safe_(u.name), JSON.stringify(helped)].concat(t));
        return out_({ ok: true });
      }
      const fs = F.getDataRange().getValues().slice(1).filter(x => String(x[0]) === unit), vs = V.getDataRange().getValues().slice(1).filter(x => String(x[0]) === unit);
      if (q.action === 'endunit') {
        const key = endKey_(u.email), f = fs.find(x => String(x[1]).toLowerCase() === u.email), v = vs.find(x => String(x[1]) === key);
        return out_({ ok: true, reflect: f ? refl(f) : null, review: v ? rev(v) : null });
      }
      if (!teacher) throw new Error('Teachers only.');
      const mine = TEACHERS.map(endKey_);   // a teacher trying the page out is marked as a test, so it isn't counted
      return out_({
        ok: true,
        reflections: fs.map(x => Object.assign(refl(x), { email: String(x[1]).toLowerCase(), name: String(x[2]), test: TEACHERS.indexOf(String(x[1]).toLowerCase()) >= 0 })),
        reviews: vs.map(x => Object.assign(rev(x), { name: x[2] ? String(x[3]) : '', test: mine.indexOf(String(x[1])) >= 0 }))
      });
    }

    throw new Error('Unknown action.');
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  }
}

function classSheet_() { return sheet_('Class list', ['Email', 'Name', 'Class', 'Added']); }
// Class is saved as y11, y12 or y13; "Year 11" or 11 typed straight into the Sheet also works.
function classList_() {
  return classSheet_().getDataRange().getValues().slice(1).map(x => {
    const m = /1[123]/.exec(String(x[2]));
    return { email: String(x[0]).trim().toLowerCase(), name: String(x[1]), cls: m ? 'y' + m[0] : '', added: x[3] };
  }).filter(x => x.email && x.cls);
}
function listOnly_() { return PropertiesService.getScriptProperties().getProperty('classListOnly') === '1'; }
function allowed_(email) { return !listOnly_() || classList_().some(x => x.email === email); }
function classes_(S) {
  const seen = S.getDataRange().getValues().slice(1).map(x => ({ email: String(x[0]).toLowerCase(), name: x[1], last: x[4] })).filter(x => x.email && TEACHERS.indexOf(x.email) < 0);
  return { ok: true, list: classList_(), seen: seen, only: listOnly_() };
}
// Olympian Wars card pictures: one row for each god, on a hidden tab. A cell holds 50,000 characters at most, so a picture is cut into pieces;
// each piece starts with x so the Sheet never reads it as a formula. The list of gods is in olympian-wars/rules.js: change both together.
const CARD_GODS = ['zeus', 'hera', 'poseidon', 'hades', 'apollo', 'athena', 'hermes', 'dionysus', 'ares', 'demeter', 'hephaestus', 'artemis', 'aphrodite', 'hekate', 'pandora'];
const CARD_PIECE = 45000, CARD_PIECES = 4;
function cardSheet_() {
  const sh = sheet_('Card pictures', ['God', 'Version', 'Art by', 'Picture', 'Picture 2', 'Picture 3', 'Picture 4']);
  if (!sh.isSheetHidden()) sh.hideSheet();
  return sh;
}
// Every card's version, with the picture only where this computer does not have that version yet.
function cardArt_(have) {
  const sh = cardSheet_(), n = sh.getLastRow(), r = {};
  if (n < 2) return r;
  sh.getRange(2, 1, n - 1, 3).getValues().forEach((x, i) => {
    const god = String(x[0]), v = Number(x[1]);
    r[god] = { v: v, by: String(x[2]) };
    if (Number(have[god]) !== v) r[god].img = sh.getRange(i + 2, 4, 1, CARD_PIECES).getValues()[0].map(p => String(p).slice(1)).join('');
  });
  return r;
}
function cardArtSet_(god, img, by) {
  if (CARD_GODS.indexOf(god) < 0) throw new Error('Unknown card.');
  if (img && (img.length > CARD_PIECE * CARD_PIECES || !/^data:image\/jpeg;base64,[A-Za-z0-9+\/]+=*$/.test(img))) throw new Error('That picture could not be saved. Try another one.');
  withLock_(() => {
    const sh = cardSheet_(), v = sh.getDataRange().getValues();
    for (let i = v.length - 1; i > 0; i--) if (v[i][0] === god) sh.deleteRow(i + 1);
    if (!img) return;
    const row = [god, Date.now(), safe_(by.slice(0, 40))];
    for (let k = 0; k < CARD_PIECES; k++) row.push('x' + img.slice(k * CARD_PIECE, (k + 1) * CARD_PIECE));
    sh.appendRow(row);
  });
}

// The Spartan mother game. The same two lists of names are in units/y11-ss/game.js: change both together.
const SPARTA_NAMES = {
  mothers: ['Agesistrata', 'Agiatis', 'Ainesimbrota', 'Anaxandra', 'Archidamia', 'Areta', 'Argeia', 'Argileonis', 'Astaphis', 'Astymeloisa', 'Chilonis', 'Chryse', 'Damareta', 'Damatria', 'Deinicha', 'Eupolia', 'Eurydame', 'Euryleonis', 'Gorgo', 'Gyrtias', 'Hagesichora', 'Ianthemis', 'Kleaichma', 'Kleesithera', 'Kleora', 'Kratesikleia', 'Kyniska', 'Lampito', 'Lathria', 'Leda', 'Megalostrata', 'Nanno', 'Perkalos', 'Philylla', 'Proauga', 'Teleutia', 'Thylakis', 'Timaia', 'Timycha', 'Xenopeitheia'],
  sons: ['Agesilaos', 'Agesipolis', 'Agis', 'Akrotatos', 'Alkamenes', 'Alpheos', 'Antalkidas', 'Archidamos', 'Areus', 'Aristodemos', 'Ariston', 'Astyochos', 'Brasidas', 'Chilon', 'Chionis', 'Demaratos', 'Derkylidas', 'Dienekes', 'Dorieus', 'Eudamidas', 'Eurybiades', 'Gylippos', 'Kallikratidas', 'Kleandridas', 'Kleombrotos', 'Kleomenes', 'Leonidas', 'Lichas', 'Lysandros', 'Maron', 'Mindaros', 'Nabis', 'Othryades', 'Pausanias', 'Pedaritos', 'Phoibidas', 'Sthenelaidas', 'Teleklos', 'Theopompos', 'Xanthippos']
};
// From December the class page belongs to the next school year.
function spartaYear_() { const d = new Date(), tz = 'Pacific/Auckland'; return Number(Utilities.formatDate(d, tz, 'yyyy')) + (Number(Utilities.formatDate(d, tz, 'M')) === 12 ? 1 : 0); }
function spartaPicks_(s) { try { return JSON.parse(s) || {}; } catch (e) { return {}; } }

// End of unit page. The same list of ids is in units/end-of-unit.js and teacher/analytics.js: change them together.
const END_HELPED = ['booklet', 'talk', 'quiz', 'games', 'videos'];
function endJson_(s, none) { try { return JSON.parse(s) || none; } catch (e) { return none; } }
// A student's scrambled key for unit reviews: always the same for one student, but it can't be turned back into an email.
function endKey_(email) {
  const P = PropertiesService.getScriptProperties();
  let k = P.getProperty('reviewKey');
  if (!k) k = withLock_(() => { let n = P.getProperty('reviewKey'); if (!n) { n = Utilities.getUuid() + Utilities.getUuid(); P.setProperty('reviewKey', n); } return n; });
  return 'k' + Utilities.base64EncodeWebSafe(Utilities.computeHmacSha256Signature(email, k)).replace(/[^A-Za-z0-9]/g, '').slice(0, 24).toLowerCase();
}
// "One thing I'll do differently", by unit: the year page shows it at the start of the next unit.
function endGoals_(email) { const r = {}; sheet_('Reflections', ['Unit', 'Email', 'Name', 'How sure (1 to 4)', 'Proudest of', 'Feedback used', 'Next time', 'Updated']).getDataRange().getValues().slice(1).forEach(x => { if (String(x[1]).toLowerCase() === email && x[6]) r[String(x[0])] = String(x[6]); }); return r; }

function trackSheet_() { return sheet_('Tracker', ['Year', 'Unit', 'Step', 'Updated']); }
function track_() { const r = {}; trackSheet_().getDataRange().getValues().slice(1).forEach(x => { r[String(x[0])] = { unit: String(x[1]), step: Number(x[2]) || 0, updated: x[3] }; }); return r; }
function announceSheet_() { return sheet_('Announcements', ['Id', 'Year', 'Announcement', 'Posted', 'Changed']); }
function announcements_() {   // newest first
  return announceSheet_().getDataRange().getValues().slice(1).filter(x => x[0] && x[2] !== '').map(x => ({ id: String(x[0]), year: String(x[1]), text: String(x[2]), posted: x[3], changed: x[4] })).reverse();
}
function bankSheet_() { return sheet_('Feedback bank', ['Id', 'Comment', 'Added', 'Changed']); }
function bank_() {   // newest first
  return bankSheet_().getDataRange().getValues().slice(1).filter(x => x[0] && x[1] !== '').map(x => ({ id: String(x[0]), text: String(x[1]) })).reverse();
}
function gadgetSheet_() { return sheet_('Gadgets', ['Gadget run', 'Time', 'Gadget', 'Year', 'Unit', 'Title', 'Email', 'Name', 'Result']); }
function choicesSheet_() { return sheet_('Choices', ['Email', 'Name', 'Unit', 'Topic', 'Updated', 'Set by']); }
function allChoices_() { return choicesSheet_().getDataRange().getValues().slice(1).map(x => ({ email: String(x[0]).toLowerCase(), name: x[1], unit: String(x[2]), option: String(x[3]), updated: x[4], by: x[5] })); }
function closed_() { return allChoices_().filter(c => c.email === '*' && c.option === 'closed').map(c => c.unit); }
function myChoices_(email) { const r = {}; allChoices_().forEach(c => { if (c.email === email) r[c.unit] = c.option; }); return r; }
function docsSheet_() { return sheet_('Docs', ['Email', 'Name', 'Assessment', 'Doc ID', 'Created', 'Submitted', 'Mark', 'Comment', 'Marked']); }
function docRow_(x) { return { aid: x[2], url: 'https://docs.google.com/document/d/' + x[3] + '/edit', id: x[3], created: x[4], submitted: x[5], mark: x[6], comment: x[7], marked: x[8] }; }

// ---- Class discussion and peer marking (together.js for students, teacher/together.js for the teacher)
// Both return the whole list for one year. Students never get an email address, a hidden post, or the name on a paragraph in peer marking.
const STUDENT_WORDS = 4000, TEACHER_WORDS = 2000;
function talkSheets_() { return [sheet_('Discussions', ['Id', 'Year', 'Question', 'Posted', 'State']), sheet_('Discussion posts', ['Id', 'Question id', 'Reply to', 'Email', 'Name', 'Post', 'Time', 'Changed', 'Hidden'])]; }
function peerSheets_() { return [sheet_('Peer marking', ['Id', 'Year', 'Task', 'Tick-list', 'Posted', 'Step', 'Off the page']), sheet_('Peer paragraphs', ['Id', 'Task id', 'Email', 'Name', 'Paragraph', 'Sent', 'Marker email', 'Marker', 'Ticks', 'Done well', 'Next step', 'Marked', 'Sent back', 'Held'])]; }
// Always kept exactly as typed: the Sheet hides the first ' and never reads the rest as a formula, date or number.
function keep_(s) { return "'" + String(s); }
function words_(s, n) { const t = String(s == null ? '' : s).trim(); if (!t) throw new Error('Write something first.'); if (t.length > n) throw new Error('That is ' + (t.length - n) + ' characters too long.'); return t; }
function rowOf_(v, id) { return v.findIndex((x, i) => i && id && String(x[0]) === String(id)); }
function change_(fn) { return withLock_(() => { const r = fn(); SpreadsheetApp.flush(); return r; }); }
// Ana Smith shows to classmates as Ana S.
function shortName_(n) { const p = String(n).trim().split(/\s+/); return p[0] + (p.length > 1 ? ' ' + p[p.length - 1][0] : ''); }
// How many of each are on a year's page, so the page knows which tabs to show. Never makes a sheet: a whole class may be asking at once.
function together_() {
  const ss = SpreadsheetApp.openById(SHEET_ID), r = {};
  YEARS.forEach(y => { r[y] = { talk: 0, peer: 0 }; });
  [['Discussions', 'talk', x => String(x[4]) !== 'off'], ['Peer marking', 'peer', x => !x[6]]].forEach(([name, k, on]) => {
    const sh = ss.getSheetByName(name); if (!sh) return;
    sh.getDataRange().getValues().slice(1).forEach(x => { if (x[0] && r[String(x[1])] && on(x)) r[String(x[1])][k]++; });
  });
  return r;
}

function talk_(q, u, teacher) {
  const y = String(q.year), act = q.action, [A, P] = talkSheets_();
  if (YEARS.indexOf(y) < 0) throw new Error('Unknown year.');
  if (act !== 'talk' && act !== 'talkpost' && !teacher) throw new Error('Teachers only.');
  if (act === 'talkask') {   // a new question, or a change to the one with this id
    const t = words_(q.words, TEACHER_WORDS);
    change_(() => {
      if (!q.id) { A.appendRow([Utilities.getUuid(), y, keep_(t), new Date(), 'open']); return; }
      const i = rowOf_(A.getDataRange().getValues(), q.id); if (i < 0) throw new Error('That question has been deleted.');
      A.getRange(i + 1, 3).setValue(keep_(t));
    });
  }
  if (act === 'talkstate') {
    const to = String(q.state); if (['open', 'closed', 'off', 'delete'].indexOf(to) < 0) throw new Error('Unknown choice.');
    change_(() => {
      const v = A.getDataRange().getValues(), i = rowOf_(v, q.id); if (i < 0) throw new Error('That question has been deleted.');
      if (to !== 'delete') { A.getRange(i + 1, 5).setValue(to); return; }
      if (String(v[i][4]) !== 'off') throw new Error('Take it off the page first.');
      const p = P.getDataRange().getValues(); for (let k = p.length - 1; k > 0; k--) if (String(p[k][1]) === String(q.id)) P.deleteRow(k + 1);
      A.deleteRow(i + 1);
    });
  }
  if (act === 'talkhide') change_(() => {
    const i = rowOf_(P.getDataRange().getValues(), q.id); if (i < 0) throw new Error('That post has been deleted.');
    P.getRange(i + 1, 9).setValue(q.hide ? 'yes' : '');
  });
  if (act === 'talkpost') {   // a new post or reply, or a student changing their own
    const t = words_(q.words, STUDENT_WORDS);
    change_(() => {
      const v = P.getDataRange().getValues(), i = rowOf_(v, q.id);
      if (q.id && (i < 0 || String(v[i][3]).toLowerCase() !== u.email)) throw new Error('You can only change your own posts.');
      const on = i > 0 ? String(v[i][1]) : String(q.question), a = A.getDataRange().getValues(), k = rowOf_(a, on);
      if (k < 0 || String(a[k][1]) !== y || (!teacher && String(a[k][4]) === 'off')) throw new Error('That question isn’t on the page any more.');
      if (!teacher && String(a[k][4]) !== 'open') throw new Error('Your teacher has closed this discussion.');
      if (i > 0) { if (v[i][8] && !teacher) throw new Error('Your teacher has hidden that post.'); P.getRange(i + 1, 6).setValue(keep_(t)); P.getRange(i + 1, 8).setValue(new Date()); return; }
      let to = '';
      if (q.to) {
        const j = rowOf_(v, q.to); if (j < 0 || String(v[j][1]) !== on || (v[j][8] && !teacher)) throw new Error('That post isn’t there any more.');
        to = String(v[j][2]) || String(v[j][0]);   // replies go one deep
      }
      if (v.some((x, n) => n && String(x[1]) === on && String(x[2]) === to && String(x[3]).toLowerCase() === u.email && String(x[5]) === t)) return;   // it was sent twice
      P.appendRow([Utilities.getUuid(), on, to, u.email, keep_(u.name), keep_(t), new Date(), '', '']);
    });
  }
  const full = teacher && !q.student, posts = P.getDataRange().getValues().slice(1).filter(x => x[0]), gone = {};
  posts.forEach(x => { if (x[8]) gone[String(x[0])] = 1; });
  return { ok: true, questions: A.getDataRange().getValues().slice(1).filter(x => x[0] && String(x[1]) === y && (full || String(x[4]) !== 'off')).reverse().map(x => ({
    id: String(x[0]), words: String(x[2]), posted: x[3], state: String(x[4]),
    posts: posts.filter(p => String(p[1]) === String(x[0])).map(p => {
      const email = String(p[3]).toLowerCase(), boss = TEACHERS.indexOf(email) >= 0, me = email === u.email && !q.student;
      const r = { id: String(p[0]), to: String(p[2]), name: boss ? 'Your teacher' : full ? String(p[4]) : shortName_(p[4]), words: String(p[5]), time: p[6], changed: p[7], hidden: !!p[8], me: me, teacher: boss };
      if (full) r.email = email;
      return full || (!(p[8] && !me) && !gone[String(p[2])]) ? r : null;   // hiding a post hides its replies; students still see their own hidden post
    }).filter(Boolean) })) };
}

function peer_(q, u, teacher) {
  const y = String(q.year), act = q.action, [A, P] = peerSheets_();
  const task = id => { const v = A.getDataRange().getValues(), i = rowOf_(v, id); if (i < 0 || String(v[i][1]) !== y) throw new Error('That task has been deleted.'); return { row: i + 1, v: v[i], step: String(v[i][5]), n: list_(v[i][3]).length }; };
  const paras = id => P.getDataRange().getValues().map((v, i) => ({ row: i + 1, v: v })).filter((x, i) => i && String(x.v[1]) === String(id));
  const para = id => { const v = P.getDataRange().getValues(), i = rowOf_(v, id); if (i < 0) throw new Error('That paragraph has been deleted.'); return { row: i + 1, v: v[i], t: task(v[i][1]) }; };
  const give = (p, to) => P.getRange(p.row, 7, 1, 7).setValues([[to.v[2], keep_(to.v[3]), '', '', '', '', '']]);
  const mark = (s, n) => keep_(words_(s, n));
  if (YEARS.indexOf(y) < 0) throw new Error('Unknown year.');
  if (['peer', 'peersend', 'peermark'].indexOf(act) < 0 && !teacher) throw new Error('Teachers only.');

  if (act === 'peerset') {   // a new task, or a change to one that hasn't been swapped yet
    const t = words_(q.words, TEACHER_WORDS), ticks = (Array.isArray(q.ticks) ? q.ticks : []).map(x => String(x).trim().slice(0, 200)).filter(Boolean).slice(0, 8);
    if (!ticks.length) throw new Error('Put at least one line in the tick-list.');
    change_(() => {
      if (!q.id) { A.appendRow([Utilities.getUuid(), y, keep_(t), keep_(JSON.stringify(ticks)), new Date(), 'write', '']); return; }
      const T = task(q.id); if (T.step !== 'write') throw new Error('The paragraphs have been swapped, so the task can’t change now.');
      A.getRange(T.row, 3, 1, 2).setValues([[keep_(t), keep_(JSON.stringify(ticks))]]);
    });
  }
  if (act === 'peerstate') change_(() => {
    const T = task(q.id);
    if (q.state !== 'delete') { A.getRange(T.row, 7).setValue(q.state === 'off' ? 'yes' : ''); return; }
    if (!T.v[6]) throw new Error('Take it off the page first.');
    paras(q.id).reverse().forEach(p => P.deleteRow(p.row)); A.deleteRow(T.row);
  });
  if (act === 'peerswap') change_(() => {   // everyone gets the paragraph of the next person round a shuffled circle, so nobody gets their own
    const T = task(q.id); if (T.step !== 'write') throw new Error('The paragraphs have already been swapped.');
    const L = paras(q.id).filter(p => !p.v[13]); if (L.length < 2) throw new Error('You need at least two paragraphs to swap.');
    for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; }
    L.forEach((p, i) => give(p, L[(i + 1) % L.length]));
    A.getRange(T.row, 6).setValue('mark');
  });
  if (act === 'peerfind') change_(() => {   // a (new) marker: whoever has the fewest still to do
    const x = para(q.id); if (x.t.step !== 'mark') throw new Error('Swap the paragraphs first.'); if (x.v[12]) throw new Error('Those marks have been sent back.');
    const all = paras(x.v[1]), jobs = e => { const j = all.filter(p => p.v[6] === e); return j.filter(p => !p.v[11]).length * 100 + j.length; };
    const free = all.filter(p => p.v[2] !== x.v[2] && p.v[2] !== x.v[6] && !p.v[13]).sort((a, b) => jobs(a.v[2]) - jobs(b.v[2]))[0];
    if (!free) throw new Error('There is nobody else to give it to.');
    give(x, free); P.getRange(x.row, 14).setValue('');
  });
  if (act === 'peerhold') change_(() => { const x = para(q.id); P.getRange(x.row, 14).setValue(q.hold ? 'yes' : ''); if (q.hold) P.getRange(x.row, 13).setValue(''); });   // also takes back marks already sent
  if (act === 'peerback') change_(() => {   // items: [{ id, good, next }], with any words the teacher changed
    (q.items || []).slice(0, 200).forEach(k => {
      const x = para(k.id); if (!x.v[11] || x.v[12]) return;
      P.getRange(x.row, 10, 1, 2).setValues([[mark(k.good, STUDENT_WORDS), mark(k.next, STUDENT_WORDS)]]);
      P.getRange(x.row, 13, 1, 2).setValues([[new Date(), '']]);
    });
  });
  if (act === 'peersend') {
    const t = words_(q.words, STUDENT_WORDS);
    change_(() => {
      const T = task(q.id); if (T.v[6]) throw new Error('That task isn’t on the page any more.');
      const p = paras(q.id).find(x => String(x.v[2]).toLowerCase() === u.email);
      if (!p) { P.appendRow([Utilities.getUuid(), q.id, u.email, keep_(u.name), keep_(t), new Date(), '', '', '', '', '', '', '', '']); return; }
      if (p.v[6]) throw new Error('A classmate already has your paragraph, so it can’t change now.');
      P.getRange(p.row, 5, 1, 2).setValues([[keep_(t), new Date()]]);
    });
  }
  if (act === 'peermark') change_(() => {
    const x = para(q.id); if (String(x.v[6]).toLowerCase() !== u.email || x.t.v[6]) throw new Error('That paragraph isn’t yours to mark any more.');
    if (x.v[12]) throw new Error('Your teacher has already sent this back.');
    if (!String(q.good || '').trim() || !String(q.next || '').trim()) throw new Error('Write something in both boxes first.');
    const ticks = Array.from({ length: x.t.n }, (_, i) => (q.ticks || [])[i] ? 1 : 0);
    P.getRange(x.row, 9, 1, 4).setValues([[keep_(JSON.stringify(ticks)), mark(q.good, STUDENT_WORDS), mark(q.next, STUDENT_WORDS), new Date()]]);
  });

  const full = teacher && !q.student, me = q.student ? '' : u.email, all = P.getDataRange().getValues().slice(1).filter(x => x[0]);
  const marks = x => ({ ticks: list_(x[8]), good: String(x[9]), next: String(x[10]) });
  return { ok: true, tasks: A.getDataRange().getValues().slice(1).filter(x => x[0] && String(x[1]) === y && (full || !x[6])).reverse().map(x => {
    const r = { id: String(x[0]), words: String(x[2]), ticks: list_(x[3]), posted: x[4], step: String(x[5]) }, L = all.filter(p => String(p[1]) === r.id);
    if (full) return Object.assign(r, { off: !!x[6], paras: L.map(p => Object.assign({ id: String(p[0]), email: String(p[2]), name: String(p[3]), words: String(p[4]), sent: p[5], marker: String(p[7]), done: !!p[11], back: p[12], held: !!p[13] }, marks(p))) });
    const mine = L.find(p => String(p[2]).toLowerCase() === me);
    r.mine = mine ? { words: String(mine[4]), sent: mine[5], taken: !!mine[6], held: !!mine[13] && !mine[6], back: mine[12] ? marks(mine) : null } : null;
    r.jobs = L.filter(p => me && String(p[6]).toLowerCase() === me).map(p => Object.assign({ id: String(p[0]), words: String(p[4]), done: !!p[11], back: !!p[12] }, marks(p)));
    return r;
  }) };
}
function list_(s) { try { const a = JSON.parse(s); return Array.isArray(a) ? a : []; } catch (e) { return []; } }

// ---- My notes
function notesSheet_() { return sheet_('Notes', ['Email', 'Name', 'Unit', 'Doc ID', 'Created']); }
function docUrl_(id) { return 'https://docs.google.com/document/d/' + id + '/edit'; }
function noteLinks_(email) { const r = {}; notesSheet_().getDataRange().getValues().slice(1).forEach(x => { if (String(x[0]).toLowerCase() === email && x[3]) r[String(x[2])] = docUrl_(x[3]); }); return r; }
// The student's notes Doc for a unit, made the first time. Making a Doc takes a few seconds and a whole class may start at once, so
// only the row in the Sheet is held under the lock (with no Doc ID yet), not the making.
function noteDoc_(u, unit) {
  const find = v => v.findIndex((x, i) => i && String(x[0]).toLowerCase() === u.email && String(x[2]) === unit);
  const have = withLock_(() => {
    const N = notesSheet_(), v = N.getDataRange().getValues(), i = find(v);
    if (i < 0) { N.appendRow([u.email, safe_(u.name), unit, '', new Date()]); return ''; }
    if (v[i][3]) return String(v[i][3]);
    if (Date.now() - new Date(v[i][4]).getTime() < 60000) throw new Error('Your notes Doc is still being made. Try again in a minute.');
    N.getRange(i + 1, 5).setValue(new Date());   // the last try didn't finish
    return '';
  });
  if (have) return have;
  const n = NOTE_UNITS[unit], d = DocumentApp.create(n[1] + ' · My notes · ' + u.name), id = d.getId();
  const top = d.getBody().getChild(0).asParagraph();
  top.setText(n[1] + ': my notes'); top.setHeading(DocumentApp.ParagraphHeading.TITLE);
  d.saveAndClose();
  const f = DriveApp.getFileById(id);
  f.moveTo(withLock_(() => folder_([n[0], n[1], 'My notes'])));
  f.addEditor(u.email);
  withLock_(() => { const N = notesSheet_(), i = find(N.getDataRange().getValues()); N.getRange(i + 1, 4).setValue(id); SpreadsheetApp.flush(); });
  return id;
}
function noteAdd_(id, note, section, list) {
  let d;
  try { d = DocumentApp.openById(id); } catch (e) { throw new Error('Couldn’t open your notes Doc. Try again, and tell your teacher if it keeps happening.'); }
  const b = d.getTabs()[0].asDocumentTab().getBody(), H = DocumentApp.ParagraphHeading, P = DocumentApp.ElementType.PARAGRAPH;
  const at = list.indexOf(section), heads = [];   // where the section headings are now (the student may have moved or added others)
  for (let i = 0; i < b.getNumChildren(); i++) {
    const c = b.getChild(i); if (c.getType() !== P) continue;
    const p = c.asParagraph(), t = p.getText().trim(), h = p.getHeading();
    if (h !== H.NORMAL && h !== H.TITLE && (t === section || list.indexOf(t) >= 0)) heads.push({ i, t });
  }
  const mine = heads.findIndex(x => x.t === section);
  const next = mine >= 0 ? heads[mine + 1] : at < 0 ? null : heads.find(x => list.indexOf(x.t) > at);
  let i = next ? next.i : b.getNumChildren();
  while (i > 1 && b.getChild(i - 1).getType() === P && !b.getChild(i - 1).asParagraph().getText().trim() && !b.getChild(i - 1).asParagraph().getNumChildren()) i--;   // skip back over empty lines
  const put = (t, h) => { const p = i < b.getNumChildren() ? b.insertParagraph(i, t) : b.appendParagraph(t); p.setHeading(h); i++; return p; };
  if (mine < 0) put(section, H.HEADING2);
  const lines = note.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  lines.forEach((t, k) => put(t, H.NORMAL).setSpacingAfter(k === lines.length - 1 ? 10 : 0));
  d.saveAndClose();
}

function folder_(names) {
  let f;
  const top = DriveApp.getFoldersByName(ROOT_FOLDER);
  f = top.hasNext() ? top.next() : DriveApp.createFolder(ROOT_FOLDER);
  names.forEach(n => { const it = f.getFoldersByName(n); f = it.hasNext() ? it.next() : f.createFolder(n); });
  return f;
}

// How many words a student has written, over every tab of the Doc. Lines that came with the template (or were copied from it, like the
// question prompts) don't count. given keeps each template's lines, so a class's Docs open their template only once.
function docLines_(id) {
  const all = [], add = t => { all.push(t.asDocumentTab().getBody().getText()); t.getChildTabs().forEach(add); };
  DocumentApp.openById(id).getTabs().forEach(add);
  return all.join('\n').split(/[\n\r\v]+/).map(s => s.trim()).filter(Boolean);
}
function docWords_(id, aid, given) {
  if (!given[aid]) {
    const tpl = ASSESS[aid] && ASSESS[aid].tpl;
    given[aid] = {};
    if (tpl) try { docLines_(tpl).forEach(s => { given[aid][s] = 1; }); } catch (e) {}
  }
  return docLines_(id).filter(s => !given[aid][s]).reduce((n, s) => n + s.split(/\s+/).length, 0);
}

// Makes a placeholder template the first time an assessment is used. Replace its contents with the real task any time.
function template_(aid) {
  if (ASSESS[aid].tpl) return ASSESS[aid].tpl;
  const P = PropertiesService.getScriptProperties();
  let id = P.getProperty('tpl_' + aid);
  if (id) { try { DriveApp.getFileById(id); return id; } catch (e) {} }
  const a = ASSESS[aid];
  const d = DocumentApp.create(a.course + ' ' + a.unit + (a.part ? ' ' + a.part : '') + ' · TEMPLATE');
  const b = d.getBody();
  b.appendParagraph(a.title).setHeading(DocumentApp.ParagraphHeading.TITLE);
  b.appendParagraph('Name: ');
  b.appendParagraph('Task').setHeading(DocumentApp.ParagraphHeading.HEADING1);
  b.appendParagraph('[Placeholder: the assessment task goes here.]');
  b.appendParagraph('Your answer').setHeading(DocumentApp.ParagraphHeading.HEADING1);
  b.appendParagraph('');
  d.saveAndClose();
  DriveApp.getFileById(d.getId()).moveTo(folder_(['Templates']));
  P.setProperty('tpl_' + aid, d.getId());
  return d.getId();
}

// Run once from the editor to approve the Drive and Docs permissions.
function setup() { folder_(['Templates']); Object.keys(ASSESS).forEach(template_); trackSheet_(); choicesSheet_(); classSheet_(); }

function verify_(tok) {
  if (!tok) throw new Error('Please sign in.');
  const cache = CacheService.getScriptCache();
  const key = 't' + Utilities.base64EncodeWebSafe(Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, tok)).slice(0, 40);
  let j = cache.get(key);
  if (!j) {
    const r = UrlFetchApp.fetch('https://oauth2.googleapis.com/tokeninfo?id_token=' + encodeURIComponent(tok), { muteHttpExceptions: true });
    if (r.getResponseCode() !== 200) throw new Error('Your sign-in has expired. Please sign in again.');
    j = r.getContentText();
    cache.put(key, j, 600);
  }
  const u = JSON.parse(j);
  if (u.aud !== CLIENT_ID || u.hd !== DOMAIN || String(u.email_verified) !== 'true' || Number(u.exp) * 1000 < Date.now()) {
    throw new Error('Please sign in with your GGHS school account.');
  }
  return { email: String(u.email).toLowerCase(), name: u.name || u.email };
}

// Page names like 4-2 may have been turned into dates by the Sheet: turn them back.
function pg_(v) {
  if (Object.prototype.toString.call(v) === '[object Date]') {
    return Utilities.formatDate(v, SpreadsheetApp.openById(SHEET_ID).getSpreadsheetTimeZone(), 'd-M');
  }
  return String(v);
}

function sheet_(name, headers) {
  const ss = SpreadsheetApp.openById(SHEET_ID);
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(headers); sh.setFrozenRows(1); }
  return sh;
}

// Keep typed text exactly as typed: not read as a spreadsheet formula, date or percentage.
function safe_(s) {
  s = String(s);
  const short = s.length <= 60 && /\d/.test(s) && !/^\d+(\.\d+)?$/.test(s);   // 8/10, 3-4 and 75% would become dates and numbers
  return /^[=+\-@]/.test(s) || (short && s[0] !== "'") ? "'" + s : s;
}

function withLock_(fn) {
  const l = LockService.getScriptLock();
  l.waitLock(15000);
  try { return fn(); } finally { SpreadsheetApp.flush(); l.releaseLock(); }   // write before the next request reads
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
