// Stupid Pots: answers server (Google Apps Script; writes to the "Stupid Pots answers" Sheet)
// Deploy > New deployment > Web app > Execute as: Me > Who has access: Anyone
// Only signed-in @gghs.school.nz Google accounts are accepted: every request carries a Google sign-in token that is checked here.

const CLIENT_ID = '769994313570-m1hrs55qfpdh6ukbcm2v7kf3absuae1j.apps.googleusercontent.com';
const DOMAIN = 'gghs.school.nz';
const TEACHERS = ['nic.taewa@gghs.school.nz'];
const SHEET_ID = '1X0dhPh3MNI4Z8yZOIB1F7gCkzYl_sld3D5T7FH3eumk';  // the "Stupid Pots answers" Sheet

function doGet() {
  return ContentService.createTextOutput('Stupid Pots answers server is running.');
}

function doPost(e) {
  try {
    const q = JSON.parse(e.postData.contents);
    const u = verify_(q.token);
    const teacher = TEACHERS.indexOf(u.email) >= 0;
    const S = sheet_('Students', ['Email', 'Name', 'Class', 'First seen', 'Last seen', 'Visits']);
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
          r.push({ time: v[i][0], page: pg_(v[i][3]), title: v[i][4], task: v[i][5], answer: v[i][6], mark: v[i][7], comment: v[i][8], marked: v[i][9] });
        }
      }
      return out_({ ok: true, items: r });
    }

    if (q.action === 'list') {
      if (!teacher) throw new Error('Teachers only.');
      const v = W.getDataRange().getValues(), r = [];
      for (let i = 1; i < v.length; i++) {
        r.push({ row: i + 1, time: v[i][0], email: v[i][1], name: v[i][2], page: pg_(v[i][3]), title: v[i][4], task: v[i][5], answer: v[i][6], mark: v[i][7], comment: v[i][8], marked: v[i][9] });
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

    throw new Error('Unknown action.');
  } catch (err) {
    return out_({ ok: false, error: String(err && err.message || err) });
  }
}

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

// Stop typed text being read as a spreadsheet formula.
function safe_(s) {
  s = String(s);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function withLock_(fn) {
  const l = LockService.getScriptLock();
  l.waitLock(15000);
  try { return fn(); } finally { l.releaseLock(); }
}

function out_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
