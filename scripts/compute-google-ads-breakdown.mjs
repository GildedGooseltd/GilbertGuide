/**
 * Guide Search row: paid capture only. Advertisement phone match is audit for HubSpot revert, not lead source. stdout JSON aggregates only.
 */
import fs from "fs";
import path from "path";

const DL = path.join(process.env.HOME || "", "Downloads");
const PAV = path.join(process.env.HOME || "", "Documents/Pav Law/HubSpot Data Upload");

function newestDownload(regex) {
  if (!fs.existsSync(DL)) return null;
  const hits = fs
    .readdirSync(DL)
    .filter(name => regex.test(name))
    .map(name => {
      const fp = path.join(DL, name);
      return { name, fp, mtime: fs.statSync(fp).mtimeMs };
    })
    .sort((a, b) => b.mtime - a.mtime);
  return hits[0] || null;
}

function parseAsOfFromStem(name, prefix) {
  const m = String(name || "").match(new RegExp(`^${prefix}_(\\d{2})-(\\d{2})-(\\d{4})`));
  if (!m) return null;
  return `${m[3]}-${m[1]}-${m[2]}`;
}

function listCallDetailFiles() {
  if (!fs.existsSync(DL)) return [];
  return fs
    .readdirSync(DL)
    .map(name => {
      const m = name.match(/^Call details \((\d+)\)\.csv$/);
      if (!m) return null;
      const fp = path.join(DL, name);
      return { name, fp, n: Number(m[1]), mtime: fs.statSync(fp).mtimeMs };
    })
    .filter(Boolean)
    .sort((a, b) => a.n - b.n);
}

function parseCsv(text) {
  const rows = [];
  let i = 0;
  const len = text.length;
  const row = [];
  let field = "";
  let inQ = false;
  while (i < len) {
    const c = text[i];
    if (inQ) {
      if (c === '"') {
        if (text[i + 1] === '"') {
          field += '"';
          i += 2;
          continue;
        }
        inQ = false;
        i += 1;
        continue;
      }
      field += c;
      i += 1;
      continue;
    }
    if (c === '"') {
      inQ = true;
      i += 1;
      continue;
    }
    if (c === ",") {
      row.push(field);
      field = "";
      i += 1;
      continue;
    }
    if (c === "\r") {
      row.push(field);
      rows.push([...row]);
      row.length = 0;
      field = "";
      i += text[i + 1] === "\n" ? 2 : 1;
      continue;
    }
    if (c === "\n") {
      row.push(field);
      rows.push([...row]);
      row.length = 0;
      field = "";
      i += 1;
      continue;
    }
    field += c;
    i += 1;
  }
  if (field.length || row.length) {
    row.push(field);
    rows.push([...row]);
  }
  return rows;
}

function readRows(fp) {
  return parseCsv(fs.readFileSync(fp, "utf8"));
}

function hidx(header, names) {
  for (const n of names) {
    const i = header.findIndex(
      x => String(x || "").trim().toLowerCase() === n.toLowerCase()
    );
    if (i >= 0) return i;
  }
  return -1;
}

function last10(phone) {
  const d = String(phone || "").replace(/\D/g, "");
  return d.length >= 10 ? d.slice(-10) : "";
}

function parseMoney(s) {
  const n = Number(String(s || "").replace(/[$,]/g, ""));
  return Number.isFinite(n) ? n : 0;
}

function parseCreatedMonth(s) {
  const raw = String(s || "").trim();
  const iso = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const names = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  if (iso) {
    return { year: Number(iso[1]), month: names[Number(iso[2]) - 1] };
  }
  const m = raw.match(/(\d{1,2})\/(\d{1,2})\/(\d{2,4})/);
  if (!m) return null;
  let y = Number(m[3]);
  if (y < 100) y += 2000;
  return { year: y, month: names[Number(m[1]) - 1] };
}

function isSearchCallCampaign(camp) {
  const s = String(camp || "").trim();
  if (/^HS:/i.test(s)) return true;
  if (/\|\s*Search\s*\|/i.test(s) || /Search\s*\|\s*Calls/i.test(s)) return true;
  return false;
}

function isYtd2026(created) {
  const p = parseCreatedMonth(created);
  return !!(p && p.year === 2026);
}

function isMayNov2026(created) {
  const p = parseCreatedMonth(created);
  if (!p || p.year !== 2026) return false;
  const order = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec"
  ];
  const i = order.indexOf(p.month);
  return i >= 4 && i <= 10;
}

function aggSlice(clients) {
  let trustSum = 0;
  let feeSum = 0;
  let withFeeN = 0;
  let ytd2026TrustClients = 0;
  let ytd2026TrustSum = 0;
  let ytd2026FeeSum = 0;
  let ytd2026WithFeeN = 0;
  let mayNov2026TrustClients = 0;
  let mayNov2026TrustSum = 0;
  let mayNov2026FeeSum = 0;
  let mayNov2026WithFeeN = 0;
  for (const c of clients) {
    trustSum += c.trust;
    if (c.fee > 0) {
      feeSum += c.fee;
      withFeeN += 1;
    }
    if (c.ytd2026) {
      ytd2026TrustClients += 1;
      ytd2026TrustSum += c.trust;
      if (c.fee > 0) {
        ytd2026FeeSum += c.fee;
        ytd2026WithFeeN += 1;
      }
    }
    if (c.mayNov) {
      mayNov2026TrustClients += 1;
      mayNov2026TrustSum += c.trust;
      if (c.fee > 0) {
        mayNov2026FeeSum += c.fee;
        mayNov2026WithFeeN += 1;
      }
    }
  }
  return {
    trustClients: clients.length,
    trustSum: Math.round(trustSum),
    feeSum: Math.round(feeSum),
    withFeeN,
    ytd2026TrustClients,
    ytd2026TrustSum: Math.round(ytd2026TrustSum),
    ytd2026FeeSum: Math.round(ytd2026FeeSum),
    ytd2026WithFeeN,
    mayNov2026TrustClients,
    mayNov2026TrustSum: Math.round(mayNov2026TrustSum),
    mayNov2026FeeSum: Math.round(mayNov2026FeeSum),
    mayNov2026WithFeeN
  };
}

const contactHit = newestDownload(/^Contact_\d{2}-\d{2}-\d{4}.*\.csv$/i);
const caseBalHit = newestDownload(/^Case_balance_summary_\d{2}-\d{2}-\d{4}.*\.csv$/i);
const leadsHit = newestDownload(/^Leads_referral_\d{2}-\d{2}-\d{4}.*\.csv$/i);
if (!contactHit || !caseBalHit || !leadsHit) {
  console.error("Missing Contact, Case_balance_summary, or Leads_referral in Downloads");
  process.exit(1);
}
const pullAsOf =
  parseAsOfFromStem(contactHit.name, "Contact") ||
  parseAsOfFromStem(leadsHit.name, "Leads_referral") ||
  "unknown";

// Contacts
const cRows = readRows(contactHit.fp);
const cHdr = cRows[0];
const contacts = [];
const phoneToContactIds = new Map();
const emailToId = new Map();
for (let r = 1; r < cRows.length; r++) {
  const row = cRows[r];
  const disp = row[hidx(cHdr, ["Client Disposition"])];
  if (String(disp || "").trim() === "Blacklist") continue;
  const trust = parseMoney(row[hidx(cHdr, ["Trust balance"])]);
  if (!(trust > 0)) continue;
  const email = String(row[hidx(cHdr, ["Email"])] || "")
    .trim()
    .toLowerCase();
  const fn = String(row[hidx(cHdr, ["First name"])] || "").trim();
  const ln = String(row[hidx(cHdr, ["Last name"])] || "").trim();
  const created = row[hidx(cHdr, ["Created date"])];
  const phones = new Set();
  for (const col of ["Cell phone", "Work phone", "Home phone"]) {
    const p = last10(row[hidx(cHdr, [col])]);
    if (p) phones.add(p);
  }
  const id = email || `phone:${[...phones].sort().join("|")}`;
  const rec = {
    id,
    email,
    fn,
    ln,
    trust,
    fee: 0,
    ytd2026: isYtd2026(created),
    mayNov: isMayNov2026(created),
    phones,
    flags: {
      searchCalls: false,
      ntguiltPaidForms: false,
      myCaseGooglePpc: false,
      ppcPack: false,
      advertisement: false
    }
  };
  contacts.push(rec);
  if (email) emailToId.set(email, id);
  for (const p of phones) {
    if (!phoneToContactIds.has(p)) phoneToContactIds.set(p, new Set());
    phoneToContactIds.get(p).add(id);
  }
}

function markPhones(phones, flag) {
  const ids = new Set();
  for (const p of phones) {
    const set = phoneToContactIds.get(p);
    if (set) set.forEach(x => ids.add(x));
  }
  for (const id of ids) {
    const c = contacts.find(x => x.id === id);
    if (c) c.flags[flag] = true;
  }
  return ids.size;
}

function markEmails(emails, flag) {
  for (const em of emails) {
    const id = emailToId.get(em);
    if (!id) continue;
    const c = contacts.find(x => x.id === id);
    if (c) c.flags[flag] = true;
  }
}

// Fees
const balRows = readRows(caseBalHit.fp);
const bHdr = balRows[0];
const biName = hidx(bHdr, ["Billing Contact"]);
const biTotal = hidx(bHdr, ["Total"]);
const feeByName = new Map();
for (let r = 1; r < balRows.length; r++) {
  const name = String(balRows[r][biName] || "").trim().toLowerCase();
  const t = parseMoney(balRows[r][biTotal]);
  if (!name) continue;
  feeByName.set(name, (feeByName.get(name) || 0) + t);
}
const piFee = hidx(cHdr, ["Pre-Trial Flat Fee"]);
for (const c of contacts) {
  const key = `${c.fn} ${c.ln}`.trim().toLowerCase();
  let fee = feeByName.get(key) || 0;
  if (!(fee > 0)) {
    const row = cRows.find(
      (row, i) =>
        i > 0 &&
        String(row[hidx(cHdr, ["Email"])] || "")
          .trim()
          .toLowerCase() === c.email
    );
    if (row) fee = parseMoney(row[piFee]);
  }
  c.fee = Math.round(fee);
}

// Leads
const lRows = readRows(leadsHit.fp);
const lHdr = lRows[0];
const liPh = hidx(lHdr, ["Phone number"]);
const liRef = hidx(lHdr, ["Referral source"]);
const advPhones = new Set();
const ppcPhones = new Set();
let advRows = 0;
let advConv = 0;
const liConv = hidx(lHdr, ["Conversion date"]);
for (let r = 1; r < lRows.length; r++) {
  const ph = last10(lRows[r][liPh]);
  const ref = String(lRows[r][liRef] || "").trim();
  if (!ref) continue;
  if (ref === "Advertisement") {
    advRows++;
    if (ph) advPhones.add(ph);
    if (String(lRows[r][liConv] || "").trim()) advConv++;
  }
  if (!ph || !ref) continue;
  if (ref === "Google PPC" || ref === "Google Ads") ppcPhones.add(ph);
}
markPhones(advPhones, "advertisement");
markPhones(ppcPhones, "myCaseGooglePpc");

// PPC pack
const ppcRows = readRows(path.join(DL, "PPC-Lead-Source-all-phones-10-08-2026.csv"));
const pHdr = ppcRows[0];
const ppcEmails = new Set();
const ppcPackPhones = new Set();
for (let r = 1; r < ppcRows.length; r++) {
  const em = String(ppcRows[r][hidx(pHdr, ["Email"])] || "")
    .trim()
    .toLowerCase();
  const ph = last10(ppcRows[r][hidx(pHdr, ["Phone Number"])]);
  if (em) ppcEmails.add(em);
  if (ph) ppcPackPhones.add(ph);
}
markPhones(ppcPackPhones, "ppcPack");
markEmails(ppcEmails, "ppcPack");

// Call details · all numbered exports on disk
const callPhones = new Set();
const callDetailFiles = listCallDetailFiles().filter(f => f.n >= 35);
for (const { fp } of callDetailFiles) {
  const rows = readRows(fp);
  let hdrIdx = rows.findIndex(r =>
    r.some(c => String(c).trim() === "Campaign")
  );
  if (hdrIdx < 0) continue;
  const hdr = rows[hdrIdx];
  const ci = hidx(hdr, ["Campaign"]);
  const pi = hidx(hdr, ["Caller phone number"]);
  for (let r = hdrIdx + 1; r < rows.length; r++) {
    const camp = String(rows[r][ci] || "");
    if (!isSearchCallCampaign(camp)) continue;
    const ph = last10(rows[r][pi]);
    if (ph) callPhones.add(ph);
  }
}
markPhones(callPhones, "searchCalls");

// Forms
const formPaidEmails = new Set();
const formNtguiltEmails = new Set();
const formFiles = [
  "hubspot-form-submissions-ntguilt-auto-inquiry-2026-11-19.csv",
  "hubspot-form-submissions-ntguilt-auto-inquiry-2026-11-05.csv",
  "hubspot-form-submissions-primary-intake-form-2026-11-19.csv",
  "hubspot-form-submissions-intake-form-2026-11-05.csv",
  "hubspot-form-submissions-intake-form-2026-07-16.csv"
];
for (const fn of formFiles) {
  const fp = path.join(DL, fn);
  if (!fs.existsSync(fp)) continue;
  const rows = readRows(fp);
  const hdr = rows[0];
  const ei = hidx(hdr, ["Contact email", "Email"]);
  const isNtg = /ntguilt-auto/i.test(fn);
  for (let r = 1; r < rows.length; r++) {
    const row = rows[r];
    const em = String(row[ei] || "")
      .trim()
      .toLowerCase();
    if (!em) continue;
    const blob = row.join(" ").toLowerCase();
    if (isNtg) formNtguiltEmails.add(em);
    else if (
      /gclid|utm_medium=cpc|utm_source=adwords|hsa_|gad_/.test(blob)
    ) {
      formPaidEmails.add(em);
    }
  }
}
markEmails(formNtguiltEmails, "ntguiltPaidForms");
for (const em of formPaidEmails) {
  const id = emailToId.get(em);
  if (!id) continue;
  const c = contacts.find(x => x.id === id);
  if (c) c.flags.ntguiltPaidForms = true;
}

function inSearchPpcBucket(c) {
  return (
    c.flags.searchCalls ||
    c.flags.ntguiltPaidForms ||
    c.flags.myCaseGooglePpc ||
    c.flags.ppcPack
  );
}

function advertisementOnlySigned(c) {
  return c.flags.advertisement && !inSearchPpcBucket(c);
}

const byId = new Map();
for (const c of contacts) byId.set(c.id, c);

const searchClients = [...byId.values()].filter(inSearchPpcBucket);
const advertisementOnlyClients = [...byId.values()].filter(advertisementOnlySigned);

function pathSlice(pred) {
  return aggSlice([...byId.values()].filter(pred));
}

let active2026TrustClients = 0;
let active2026TrustSum = 0;
for (const c of contacts) {
  if (c.ytd2026) {
    active2026TrustClients += 1;
    active2026TrustSum += c.trust;
  }
}

const out = {
  asOf: pullAsOf,
  pullMeta: {
    contact: contactHit.name,
    caseBalance: caseBalHit.name,
    leadsReferral: leadsHit.name,
    callDetails: callDetailFiles.map(f => f.name)
  },
  active2026Trust: {
    clients: active2026TrustClients,
    trustSum: Math.round(active2026TrustSum)
  },
  displayName: "Search",
  searchPpc: aggSlice(searchClients),
  searchPpcPaidCaptureOnly: aggSlice(searchClients),
  leadsAdvertisementNotInBucket: {
    ...aggSlice(advertisementOnlyClients),
    leadsExport: {
      advertisementRows: advRows,
      advertisementWithConversion: advConv,
      advertisementPhones: [...advPhones].length
    }
  },
  bySignalOverlap: {
    searchCalls: pathSlice(c => c.flags.searchCalls),
    ntguiltPaidForms: pathSlice(c => c.flags.ntguiltPaidForms),
    myCaseGooglePpc: pathSlice(c => c.flags.myCaseGooglePpc),
    ppcPack: pathSlice(c => c.flags.ppcPack),
    leadsAdvertisement: pathSlice(c => c.flags.advertisement)
  }
};

console.log(JSON.stringify(out, null, 2));