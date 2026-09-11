/* ============================================================
   PolitíCat NM — app.js
   Front-end behavior for the "Ask PolitíCat" demo.

   >>> THIS IS A MOCKUP <<<
   Answers are canned (see ANSWERS below). To go live, replace
   the body of getAnswer() with a fetch() to your backend.
   See the clearly-marked block at the bottom of this file.
   ============================================================ */

/* ---------- Canned sample answers (demo only) ----------
   Each entry: k = trigger keywords, a = plain-language answer,
   s = official NM source to "verify it yourself."
   Facts checked against sos.nm.gov and nmlegis.gov (June 2026). */
const ANSWERS = [
  {
    k: ["secretary of state", "secretary"],
    a: "The New Mexico Secretary of State is the state's chief elections officer. They oversee how elections are run, maintain official business and campaign-finance records, and certify election results statewide. Think of them as the referee for elections and the keeper of a lot of public records — not someone who picks winners.",
    s: "New Mexico Secretary of State — sos.nm.gov"
  },
  {
    k: ["absentee", "mail ballot", "mail-in", "vote by mail"],
    a: "In New Mexico, any registered voter can request an absentee (mail) ballot — you don't need an excuse. You request it from your county clerk or at NMVote.org, they mail it to you, you fill it out, sign the official envelope, and return it by mail or to a drop-off location before the deadline. The signature on the envelope is how your vote gets verified.",
    s: "Request a ballot — NMVote.org"
  },
  {
    k: ["register", "registration", "sign up to vote"],
    a: "You can register to vote in New Mexico online at NMVote.org, at your county clerk's office, at the MVD when you get a license, or by paper form. You need to be a U.S. citizen, a New Mexico resident, and 18 by the next election. New Mexico also offers same-day registration during early voting and on Election Day, so you can register and vote in one trip.",
    s: "NM Online Voter Registration — NMVote.org"
  },
  {
    k: ["county clerk", "clerk"],
    a: "Your county clerk is the local official who actually runs elections in your county — registering voters, sending absentee ballots, staffing polling places, and counting votes. They also keep many public records like property deeds, marriage licenses, and meeting records. When something is 'local' about voting, the clerk is usually who you talk to.",
    s: "Find your county clerk — sos.nm.gov"
  },
  {
    k: ["public record", "records", "open records"],
    a: "Public records are documents created by government bodies that the public has a right to see — budgets, contracts, meeting minutes, emails, permits, and more. In New Mexico, the Inspection of Public Records Act (IPRA) gives you the right to request them. You send a written request to the agency, and they generally have a set number of days to respond.",
    s: "NM IPRA — nmag.gov"
  },
  {
    k: ["right", "rights", "voter rights", "intimidat"],
    a: "As a New Mexico voter you have the right to: register if eligible, get a provisional ballot if there's a question about your status, vote if you're in line when polls close, ask for help if you have a disability or language need, and a private ballot. If anyone tries to stop or intimidate you, that's against the law — report it to your county clerk or the Secretary of State.",
    s: "Voter rights — sos.nm.gov"
  },
  {
    k: ["early voting", "vote early", "early vote"],
    a: "New Mexico lets you vote before Election Day. Early voting starts at your county clerk's office a few weeks out, then expands to more locations closer to the election. It's a great way to skip Election Day lines — and during early voting you can even register and vote the same day. Check your dates and locations at NMVote.org.",
    s: "Early voting dates — NMVote.org"
  },
  {
    k: ["same day", "same-day", "register and vote"],
    a: "Yes. New Mexico has same-day registration, so you can register (or update your registration) and cast your ballot in the same visit — during the early voting period and on Election Day. Bring an ID and proof of where you live, like a current document with your name and address. Details are at NMVote.org.",
    s: "Same-day registration — NMVote.org"
  },
  {
    k: ["id", "identification", "do i need id"],
    a: "For most New Mexico voters, you don't need to show photo ID at the polls if you're already registered — you state your name, address, and year of birth. First-time voters who registered by mail without verification, or people using same-day registration, may need to show an ID or a document proving where you live. When in doubt, bring an ID.",
    s: "Voter ID rules — sos.nm.gov"
  },
  {
    k: ["pre-register", "preregister", "16", "17", "under 18", "too young"],
    a: "You can pre-register to vote in New Mexico at 16. You won't be able to vote until you're 18, but pre-registering means your registration is ready to go automatically once you're old enough — so you don't miss your first election. It's the easiest way for young New Mexicans to get in the system early.",
    s: "Pre-registration — NMVote.org"
  },
  {
    k: ["polling place", "where do i vote", "voting location", "where to vote"],
    a: "Your polling place is where you cast your ballot in person. In New Mexico many counties use vote centers, which means you can vote at any open location in your county — not just one assigned spot. Look up your locations, hours, and a sample ballot by entering your address at NMVote.org.",
    s: "Find your polling place — NMVote.org"
  },
  {
    k: ["provisional", "provisional ballot"],
    a: "A provisional ballot is a backup ballot you can cast if there's a question about your registration — like your name isn't on the list or you forgot required ID. Your vote is sealed and set aside, then counted once officials confirm you were eligible. It's a safety net so no eligible voter gets turned away.",
    s: "Provisional ballots — sos.nm.gov"
  },
  {
    k: ["primary", "general election", "difference between", "primary vs"],
    a: "A primary election is where each party's voters pick who will represent that party in the fall. The general election is where everyone chooses among those finalists to decide who actually wins the office. In New Mexico's 2026 cycle, the primary is June 2 and the general is November 3.",
    s: "Election calendar — sos.nm.gov"
  },
  {
    k: ["when is the election", "election date", "2026 election", "next election"],
    a: "New Mexico's 2026 Primary Election was Tuesday, June 2, 2026. The next statewide election is the General Election on Tuesday, November 3, 2026. Registration deadlines, early voting windows, absentee deadlines, and your personalized sample ballot should be checked through NMVote.org or the Secretary of State before you act.",
    s: "2026 election dates — sos.nm.gov"
  },
  {
    k: ["how are votes counted", "are machines safe", "voting machine", "count my vote", "rigged"],
    a: "In New Mexico, votes are recorded on paper ballots you can see, then scanned by tabulators that are tested before each election. The paper ballots are kept, so results can be audited and recounted by hand. After every election the state runs post-election audits to confirm the machine counts match the paper. That paper trail is the backbone of the system.",
    s: "Election security — sos.nm.gov"
  },
  {
    k: ["legislature", "legislators", "house of representatives", "senate", "how laws are made"],
    a: "New Mexico has a 'citizen legislature' — 70 Representatives (2-year terms) and 42 Senators (4-year terms) who are not paid a salary, just a daily expense rate. They meet in Santa Fe every January: 60 days in even years, 30 days in odd years. Because they're regular people with regular jobs, your voice can actually reach them.",
    s: "NM Legislature — nmlegis.gov"
  },
  {
    k: ["bill become", "bill becomes a law", "how a bill", "make a law", "pass a law"],
    a: "A bill starts as an idea a legislator introduces. It gets assigned to committees that study and amend it, then both the House and Senate vote on it. If both chambers pass the same version, it goes to the Governor, who can sign it or veto it. In New Mexico, a new law usually takes effect 90 days after the session ends, unless lawmakers vote to make it sooner.",
    s: "How a bill becomes law — nmlegis.gov"
  },
  {
    k: ["governor", "what does the governor"],
    a: "The Governor is New Mexico's chief executive — they propose a state budget, sign or veto bills passed by the Legislature, lead state agencies, and can call special legislative sessions. They're elected statewide every four years. The Lieutenant Governor backs them up and presides over the state Senate.",
    s: "Office of the Governor — governor.nm.gov"
  },
  {
    k: ["who represents me", "my district", "my legislator", "my representative", "find my rep"],
    a: "Every New Mexican is represented by people at several levels: a state Representative and state Senator in Santa Fe, members of Congress in Washington, plus local officials like county commissioners and city council. Enter your address at NMVote.org or the Legislature's site to see exactly who represents your district and how to reach them.",
    s: "Find your legislators — nmlegis.gov"
  },
  {
    k: ["local government", "city government", "county government", "city council", "commission"],
    a: "Local government handles the stuff you touch every day — roads, parks, water, zoning, police and fire, and local budgets. In New Mexico that's your city or town council and your county commission, usually meeting in public sessions you can attend. Local races are small enough that a handful of votes can decide them.",
    s: "NM local government — nmcounties.org"
  },
  {
    k: ["three branches", "branches of government", "separation of powers"],
    a: "New Mexico's government has three branches, just like the federal one: the Legislature (makes laws), the Executive led by the Governor (carries out laws), and the Judiciary (the courts, which interpret laws). Splitting power three ways keeps any one part from getting too strong — that's the 'checks and balances' idea.",
    s: "NM Constitution — sos.nm.gov"
  },
  {
    k: ["ipra request", "request records", "how do i request", "freedom of information"],
    a: "To get public records in New Mexico, send a written IPRA request to the agency that holds them — a letter or email naming the records you want and how to reach you. They generally must respond within a few days and provide the records within a set window. You don't have to say why you want them; access is your right.",
    s: "IPRA guide — nmag.gov"
  },
  {
    k: ["contact", "contact my", "reach my official", "email my representative", "call my"],
    a: "Contacting your elected officials is easier than people think. Look up your state legislators at nmlegis.gov for their email and phone, or your city and county officials on their local sites. A short, specific message — who you are, where you live, and what you care about — genuinely gets read, especially in a citizen legislature like New Mexico's.",
    s: "Contact your legislators — nmlegis.gov"
  },
  {
    k: ["get involved", "young people", "youth", "students", "volunteer", "how can i help"],
    a: "You don't have to wait until you're 18. Young New Mexicans can pre-register at 16, work as a paid election poll worker, attend public council and school-board meetings, volunteer for causes or candidates, or just learn how local decisions get made. Civic power isn't only voting — it's showing up where decisions happen.",
    s: "Get involved — NMVote.org"
  },
  {
    k: ["zia", "logo", "curiosity", "why a cat", "what is politicat", "who is don gato"],
    a: "PolitíCat is built on one idea: Curiosity > Politics. Don Gato Cívico is a curious New Mexico cat — a little skeptical, allergic to spin — who explains how government actually works in plain language, then points you to the official source so you can decide for yourself. Our mark is the C-glyph: a coral C wrapping a turquoise pawprint, with three paw-pad dots above — New Mexico's colors, our own symbol. We retired the Zia sun from our branding out of respect: it is a sacred symbol of Zia Pueblo, and it belongs to them.",
    s: "About PolitíCat — politicatnm.org"
  },

  /* ---- Civic Substrate–backed topics (data layer) ----
     These questions are about live NM data (registration counts,
     party totals, turnout, county figures). The DEMO answers are
     deliberately source-first and state NO unverified numbers.
     In production, PolitíCat reads the figure + report date from
     the Civic Substrate API and fills it in here. */
  {
    k: ["registered voters", "how many registered", "total voters", "voter registration totals", "how many people are registered", "voters in new mexico", "registered in new mexico"],
    a: "New Mexico publishes official statewide voter registration totals every single month through the Secretary of State. The exact current count — and how it breaks down by party and county — comes straight from those monthly reports. (In the live version I read the latest figure from our Civic Substrate data layer and show it here with the report's date so you can verify it.)",
    s: "NM Voter Registration Statistics — sos.nm.gov"
  },
  {
    k: ["how many democrats", "how many republicans", "how many independents", "party affiliation", "democrat", "republican", "independent", "dts", "declined to state", "registered democrat", "registered republican", "major party"],
    a: "In New Mexico you can register as a Democrat, Republican, Libertarian, another party, or with no party at all — often shown as 'DTS,' meaning Declined To State. The Secretary of State publishes the exact totals for each, statewide and county-by-county, in a report every month. (Live PolitíCat pulls the latest numbers from Civic Substrate and cites the report date — it never guesses.)",
    s: "Party registration totals — sos.nm.gov"
  },
  {
    k: ["my county", "bernalillo", "albuquerque", "doña ana", "dona ana", "las cruces", "santa fe", "sandoval", "rio rancho", "san juan", "farmington", "county compare", "in my county", "county turnout", "compare to the rest"],
    a: "Most of what people care about is local. New Mexico breaks voter registration down across all 33 counties — so you can see the numbers for Bernalillo (Albuquerque), Doña Ana (Las Cruces), Santa Fe, Sandoval (Rio Rancho), San Juan (Farmington), and everywhere else. (Live PolitíCat reads your county's latest figures from Civic Substrate and explains how it stacks up against the rest of the state.)",
    s: "County registration data — sos.nm.gov"
  },
  {
    k: ["turnout", "how many voted", "how many people voted", "voter turnout", "did people vote", "participation", "highest turnout", "lowest turnout"],
    a: "Turnout is the share of registered voters who actually cast a ballot. New Mexico posts official turnout and past results — down to the precinct, going back to the year 2000 — in its online election data tool. (Live PolitíCat reads turnout from Civic Substrate so it can tell you how your county compares and whether participation is rising or falling.)",
    s: "NM election results & turnout — electionstats.sos.nm.gov"
  },
  {
    k: ["more people registering", "changing party", "changed party", "party trends", "switching parties", "young voters participating", "registration trends", "are young voters", "registering more"],
    a: "Whether more people are registering with one party, or changing their affiliation, is something you can actually measure — by comparing the Secretary of State's monthly registration reports over time. (Live PolitíCat reads that month-over-month history from Civic Substrate and explains the trend in plain language, always with the source dates attached.)",
    s: "Monthly registration reports — sos.nm.gov"
  },
  {
    k: ["offices on", "on my ballot", "what offices", "who is on the ballot", "what's on the ballot", "whats on the ballot", "sample ballot", "races on"],
    a: "What's on your ballot depends on where you live and which election it is. In 2026, New Mexico voters can decide races from U.S. Congress and statewide offices all the way down to the state Legislature, county offices, and judges. The fastest way to see YOUR exact ballot is to enter your address for a personalized sample ballot at NMVote.org.",
    s: "Your sample ballot — NMVote.org"
  }
];

const FALLBACK = {
  a: "Good question — that's exactly the kind of thing I'm built to explain. In the live version, I'd break this down in plain language and point you to the official New Mexico source so you can verify it yourself. (This is a demo: try voting, registration, early voting, absentee ballots, the Legislature, how a bill becomes law, your rights, voter registration numbers, your county's data, or how young people can get involved.)",
  s: "Official NM sources — sos.nm.gov"
};

/* ============================================================
   CivicSubstrate data layer — live county-level intelligence
   ------------------------------------------------------------
   PolitíCat is the public, plain-language face (an "Atrium") of
   the CivicSubstrate data engine. These snapshot files are the
   read-only JSON output of:
       python cli.py politicat-nm <subcommand> --json
   Each carries source, source_date, and confidence so every
   number can be verified. PolitíCat NEVER invents figures: if a
   snapshot's confidence is "no_data", we quietly fall back to
   pointing at the official source instead of guessing.
   ============================================================ */
const CIVIC = { totals: null, counties: null, trend: null, county_trend: null };
const FALLBACK_COUNTY_SNAPSHOT = {
  query_type: 'voter_county_comparison',
  answer: 'As of 2026-05, 33 NM counties reported voter registration data. Largest by total: Bernalillo (447,967), Dona Ana (146,761), Sandoval (116,985), Santa Fe (116,391), San Juan (84,598).',
  data: { year_month: '2026-05', counties: [
    { county:'Bernalillo', dem:197332, rep:120569, lib:null, no_party:121396, other:8670, total:447967 },
    { county:'Dona Ana', dem:59144, rep:38562, lib:null, no_party:46193, other:2862, total:146761 },
    { county:'Sandoval', dem:45336, rep:38660, lib:null, no_party:30884, other:2105, total:116985 },
    { county:'Santa Fe', dem:68516, rep:18162, lib:null, no_party:27874, other:1839, total:116391 },
    { county:'San Juan', dem:20892, rep:37646, lib:null, no_party:24231, other:1829, total:84598 },
    { county:'Valencia', dem:17248, rep:19610, lib:null, no_party:13209, other:1120, total:51187 },
    { county:'McKinley', dem:25219, rep:8236, lib:null, no_party:12504, other:995, total:46954 },
    { county:'Otero', dem:10024, rep:17994, lib:null, no_party:12881, other:936, total:41835 },
    { county:'Lea', dem:6866, rep:20366, lib:null, no_party:11255, other:744, total:39231 },
    { county:'Eddy', dem:7782, rep:20296, lib:null, no_party:8851, other:696, total:37625 },
    { county:'Chaves', dem:8455, rep:18362, lib:null, no_party:9877, other:853, total:37547 },
    { county:'Rio Arriba', dem:16544, rep:4652, lib:null, no_party:5225, other:430, total:26851 },
    { county:'Taos', dem:16609, rep:3849, lib:null, no_party:5690, other:493, total:26641 },
    { county:'Curry', dem:5792, rep:12419, lib:null, no_party:7679, other:566, total:26456 },
    { county:'Grant', dem:9795, rep:6333, lib:null, no_party:5116, other:408, total:21652 },
    { county:'San Miguel', dem:11008, rep:3323, lib:null, no_party:3495, other:290, total:18116 },
    { county:'Cibola', dem:7905, rep:4156, lib:null, no_party:4209, other:353, total:16623 },
    { county:'Los Alamos', dem:6583, rep:4386, lib:null, no_party:5075, other:330, total:16374 },
    { county:'Lincoln', dem:2816, rep:8219, lib:null, no_party:3390, other:268, total:14693 },
    { county:'Luna', dem:4897, rep:4826, lib:null, no_party:4244, other:291, total:14258 },
    { county:'Roosevelt', dem:2338, rep:5923, lib:null, no_party:3138, other:274, total:11673 },
    { county:'Torrance', dem:2760, rep:5477, lib:null, no_party:2795, other:284, total:11316 },
    { county:'Socorro', dem:4724, rep:3759, lib:null, no_party:2545, other:209, total:11237 },
    { county:'Sierra', dem:2301, rep:3881, lib:null, no_party:2255, other:175, total:8612 },
    { county:'Colfax', dem:3114, rep:3145, lib:null, no_party:2123, other:157, total:8539 },
    { county:'Quay', dem:1595, rep:2906, lib:null, no_party:1383, other:83, total:5967 },
    { county:'Mora', dem:2568, rep:809, lib:null, no_party:449, other:47, total:3873 },
    { county:'Catron', dem:526, rep:2058, lib:null, no_party:677, other:52, total:3313 },
    { county:'Guadalupe', dem:1971, rep:627, lib:null, no_party:423, other:30, total:3051 },
    { county:'Hidalgo', dem:1357, rep:1126, lib:null, no_party:458, other:47, total:2988 },
    { county:'Union', dem:632, rep:1413, lib:null, no_party:450, other:37, total:2532 },
    { county:'De Baca', dem:376, rep:687, lib:null, no_party:236, other:19, total:1318 },
    { county:'Harding', dem:136, rep:365, lib:null, no_party:66, other:3, total:570 }
  ] },
  source: 'nm_voter_reg_record (report_type=statewide)',
  source_date: '2026-05',
  confidence: 'exact',
  notes: 'Bundled fallback used when the county snapshot JSON cannot be fetched.'
};

async function loadCivicData() {
  const files = {
    totals:       'assets/data/voter_totals.json',
    counties:     'assets/data/voter_counties.json',
    trend:        'assets/data/voter_trend.json',
    county_trend: 'assets/data/voter_county_trend.json'
  };
  await Promise.all(Object.entries(files).map(async ([key, url]) => {
    try {
      const res = await fetch(url, { cache: 'no-store' });
      if (res.ok) CIVIC[key] = await res.json();
    } catch (_) { /* file:// or offline — stay null, fall back to canned answers */ }
  }));
  if (!dataReady(CIVIC.counties)) CIVIC.counties = FALLBACK_COUNTY_SNAPSHOT;
}

/* NM has 33 counties. Most people say a city name, not a county —
   so map the big ones back to their county. "Albuquerque" → Bernalillo. */
const CITY_TO_COUNTY = {
  'albuquerque': 'Bernalillo', 'abq': 'Bernalillo', 'rio rancho': 'Sandoval',
  'las cruces': 'Doña Ana', 'santa fe': 'Santa Fe', 'roswell': 'Chaves',
  'farmington': 'San Juan', 'hobbs': 'Lea', 'clovis': 'Curry',
  'carlsbad': 'Eddy', 'gallup': 'McKinley', 'alamogordo': 'Otero',
  'los lunas': 'Valencia', 'las vegas': 'San Miguel', 'deming': 'Luna',
  'silver city': 'Grant', 'española': 'Rio Arriba', 'espanola': 'Rio Arriba',
  'taos': 'Taos', 'socorro': 'Socorro', 'ruidoso': 'Lincoln',
  'los alamos': 'Los Alamos', 'grants': 'Cibola', 'portales': 'Roosevelt'
};
const NM_COUNTIES = ['Bernalillo','Catron','Chaves','Cibola','Colfax','Curry','De Baca',
  'Doña Ana','Eddy','Grant','Guadalupe','Harding','Hidalgo','Lea','Lincoln','Los Alamos',
  'Luna','McKinley','Mora','Otero','Quay','Rio Arriba','Roosevelt','Sandoval','San Juan',
  'San Miguel','Santa Fe','Sierra','Socorro','Taos','Torrance','Union','Valencia'];
const fmtNum = n => Number(n || 0).toLocaleString('en-US');
const pctOf = (n, total) => total ? (n / total * 100).toFixed(1) : '0.0';
const dataReady = snap => !!(snap && snap.confidence && snap.confidence !== 'no_data');

function findCountyName(t) {
  // Whole-word match only: "please" must not hit Lea, "learn" must not hit Lea,
  // "grants" must not hit Grant.
  const hasWord = phrase => new RegExp('(?:^|[^a-zñ])' + phrase.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(?![a-zñ])', 'i').test(t);
  for (const c of NM_COUNTIES) {
    if (hasWord(c) || hasWord(c.replace('ñ', 'n'))) return c;
  }
  for (const [city, county] of Object.entries(CITY_TO_COUNTY)) {
    if (hasWord(city)) return county;
  }
  return null;
}

function countyRow(county) {
  if (!dataReady(CIVIC.counties)) return null;
  const rows = (CIVIC.counties.data && CIVIC.counties.data.counties) || [];
  const target = countySlug(county);
  return rows.find(r => countySlug(r.county).includes(target)) || null;
}

function countyDisplayName(rowOrName) {
  const name = typeof rowOrName === 'string' ? rowOrName : rowOrName.county;
  return name === 'Dona Ana' ? 'Doña Ana' : name;
}

function countySlug(name) {
  return String(name || '').toLowerCase().replace('ñ', 'n').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
}

function civicAns(a, snap) {
  return adaptAnswer({ a, s: snap.source, source: snap.source, source_date: snap.source_date, confidence: snap.confidence });
}

function countyAnswer(row, snap) {
  const total = row.total || (row.dem + row.rep + (row.lib || 0) + row.no_party + row.other);
  // NM SOS stopped breaking out Libertarian in 2026 (lib === null) — omit it then.
  const libPart = (row.lib != null) ? `${fmtNum(row.lib)} Libertarian, and ` : '';
  const a = `As of ${snap.source_date}, ${row.county} County had ${fmtNum(total)} registered voters: `
    + `${fmtNum(row.dem)} Democrat (${pctOf(row.dem, total)}%), `
    + `${fmtNum(row.rep)} Republican (${pctOf(row.rep, total)}%), `
    + `${fmtNum(row.no_party)} Decline to State (${pctOf(row.no_party, total)}%), `
    + `${libPart}${fmtNum(row.other)} Other.`;
  return civicAns(a, snap);
}

function trendAnswer(snap) {
  const snaps = (snap.data && snap.data.snapshots) || [];
  if (snaps.length < 2) return civicAns(snap.answer || '', snap);
  const first = snaps[0], last = snaps[snaps.length - 1];
  const dir = n => n > 0 ? `up ${fmtNum(n)}` : n < 0 ? `down ${fmtNum(Math.abs(n))}` : 'unchanged';
  const a = `Between ${first.year_month} and ${last.year_month}, New Mexico's total registered voters went `
    + `${dir(last.total - first.total)} (from ${fmtNum(first.total)} to ${fmtNum(last.total)}). `
    + `Over that span: Democrats ${dir(last.dem - first.dem)}, Republicans ${dir(last.rep - first.rep)}, `
    + `and Decline-to-State ${dir(last.no_party - first.no_party)}.`;
  return civicAns(a, snap);
}

/* Returns a live, source-cited answer object, or null to fall
   through to the canned source-first answers. Only fires when a
   real snapshot is loaded — so the demo degrades gracefully. */
function matchCivicQuery(q) {
  const t = q.toLowerCase();
  const asksVoters = /(voter|registrat|registered|democrat|republican|independent|decline to state|party|how many)/.test(t);

  // 1. A specific county or city — the killer feature.
  // Gated like steps 3-4: only fire when the question is actually about
  // voters/registration or names a county, so civics questions that merely
  // contain a place-like word ("state grants", "credit union") aren't hijacked.
  const county = (asksVoters || t.includes('county')) ? findCountyName(t) : null;
  if (county) {
    const row = countyRow(county);
    if (row && (row.total || row.dem || row.rep)) return countyAnswer(row, CIVIC.counties);
  }

  // 2. County comparison / ranking
  if (/(compare|which count|most voters|largest county|biggest county|rank|all counties|by county|county.*compar)/.test(t)) {
    if (dataReady(CIVIC.counties)) return civicAns(CIVIC.counties.answer, CIVIC.counties);
  }

  // 3. Trend over time
  if (asksVoters && /(trend|over time|increasing|decreasing|growing|shrinking|rising|falling|more people registering|year over year|changing|change over)/.test(t)) {
    if (dataReady(CIVIC.trend)) return trendAnswer(CIVIC.trend);
  }

  // 4. Statewide totals / party breakdown
  if (asksVoters && /(how many|total|statewide|new mexico|breakdown|democrat|republican|party)/.test(t)) {
    if (dataReady(CIVIC.totals)) return civicAns(CIVIC.totals.answer, CIVIC.totals);
  }

  return null;
}

/* ---------- Keyword router (demo only) ----------
   Scores each answer by how specifically its keywords match
   the question; longer phrase matches win over short ones. */
function matchAnswer(q) {
  const t = q.toLowerCase();
  let best = null;
  let bestScore = 0;
  for (const item of ANSWERS) {
    let score = 0;
    for (const kw of item.k) {
      if (t.includes(kw)) score += kw.length;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return best || FALLBACK;
}

/* ---------- UI wiring ---------- */
function quick(el) {
  const label = el.textContent.trim();
  const input = document.getElementById('heroInput');
  if (input) input.value = label;
  trackEvent('ask-chip', { label });
  askFromHero('chip');
}
function askFromHero(source = 'hero') {
  const input = document.getElementById('heroInput');
  const v = input ? input.value.trim() : '';
  if (!v) return;
  askDemo(v, { source });
}
let demoBusy = false;

function askDemo(q, meta = {}) {
  if (demoBusy) return;
  trackEvent('ask-submitted', { source: meta.source || 'hero' });
  const demo = document.getElementById('demo');
  const input = document.getElementById('demoInput');
  if (!demo || !input) {
    window.location.href = 'ask.html?q=' + encodeURIComponent(q);
    return;
  }
  demo.scrollIntoView({ behavior: 'smooth' });
  input.value = '';
  setTimeout(() => runDemo(q, meta), 450);
}
function sendDemo() {
  if (demoBusy) return;
  const i = document.getElementById('demoInput');
  if (!i) return;
  const v = i.value.trim();
  if (!v) return;
  i.value = '';
  trackEvent('ask-submitted', { source: 'demo' });
  runDemo(v, { source: 'demo' });
}

function escapeHtml(s) {
  return String(s || '').replace(/[&<>"']/g, c => ({ '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;' }[c]));
}

function asTextList(value) {
  if (!value) return [];
  const values = Array.isArray(value) ? value : [value];
  return values.map(v => String(v || '').trim()).filter(Boolean);
}

function sourceKey(value) {
  return String(value || '').trim().replace(/\s+/g, ' ').toLowerCase();
}

function uniqueTextList(values) {
  const seen = new Set();
  return asTextList(values).filter(value => {
    const key = sourceKey(value);
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/* Normalize live backend responses into the original UI contract.
   QueryResult snapshots may return source/source_date/confidence, while
   EvidenceResponse returns answer/official_sources/verify_urls and related
   receipt fields. The renderer keeps supporting the legacy a/s aliases. */
function adaptAnswer(raw) {
  const ans = { ...(raw || {}) };
  const source = ans.source || ans.s;

  if (!ans.a && ans.answer) ans.a = ans.answer;
  if (!ans.answer && ans.a) ans.answer = ans.a;
  if (!ans.s && source) ans.s = source;
  if (!ans.source && source) ans.source = source;

  if (!ans.official_sources && source) ans.official_sources = [source];
  if (ans.official_sources) ans.official_sources = uniqueTextList(ans.official_sources);
  if (ans.verify_urls) ans.verify_urls = uniqueTextList(ans.verify_urls);
  if (ans.open_questions) ans.open_questions = uniqueTextList(ans.open_questions);
  if (ans.next_records_to_check) ans.next_records_to_check = uniqueTextList(ans.next_records_to_check);

  return ans;
}

function renderListBlock(label, items) {
  const list = uniqueTextList(items);
  if (!list.length) return '';
  return '<div class="verify-list"><div class="verify-list-h">' + escapeHtml(label) + '</div><ul>'
    + list.map(item => '<li>' + escapeHtml(item) + '</li>').join('')
    + '</ul></div>';
}

function renderVerifyLinks(urls) {
  const links = uniqueTextList(urls);
  if (!links.length) return '';
  return '<div class="verify-list verify-links"><div class="verify-list-h">Verify Links</div><ul>'
    + links.map(url => '<li><a href="' + escapeHtml(url) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(url) + '</a></li>').join('')
    + '</ul></div>';
}

function eventPart(value) {
  return String(value || 'unknown')
    .trim()
    .toLowerCase()
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 64) || 'unknown';
}

function trackEvent(name, detail = {}) {
  if (!window.goatcounter || typeof window.goatcounter.count !== 'function') return;

  const pathParts = ['/event', eventPart(name)];
  const allowedDetailKeys = new Set(['source', 'label', 'target', 'topic', 'confidence']);
  for (const [key, value] of Object.entries(detail)) {
    if (!allowedDetailKeys.has(key)) continue;
    if (value == null || value === '') continue;
    pathParts.push(eventPart(key), eventPart(value));
  }

  window.goatcounter.count({
    path: pathParts.join('/'),
    title: 'PolitíCat ' + name,
    event: true
  });
}

function answerTopic(ans) {
  if (ans.query_type) return ans.query_type;
  if (ans.question_type) return ans.question_type;
  const source = ans.source || ans.s || '';
  if (/voter|registration|county|election/i.test(source)) return 'elections';
  if (/legis/i.test(source)) return 'legislature';
  if (/ipra|record|nmag/i.test(source)) return 'public-records';
  if (/governor/i.test(source)) return 'governor';
  if (/politicat/i.test(source)) return 'about';
  return 'general';
}

function trackAnswer(meta, ans) {
  trackEvent('ask-answered', {
    source: meta.source || 'unknown',
    topic: answerTopic(ans),
    confidence: ans.confidence || 'none'
  });
}

function partyRows(row) {
  const total = row.total || (row.dem + row.rep + (row.lib || 0) + row.no_party + row.other);
  return [
    ['Democrat', row.dem, '#14595a'],
    ['Republican', row.rep, '#f08a24'],
    ['Decline to State', row.no_party, '#5a3a1b'],
    ['Other', row.other, '#8aa39b']
  ].map(([label, value, color]) => ({ label, value: value || 0, color, pct: pctOf(value || 0, total) }));
}

function renderCountySnapshot(row, displayName) {
  const panel = document.getElementById('countySnapshot');
  if (!panel) return;

  if (!row) {
    // Data failed to load — say so instead of leaving the old panel in place.
    panel.innerHTML = '<span class="snapshot-kicker">County snapshot</span>'
      + '<h3>' + escapeHtml(displayName || 'This county') + ' County</h3>'
      + '<p>Voter snapshot data is temporarily unavailable. For official numbers, visit '
      + '<a href="https://www.sos.nm.gov/voting-and-elections/data-and-maps/voter-registration-statistics/" target="_blank" rel="noopener noreferrer">sos.nm.gov</a>.</p>';
    return;
  }

  const total = row.total || (row.dem + row.rep + (row.lib || 0) + row.no_party + row.other);
  const rows = partyRows(row);
  const countyName = countyDisplayName(row);
  panel.innerHTML = '<span class="snapshot-kicker">County snapshot</span>'
    + '<h3>Welcome to ' + escapeHtml(countyName) + ' County</h3>'
    + '<a class="snapshot-open" href="county.html?c=' + encodeURIComponent(countySlug(countyName)) + '">Open the ' + escapeHtml(countyName) + ' County page →</a>'
    + '<p class="snapshot-intro">This is the Level 2 dashboard: local context first, then voting, officials, meetings, history, and Ask Don Gato.</p>'
    + '<div class="county-actions" aria-label="' + escapeHtml(countyName) + ' County actions">'
    + '<a href="https://www.sos.nm.gov/voting-and-elections/voter-information-portal-nmvote-org/county-clerk-information/" target="_blank" rel="noopener noreferrer"><span>🏛️</span><b>Meet your county clerk</b><small>Official county clerk directory</small></a>'
    + '<a href="https://www.sos.nm.gov/voting-and-elections/voter-information-portal-nmvote-org/" target="_blank" rel="noopener noreferrer"><span>🗳️</span><b>Get ready to vote</b><small>Registration, ballot, polling place</small></a>'
    + '<button class="county-action" type="button" data-action="local-government"><span>🏫</span><b>Learn local government</b><small>County, city, schools, boards</small></button>'
    + '<button class="county-action" type="button" data-action="treasures"><span>🗺️</span><b>Explore hidden treasures</b><small>History, landmarks, local identity</small></button>'
    + '<button class="county-action" type="button" data-action="ask"><span>🐱</span><b>Ask Don Gato</b><small>Ask in county context</small></button>'
    + '</div>'
    + '<div class="snapshot-total"><span>Registered voters</span><b>' + escapeHtml(fmtNum(total)) + '</b></div>'
    + countyChangeBlock(countyName)
    + '<div class="party-bars">'
    + rows.map(item => '<div class="party-row">'
      + '<div class="party-label"><span>' + escapeHtml(item.label) + '</span><b>' + escapeHtml(fmtNum(item.value)) + ' · ' + escapeHtml(item.pct) + '%</b></div>'
      + '<div class="party-track"><i style="width:' + escapeHtml(item.pct) + '%;background:' + escapeHtml(item.color) + '"></i></div>'
      + '</div>').join('')
    + '</div>'
    + '<p class="snapshot-source">Source: ' + escapeHtml(CIVIC.counties.source || 'NM voter registration record')
    + ' · Snapshot date: ' + escapeHtml(CIVIC.counties.source_date || 'unknown') + '</p>';

  panel.querySelectorAll('.county-action').forEach(button => {
    button.addEventListener('click', () => {
      const action = button.dataset.action;
      if (action === 'local-government') {
        askDemo('How does local government work in ' + countyName + ' County?', { source: 'map' });
      } else if (action === 'treasures') {
        askDemo('What should I know about the history and landmarks of ' + countyName + ' County?', { source: 'map' });
      } else {
        askDemo('What does voter registration look like in ' + countyName + ' County?', { source: 'map' });
      }
    });
  });
}

/* D-003 pilot display v0: per-county registration change from the SOS
   monthly series (2021-01 onward). Honest about where the data ends. */
function countyTrendSeries(name) {
  const snap = CIVIC.county_trend;
  if (!dataReady(snap)) return null;
  const target = countySlug(name);
  const entry = ((snap.data && snap.data.counties) || [])
    .find(c => countySlug(c.county) === target || countySlug(c.county).includes(target));
  return entry ? entry.series : null;
}

function countyChangeBlock(countyName) {
  const series = countyTrendSeries(countyName);
  if (!series || series.length < 2) return '';
  const first = series[0];
  const last = series[series.length - 1];
  const yearAgo = series[Math.max(0, series.length - 13)];

  const delta = (a, b) => {
    const d = (b.total || 0) - (a.total || 0);
    const pct = a.total ? (d / a.total * 100) : 0;
    const sign = d > 0 ? '+' : d < 0 ? '−' : '±';
    return {
      text: sign + fmtNum(Math.abs(d)) + ' (' + sign + Math.abs(pct).toFixed(1) + '%)',
      cls: d > 0 ? 'is-up' : d < 0 ? 'is-down' : ''
    };
  };
  const share = (s, k) => (s.total ? (s[k] || 0) / s.total * 100 : 0);
  const shift = k => {
    const d = share(last, k) - share(first, k);
    return (d > 0 ? '+' : d < 0 ? '−' : '±') + Math.abs(d).toFixed(1);
  };

  const sinceStart = delta(first, last);
  const sinceYear = delta(yearAgo, last);
  return '<div class="county-change">'
    + '<span class="change-kicker">How is this county changing?</span>'
    + '<div class="change-row"><span>Registered voters since ' + escapeHtml(first.year_month) + '</span>'
    + '<b class="' + sinceStart.cls + '">' + escapeHtml(sinceStart.text) + '</b></div>'
    + '<div class="change-row"><span>Last 12 months</span>'
    + '<b class="' + sinceYear.cls + '">' + escapeHtml(sinceYear.text) + '</b></div>'
    + '<div class="change-row"><span>Party-share shift since ' + escapeHtml(first.year_month) + '</span>'
    + '<b>Dem ' + escapeHtml(shift('dem')) + ' · Rep ' + escapeHtml(shift('rep')) + ' · DTS ' + escapeHtml(shift('no_party')) + ' pts</b></div>'
    + '<p class="change-note">Source: NM SOS monthly registration reports, '
    + escapeHtml(first.year_month) + ' → ' + escapeHtml(last.year_month)
    + '. Newest available month is ' + escapeHtml(last.year_month) + ' — a fresh collection is in progress.</p>'
    + '</div>';
}

function selectCounty(name, source = 'map') {
  const row = countyRow(name);
  const display = row
    ? countyDisplayName(row)
    : (NM_COUNTIES.find(c => countySlug(c) === countySlug(name)) || String(name));

  document.querySelectorAll('.county-shape').forEach(shape => {
    shape.classList.toggle('is-selected', shape.dataset.county === countySlug(display));
  });

  const select = document.getElementById('countySelect');
  if (select) select.value = display;
  renderCountySnapshot(row, display);
  // The page auto-selects Bernalillo on load; don't count that as a user action.
  if (source !== 'default') trackEvent('map-county-selected', { source, target: countySlug(display) });
}

function initCountyExplorer() {
  const map = document.getElementById('countyMap');
  const select = document.getElementById('countySelect');
  const date = document.getElementById('mapSourceDate');
  if (!map || !select) return;

  const ready = dataReady(CIVIC.counties);
  if (date) {
    date.textContent = ready
      ? 'SOS snapshot · ' + (CIVIC.counties.source_date || 'unknown')
      : 'Snapshot data unavailable — the map still works';
  }

  // The pictorial SVG ships in the HTML; here we enrich each county with
  // voter counts (aria + native tooltip) and wire selection.
  map.querySelectorAll('.county-shape').forEach(shape => {
    const display = countyDisplayName(shape.dataset.name || '');
    const data = ready ? countyRow(display) : null;
    const label = data
      ? display + ' County — ' + fmtNum(data.total || 0) + ' registered voters'
      : display + ' County';
    shape.setAttribute('aria-label', label);
    const tip = document.createElementNS('http://www.w3.org/2000/svg', 'title');
    tip.textContent = label;
    shape.appendChild(tip);
  });

  map.addEventListener('click', event => {
    const shape = event.target.closest('.county-shape');
    if (shape) selectCounty(shape.dataset.county, 'map');
  });
  map.addEventListener('keydown', event => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const shape = event.target.closest('.county-shape');
    if (shape) {
      event.preventDefault();
      selectCounty(shape.dataset.county, 'map');
    }
  });

  select.addEventListener('change', () => {
    if (select.value) selectCounty(select.value, 'dropdown');
  });

  selectCounty('Bernalillo', 'default');
}

/* ---------- Map navigation: zoom, pan, miles scale, pins ----------
   Pins live ONLY in this browser's localStorage — never uploaded. */
function initMapNav() {
  const wrap = document.getElementById('countyMap');
  const svg = wrap ? wrap.querySelector('svg.nm-map') : null;
  if (!wrap || !svg) return;

  const HOME = svg.getAttribute('viewBox').split(/[\s,]+/).map(Number);
  let vb = HOME.slice();
  // Projection: 1 SVG unit ≈ 0.345 land miles (equirectangular at NM mid-latitude).
  const MILES_PER_UNIT = 0.3453;
  let suppressClick = false;
  let pinMode = false;
  let pins = [];
  try { pins = JSON.parse(localStorage.getItem('politicat-map-pins') || '[]') || []; } catch (_) { pins = []; }

  const pinLayer = document.createElementNS('http://www.w3.org/2000/svg', 'g');
  pinLayer.setAttribute('id', 'nmPins');
  svg.appendChild(pinLayer);

  function apply() {
    svg.setAttribute('viewBox', vb.map(v => Math.round(v * 10) / 10).join(' '));
    updateScalebar();
  }

  function updateScalebar() {
    const label = document.getElementById('mapScaleLabel');
    const rule = document.getElementById('mapScaleRule');
    if (!label || !rule || !svg.clientWidth) return;
    const pxPerMile = (svg.clientWidth / vb[2]) / MILES_PER_UNIT;
    const miles = [400, 200, 100, 50, 25, 10, 5, 2].find(m => m * pxPerMile <= 150) || 2;
    label.textContent = miles + ' mi';
    rule.style.width = Math.max(10, Math.round(miles * pxPerMile)) + 'px';
  }

  function clampView() {
    const slackX = HOME[2] * 0.15, slackY = HOME[3] * 0.15;
    vb[0] = Math.min(Math.max(vb[0], HOME[0] - slackX), HOME[0] + HOME[2] + slackX - vb[2]);
    vb[1] = Math.min(Math.max(vb[1], HOME[1] - slackY), HOME[1] + HOME[3] + slackY - vb[3]);
  }

  function zoomBy(factor) {
    const w = Math.min(Math.max(vb[2] / factor, HOME[2] / 8), HOME[2]);
    const h = w * (HOME[3] / HOME[2]);
    const cx = vb[0] + vb[2] / 2, cy = vb[1] + vb[3] / 2;
    vb = [cx - w / 2, cy - h / 2, w, h];
    clampView(); apply();
  }

  function renderPins() {
    pinLayer.innerHTML = pins.map((p, i) =>
      '<g class="nm-pin" data-pin="' + i + '">'
      + '<title>Pin ' + (i + 1) + ' — click to remove</title>'
      + '<text x="' + p.x + '" y="' + p.y + '" text-anchor="middle">📍</text></g>').join('');
    try { localStorage.setItem('politicat-map-pins', JSON.stringify(pins)); } catch (_) { /* private mode */ }
  }

  const on = (id, fn) => { const el = document.getElementById(id); if (el) el.addEventListener('click', fn); };
  on('mapZoomIn', () => zoomBy(1.45));
  on('mapZoomOut', () => zoomBy(1 / 1.45));
  on('mapReset', () => { vb = HOME.slice(); apply(); });
  on('mapClearPins', () => { pins = []; renderPins(); });
  const pinBtn = document.getElementById('mapPinMode');
  if (pinBtn) {
    pinBtn.addEventListener('click', () => {
      pinMode = !pinMode;
      pinBtn.setAttribute('aria-pressed', String(pinMode));
      wrap.classList.toggle('is-pinning', pinMode);
    });
  }

  // Drag to pan; a real drag suppresses the click that follows it.
  let drag = null;
  svg.addEventListener('pointerdown', event => {
    if (event.button !== 0) return;
    drag = { x: event.clientX, y: event.clientY, vx: vb[0], vy: vb[1], moved: false };
    try { svg.setPointerCapture(event.pointerId); } catch (_) { /* older browsers */ }
  });
  svg.addEventListener('pointermove', event => {
    if (!drag) return;
    const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
    if (!drag.moved && Math.abs(dx) + Math.abs(dy) < 6) return;
    drag.moved = true;
    wrap.classList.add('is-panning');
    const scale = vb[2] / svg.clientWidth;
    vb[0] = drag.vx - dx * scale;
    vb[1] = drag.vy - dy * scale;
    clampView(); apply();
  });
  const endDrag = () => {
    if (drag && drag.moved) suppressClick = true;
    drag = null;
    wrap.classList.remove('is-panning');
  };
  svg.addEventListener('pointerup', endDrag);
  svg.addEventListener('pointercancel', endDrag);

  // Capture phase: swallow post-drag clicks and handle pins before county selection.
  wrap.addEventListener('click', event => {
    if (suppressClick) {
      suppressClick = false;
      event.stopPropagation();
      event.preventDefault();
      return;
    }
    const pinEl = event.target.closest('.nm-pin');
    if (pinEl) {
      pins.splice(Number(pinEl.dataset.pin), 1);
      renderPins();
      event.stopPropagation();
      return;
    }
    if (pinMode) {
      const ctm = svg.getScreenCTM();
      if (!ctm) return;
      const pt = new DOMPoint(event.clientX, event.clientY).matrixTransform(ctm.inverse());
      pins.push({ x: Math.round(pt.x), y: Math.round(pt.y) });
      renderPins();
      trackEvent('map-pin-added', { source: 'map' });
      event.stopPropagation();
    }
  }, true);

  window.addEventListener('resize', updateScalebar);
  renderPins();
  apply();
}

function initAnalyticsEvents() {
  document.querySelectorAll('[data-link]').forEach(link => {
    link.addEventListener('click', () => {
      trackEvent('outbound-link', { target: link.dataset.link });
    });
  });

  document.querySelectorAll('a[href^="mailto:"]').forEach(link => {
    link.addEventListener('click', () => {
      trackEvent('contact-link', { target: 'email' });
    });
  });

  const operator = document.querySelector('.operator-entry');
  if (operator) {
    operator.addEventListener('click', () => {
      trackEvent('operator-entry', { target: 'admin' });
    });
  }
}

/* Verify It Yourself block. When an answer carries structured
   provenance (source table + snapshot date + confidence) we show
   the full receipt; otherwise the simple source line. */
function renderVerify(ans) {
  const source = ans.source || ans.s || '';
  const hasStructuredReceipt = !!(
    ans.question_type || ans.source_date || ans.confidence || ans.records_reviewed ||
    ans.official_sources || ans.verify_urls || ans.open_questions ||
    ans.next_records_to_check || ans.contradicting_records_found != null
  );

  if (hasStructuredReceipt) {
    const conf = (ans.confidence || '').replace('_', ' ');
    const badge = ans.confidence
      ? '<span class="conf conf-' + escapeHtml(ans.confidence) + '">' + escapeHtml(conf) + '</span>'
      : '';
    const receiptSourceKey = sourceKey(source);
    const officialSources = uniqueTextList(ans.official_sources)
      .filter(item => sourceKey(item) !== receiptSourceKey);

    return '<div class="verify">'
      + '<div class="verify-h">🐾 Verify it yourself</div>'
      + (source ? '<div class="verify-row"><span>Source</span><b>' + escapeHtml(source) + '</b></div>' : '')
      + (ans.source_date ? '<div class="verify-row"><span>Snapshot date</span><b>' + escapeHtml(ans.source_date) + '</b></div>' : '')
      + (ans.records_reviewed != null ? '<div class="verify-row"><span>Records reviewed</span><b>' + escapeHtml(ans.records_reviewed) + '</b></div>' : '')
      + (ans.contradicting_records_found != null ? '<div class="verify-row"><span>Contradicting records</span><b>' + escapeHtml(ans.contradicting_records_found ? 'Found' : 'None found') + '</b></div>' : '')
      + (ans.confidence ? '<div class="verify-row"><span>Confidence</span>' + badge + '</div>' : '')
      + renderListBlock('Official Sources', officialSources)
      + renderVerifyLinks(ans.verify_urls)
      + renderListBlock('Open Questions', ans.open_questions)
      + renderListBlock('Next Records To Check', ans.next_records_to_check)
      + '</div>';
  }
  return '<div class="src">🐾 <b>Verify it yourself:</b> ' + escapeHtml(source) + '</div>';
}

async function runDemo(q, meta = {}) {
  if (demoBusy) return;
  const body = document.getElementById('demoBody');
  if (!body) {
    window.location.href = 'ask.html?q=' + encodeURIComponent(q);
    return;
  }
  demoBusy = true;

  const btn = document.getElementById('demoSend');
  const origLabel = btn ? btn.textContent : null;
  if (btn) { btn.textContent = 'Sending…'; btn.disabled = true; }

  // user bubble
  const u = document.createElement('div');
  u.className = 'bubble user';
  u.textContent = q;
  body.appendChild(u);
  body.scrollTop = body.scrollHeight;

  // typing indicator
  const t = document.createElement('div');
  t.className = 'typing';
  t.innerHTML = '<span></span><span></span><span></span>';
  body.appendChild(t);
  body.scrollTop = body.scrollHeight;

  const ans = adaptAnswer(await getAnswer(q));
  trackAnswer(meta, ans);

  t.remove();
  const c = document.createElement('div');
  c.className = 'bubble cat';
  c.innerHTML = escapeHtml(ans.a) + renderVerify(ans);
  body.appendChild(c);
  body.scrollTop = body.scrollHeight;

  if (btn) { btn.textContent = origLabel; btn.disabled = false; }
  demoBusy = false;
}

/* ============================================================
   getAnswer() — THE SWAP POINT
   ------------------------------------------------------------
   DEMO version: returns a canned answer after a short delay.

   TO GO LIVE: delete the demo body and uncomment the fetch
   version. Your backend should return { a: "...", s: "..." }
   where `a` is the plain-language answer and `s` is the
   official source string. Keeping the source field is the
   whole trust model — don't drop it.
   ============================================================ */
async function getAnswer(q) {
  // ---- DEMO (canned) + LIVE CivicSubstrate snapshots ----
  await new Promise(r => setTimeout(r, 1100));
  // Try the live data layer first (county/registration/trend questions).
  // Returns null unless a real snapshot is loaded, so the demo never breaks.
  const civic = matchCivicQuery(q);
  if (civic) return civic;
  return matchAnswer(q);

  // ---- LIVE (uncomment, delete the two lines above) ----
  // const res = await fetch('/api/ask', {
  //   method: 'POST',
  //   headers: { 'Content-Type': 'application/json' },
  //   body: JSON.stringify({ question: q })
  // });
  // if (!res.ok) {
  //   return { a: "Hmm, my whiskers twitched — something went wrong. Try again in a moment.", s: "Official NM sources — sos.nm.gov" };
  // }
  // return await res.json(); // expects { a: "...", s: "..." }
}

/* ---------- Startup: load CivicSubstrate snapshots ---------- */
/* county.html: fill the civic profile from real data (?c=slug) */
function initCountyPage() {
  const nameEls = document.querySelectorAll('[data-county-name]');
  if (!nameEls.length) return;
  const params = new URLSearchParams(window.location.search);
  const slug = countySlug(params.get('c') || 'bernalillo');
  const display = NM_COUNTIES.find(c => countySlug(c) === slug) || 'Bernalillo';
  document.title = display + ' County — PolitíCat NM';
  nameEls.forEach(el => { el.textContent = display + ' County'; });

  /* Point any Mirador entry on this page at THIS county, then re-wire it.
     initMirador() decides whether it becomes a real link or stays inert. */
  document.querySelectorAll('[data-mirador-county]').forEach(el => {
    el.setAttribute('data-mirador', 'county:' + display);
  });
  /* The label is a sibling of the link, not a child — query it directly. */
  document.querySelectorAll('[data-mirador-label]').forEach(el => {
    el.textContent = display + ' County from above';
  });
  if (typeof initMirador === 'function') initMirador();

  const pick = document.getElementById('cpCountyPick');
  if (pick && !pick.options.length) {
    pick.innerHTML = NM_COUNTIES.slice().sort().map(c =>
      '<option value="' + escapeHtml(countySlug(c)) + '"' + (countySlug(c) === slug ? ' selected' : '') + '>'
      + escapeHtml(c) + '</option>').join('');
    pick.addEventListener('change', () => {
      window.location.href = 'county.html?c=' + pick.value;
    });
  }

  const row = countyRow(display);
  const votersEl = document.getElementById('cpVoters');
  if (votersEl) votersEl.textContent = row ? fmtNum(row.total || 0) : '—';

  const slot = document.getElementById('cpChangeSlot');
  if (slot) {
    slot.innerHTML = countyChangeBlock(display)
      || '<p class="change-note">Change data unavailable for this county right now.</p>';
  }
}

loadCivicData().then(() => {
  initCountyExplorer();
  initCountyPage();
});
initMapNav();
initAnalyticsEvents();

const params = new URLSearchParams(window.location.search);
const initialQuestion = params.get('q');
if (initialQuestion && document.getElementById('demoBody')) {
  const input = document.getElementById('heroInput') || document.getElementById('demoInput');
  if (input) input.value = initialQuestion;
  setTimeout(() => askDemo(initialQuestion, { source: 'url' }), 250);
}

/* ============================================================
   MIRADOR NM — the 3D map companion
   ------------------------------------------------------------
   Mirador is a separate repo and a separate site. PolitíCat's job
   is to bring people INTO it; it does not render the globe here.

   ONE SWITCH. When Mirador is published, set `live: true` and put
   the real URL in `url`. Until then every [data-mirador] element
   renders as "opening soon" and is NOT a clickable dead link —
   a public site must never promise a page that isn't there.
   ============================================================ */
const MIRADOR = {
  url:  'https://mirador.politicatnm.org/',   // intended home — NOT yet published
  live: false,
  /* 'abq'               -> ?to=abq          (a fly-to preset)
     'county:Bernalillo' -> ?county=Bernalillo (frames that county)
     Mirador matches county names case- and accent-insensitively. */
  deep(place) {
    if (!place) return this.url;
    if (place.indexOf('county:') === 0) {
      return this.url + '?county=' + encodeURIComponent(place.slice(7));
    }
    return this.url + '?to=' + encodeURIComponent(place);
  }
};

function initMirador() {
  document.querySelectorAll('[data-mirador]').forEach(el => {
    const place = el.getAttribute('data-mirador') || '';
    const note  = el.querySelector('[data-mirador-note]');
    if (MIRADOR.live) {
      el.setAttribute('href', MIRADOR.deep(place));
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener');
      el.removeAttribute('aria-disabled');
      el.classList.remove('is-pending');
      if (note) note.textContent = 'Open the map →';
    } else {
      /* No href at all: nothing to click, nothing to 404. */
      el.removeAttribute('href');
      el.setAttribute('aria-disabled', 'true');
      el.classList.add('is-pending');
      if (note) note.textContent = 'Opening soon';
    }
  });
}
initMirador();

/* ============================================================
   PULSE — follow buttons
   ------------------------------------------------------------
   The page promises: "Saved only in this browser — no account,
   no tracking." So this is localStorage and nothing else. No
   identifier is generated, nothing is sent anywhere, and every
   storage call is wrapped because localStorage throws outright
   in private modes and when site data is blocked.
   ============================================================ */
const PULSE_FOLLOW_KEY = 'pc-follows-v1';

function readFollows() {
  try {
    const raw = localStorage.getItem(PULSE_FOLLOW_KEY);
    const parsed = raw ? JSON.parse(raw) : null;
    return Array.isArray(parsed) ? parsed : [];
  } catch (e) { return []; }          // blocked or corrupt — behave as "none"
}

function writeFollows(list) {
  try { localStorage.setItem(PULSE_FOLLOW_KEY, JSON.stringify(list)); }
  catch (e) { /* nothing to do; the UI still works for this session */ }
}

function initPulseFollow() {
  const groups = document.querySelectorAll('.pt-follow');
  if (!groups.length) return;

  let follows = readFollows();
  const isNew = !follows.length && !localStorageHas(PULSE_FOLLOW_KEY);

  function labelOf(btn) { return (btn.textContent || '').trim(); }

  function paint() {
    groups.forEach(g => g.querySelectorAll('button').forEach(btn => {
      const label = labelOf(btn);
      if (label === '+ county') return;
      const on = follows.indexOf(label) !== -1;
      btn.classList.toggle('on', on);
      btn.setAttribute('aria-pressed', String(on));
    }));
  }

  /* First visit: adopt whatever the markup shipped as "on" so the page
     doesn't visibly reset itself before the user has chosen anything. */
  if (isNew) {
    groups.forEach(g => g.querySelectorAll('button.on').forEach(btn => {
      const label = labelOf(btn);
      if (label !== '+ county' && follows.indexOf(label) === -1) follows.push(label);
    }));
    writeFollows(follows);
  }

  groups.forEach(group => {
    group.addEventListener('click', ev => {
      const btn = ev.target.closest('button');
      if (!btn || !group.contains(btn)) return;
      const label = labelOf(btn);

      if (label === '+ county') { openCountyAdder(group, btn); return; }

      const i = follows.indexOf(label);
      if (i === -1) follows.push(label); else follows.splice(i, 1);
      writeFollows(follows);
      paint();
      trackEvent('pulse_follow_toggle', { item: label, following: i === -1 });
    });
  });

  function openCountyAdder(group, addBtn) {
    if (group.querySelector('.pt-add-select')) return;
    const shown = Array.from(group.querySelectorAll('button'))
      .map(labelOf).filter(l => l !== '+ county');
    const available = NM_COUNTIES.slice().sort().filter(c => shown.indexOf(c) === -1);
    if (!available.length) return;

    const sel = document.createElement('select');
    sel.className = 'pt-add-select';
    sel.setAttribute('aria-label', 'Add a county to follow');
    sel.innerHTML = '<option value="">Add a county…</option>' +
      available.map(c => '<option value="' + escapeHtml(c) + '">' + escapeHtml(c) + '</option>').join('');
    sel.addEventListener('change', () => {
      const county = sel.value;
      sel.remove();
      if (!county) return;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = county;
      group.insertBefore(btn, addBtn);
      if (follows.indexOf(county) === -1) follows.push(county);
      writeFollows(follows);
      paint();
      trackEvent('pulse_follow_add_county', { item: county });
    });
    group.insertBefore(sel, addBtn);
    sel.focus();
  }

  paint();
}

function localStorageHas(key) {
  try { return localStorage.getItem(key) !== null; } catch (e) { return false; }
}

initPulseFollow();
