/* ============================================================
   THEME
   ============================================================ */
(function initTheme() {
  var saved = localStorage.getItem('tdg-theme');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
  } else if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.documentElement.setAttribute('data-theme', 'dark');
  }
  updateThemeIcon();
})();

function updateThemeIcon() {
  var icon = document.getElementById('themeIcon');
  if (!icon) return;
  var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  icon.textContent = isDark ? '\u2600\uFE0F' : '\uD83C\uDF19';
}

document.getElementById('themeToggle').addEventListener('click', function () {
  var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
  var next = isDark ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('tdg-theme', next);
  updateThemeIcon();
});

/* ============================================================
   MODE TOGGLE
   ============================================================ */
var currentMode = 'standard';
var modeDesc = document.getElementById('modeDesc');
var generateBtn = document.getElementById('generateBtn');

document.getElementById('modeStandard').addEventListener('click', function () {
  currentMode = 'standard';
  document.getElementById('modeStandard').classList.add('active');
  document.getElementById('modeEdge').classList.remove('active');
  modeDesc.textContent = 'Generate realistic, properly formatted test data.';
  generateBtn.classList.remove('edge-mode');
  generateBtn.querySelector('#generateText') && (document.getElementById('generateText').textContent = 'Generate Data');
  if (typeof savePrefs === 'function') savePrefs();
});

document.getElementById('modeEdge').addEventListener('click', function () {
  currentMode = 'edge';
  document.getElementById('modeEdge').classList.add('active');
  document.getElementById('modeStandard').classList.remove('active');
  modeDesc.textContent = 'Generate intentionally problematic data: SQL injection, XSS, unicode, boundary values, and more.';
  generateBtn.classList.add('edge-mode');
  if (typeof savePrefs === 'function') savePrefs();
});

/* ============================================================
   SELECT ALL
   ============================================================ */
(function initSelectAll() {
  var btn = document.getElementById('selectAllFields');
  var checkboxes = document.querySelectorAll('#fieldCheckboxes input[type="checkbox"]');

  function updateLabel() {
    var allChecked = Array.from(checkboxes).every(function (cb) { return cb.checked; });
    btn.textContent = allChecked ? 'Deselect All' : 'Select All';
  }

  btn.addEventListener('click', function () {
    var allChecked = Array.from(checkboxes).every(function (cb) { return cb.checked; });
    checkboxes.forEach(function (cb) { cb.checked = !allChecked; });
    updateLabel();
  });

  checkboxes.forEach(function (cb) { cb.addEventListener('change', updateLabel); });
  updateLabel();
})();

/* ============================================================
   DATA POOLS
   ============================================================ */
var FIRST_NAMES = ['James','Mary','John','Patricia','Robert','Jennifer','Michael','Linda','David','Elizabeth','William','Barbara','Richard','Susan','Joseph','Jessica','Thomas','Sarah','Christopher','Karen','Daniel','Lisa','Matthew','Nancy','Anthony','Betty','Mark','Margaret','Donald','Sandra','Steven','Ashley','Andrew','Dorothy','Paul','Kimberly','Joshua','Emily','Kenneth','Donna'];

var LAST_NAMES = ['Smith','Johnson','Williams','Brown','Jones','Garcia','Miller','Davis','Rodriguez','Martinez','Hernandez','Lopez','Gonzalez','Wilson','Anderson','Thomas','Taylor','Moore','Jackson','Martin','Lee','Perez','Thompson','White','Harris','Sanchez','Clark','Ramirez','Lewis','Robinson','Walker','Young','Allen','King','Wright','Scott','Torres','Nguyen','Hill'];

var STREETS = ['Main St','Oak Ave','Maple Dr','Cedar Ln','Pine Rd','Elm St','Washington Ave','Park Blvd','Lake Dr','Hill Rd','River Rd','Forest Ave','Sunset Blvd','Broadway','Highland Ave','Valley Rd','Spring St','Church St','Mill Rd','School St'];

var CITIES = ['New York','Los Angeles','Chicago','Houston','Phoenix','Philadelphia','San Antonio','San Diego','Dallas','San Jose','Austin','Jacksonville','Fort Worth','Columbus','Charlotte','Indianapolis','San Francisco','Seattle','Denver','Nashville'];

var STATES = ['AL','AK','AZ','AR','CA','CO','CT','DE','FL','GA','HI','ID','IL','IN','IA','KS','KY','LA','ME','MD','MA','MI','MN','MS','MO','MT','NE','NV','NH','NJ','NM','NY','NC','ND','OH','OK','OR','PA','RI','SC','SD','TN','TX','UT','VT','VA','WA','WV','WI','WY'];

var DOMAINS = ['gmail.com','yahoo.com','outlook.com','hotmail.com','example.com','test.com','company.org','mail.com','proton.me','icloud.com'];

var COMPANIES = ['Acme Corp','Globex','Initech','Umbrella Corp','Cyberdyne','Wayne Enterprises','Stark Industries','Oscorp','LexCorp','Aperture Science','Soylent Corp','Weyland-Yutani','Tyrell Corp','Massive Dynamic','Hooli','Pied Piper','Dunder Mifflin','Sterling Cooper'];

var TLDS = ['com','org','net','io','co','dev','app','tech'];

var LOREM_WORDS = ['lorem','ipsum','dolor','sit','amet','consectetur','adipiscing','elit','sed','do','eiusmod','tempor','incididunt','ut','labore','et','dolore','magna','aliqua','enim','ad','minim','veniam','quis','nostrud','exercitation','ullamco','laboris','nisi','aliquip','ex','ea','commodo','consequat'];

/* ============================================================
   EDGE CASE POOLS
   ============================================================ */
var EDGE = {
  sqlInjection: [
    "' OR '1'='1",
    "'; DROP TABLE users;--",
    '" OR ""="',
    "1; UPDATE users SET role='admin'",
    "' UNION SELECT * FROM users--",
    "admin'--",
    "1' OR '1'='1' /*",
    "'; EXEC xp_cmdshell('dir');--",
    "' AND 1=0 UNION SELECT null,table_name FROM information_schema.tables--",
    "Robert'); DROP TABLE students;--"
  ],
  xss: [
    "<script>alert('XSS')</script>",
    '<img src=x onerror=alert(1)>',
    "javascript:alert(1)",
    '<svg onload=alert(1)>',
    '"><script>alert(document.cookie)</script>',
    "'-alert(1)-'",
    '<iframe src="javascript:alert(1)">',
    '<body onload=alert(1)>',
    '<input onfocus=alert(1) autofocus>',
    '<marquee onstart=alert(1)>'
  ],
  unicode: [
    'Jose\u0301 Garci\u0301a',
    '\u7530\u4E2D\u592A\u90CE',
    '\uD83D\uDE00\uD83C\uDF89\uD83D\uDD25\uD83D\uDCAF',
    '\u0645\u062D\u0645\u062F \u0623\u062D\u0645\u062F',
    '\uD83D\uDC68\u200D\uD83D\uDCBB\uD83D\uDC69\u200D\uD83D\uDD2C',
    '\u00D1o\u00F1o Espa\u00F1ol',
    '\u05D3\u05D5\u05D3 \u05DB\u05D4\u05DF',
    '\uD835\uDE6B\uD835\uDE5E\uD835\uDE67\uD835\uDE69\uD835\uDE6A\uD835\uDE56\uD835\uDE61',
    'M\u00FCller Stra\u00DFe',
    '\uAE40\uCCA0\uC218'
  ],
  boundary: {
    strings: [
      '',
      ' ',
      '   ',
      'null',
      'undefined',
      'NaN',
      'true',
      'false',
      'None',
      '0',
      '-1',
      '\\n\\t\\r',
      '\t',
      '\n',
      'a'.repeat(1000),
      'a'.repeat(5000),
      '<>{}[]|\\^`',
      '!@#$%^&*()',
      '                              test                              '
    ],
    numbers: [0, -1, -0, 1, 2147483647, -2147483648, 9007199254740991, -9007199254740991, 999999999999, 0.1 + 0.2, 1e308, -1e308, NaN, Infinity, -Infinity],
    dates: ['1970-01-01', '2000-01-01', '2000-02-29', '2038-01-19', '1999-12-31', '2100-02-28', '9999-12-31', '0001-01-01', '2024-02-29', '0000-00-00']
  },
  emails: [
    'user+tag@example.com',
    '"user name"@example.com',
    'user@[127.0.0.1]',
    'a@b.c',
    'user@sub.domain.example.com',
    'user.name+tag@example.co.uk',
    'user@@example.com',
    '@example.com',
    'user@',
    'user @example.com',
    '.user@example.com',
    'user.@example.com',
    'user@example',
    "user'name@example.com",
    'a'.repeat(64) + '@example.com'
  ],
  urls: [
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'http://localhost',
    'http://127.0.0.1:8080',
    'http://[::1]',
    'ftp://example.com',
    'http://example.com/path?q=' + encodeURIComponent("'; DROP TABLE;--"),
    'http://example.com/<script>',
    'http://',
    '//example.com',
    'http://example.com/path with spaces',
    'http://exam ple.com'
  ],
  phones: [
    '000-000-0000',
    '+0 (000) 000-0000',
    '911',
    '+1-800-FLOWERS',
    '1'.repeat(20),
    '+999999999999',
    '(555) 555-5555',
    '',
    '+1',
    'not-a-phone'
  ],
  passwords: [
    '',
    ' ',
    'a',
    '12345678',
    'password',
    "pass'word",
    'pass"word',
    'pass<script>word',
    'a'.repeat(1000),
    '\t\n\r',
    'P@$$w0rd!',
    '密码测试',
    '🔐🔑🗝️'
  ],
  creditCards: [
    '0000000000000000',
    '9999999999999999',
    '1234',
    '1234567890123456789',
    'abcd-efgh-ijkl-mnop',
    '4111-1111-1111-1111',
    '',
    '0',
    '-1'
  ]
};

/* ============================================================
   STANDARD GENERATORS
   ============================================================ */
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }
function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

var standardGen = {
  firstName: function () { return pick(FIRST_NAMES); },
  lastName: function () { return pick(LAST_NAMES); },
  age: function () { return randInt(1, 85); },
  email: function () {
    var first = pick(FIRST_NAMES).toLowerCase();
    var last = pick(LAST_NAMES).toLowerCase();
    var sep = pick(['.', '_', '']);
    return first + sep + last + randInt(1, 99) + '@' + pick(DOMAINS);
  },
  phone: function () {
    return '(' + randInt(200, 999) + ') ' + randInt(200, 999) + '-' + String(randInt(1000, 9999));
  },
  address: function () {
    return randInt(100, 9999) + ' ' + pick(STREETS) + ', ' + pick(CITIES) + ', ' + pick(STATES) + ' ' + String(randInt(10000, 99999));
  },
  date: function () {
    var y = randInt(1990, 2030);
    var m = String(randInt(1, 12)).padStart(2, '0');
    var d = String(randInt(1, 28)).padStart(2, '0');
    return y + '-' + m + '-' + d;
  },
  uuid: function () {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
      var r = Math.random() * 16 | 0;
      return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
  },
  integer: function () { return randInt(-10000, 100000); },
  boolean: function () { return Math.random() > 0.5; },
  url: function () {
    return 'https://' + pick(COMPANIES).toLowerCase().replace(/[^a-z]/g, '') + '.' + pick(TLDS) + '/' + pick(LOREM_WORDS);
  },
  ip: function () {
    return randInt(1, 255) + '.' + randInt(0, 255) + '.' + randInt(0, 255) + '.' + randInt(1, 254);
  },
  password: function () {
    var chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*';
    var len = randInt(8, 20);
    var pw = '';
    if (window.crypto && window.crypto.getRandomValues) {
      var values = new Uint32Array(len);
      window.crypto.getRandomValues(values);
      for (var i = 0; i < len; i++) pw += chars[values[i] % chars.length];
    } else {
      for (var j = 0; j < len; j++) pw += chars[Math.floor(Math.random() * chars.length)];
    }
    return pw;
  },
  creditCard: function () {
    var prefixes = ['4111111111111', '5500000000000', '340000000000', '601100000000'];
    var prefix = pick(prefixes);
    while (prefix.length < 16) prefix += randInt(0, 9);
    return prefix.substring(0, 16);
  },
  company: function () { return pick(COMPANIES); },
  color: function () {
    return '#' + Math.floor(Math.random() * 16777215).toString(16).padStart(6, '0');
  },
  text: function () {
    var len = randInt(5, 15);
    var words = [];
    for (var i = 0; i < len; i++) words.push(pick(LOREM_WORDS));
    var s = words.join(' ');
    return s.charAt(0).toUpperCase() + s.slice(1) + '.';
  }
};

/* ============================================================
   EDGE CASE GENERATORS
   ============================================================ */
var edgeGen = {
  firstName: function () {
    var pool = EDGE.unicode.concat(EDGE.sqlInjection.slice(0, 3), EDGE.xss.slice(0, 3), EDGE.boundary.strings.slice(0, 8));
    return pick(pool);
  },
  lastName: function () {
    var pool = EDGE.unicode.concat(EDGE.sqlInjection.slice(3, 6), EDGE.xss.slice(3, 6), EDGE.boundary.strings.slice(3, 10));
    return pick(pool);
  },
  age: function () {
    var pool = [-1, 0, 0.5, 17, 17.999, 18, -999, 999, NaN, Infinity, 'null', 'undefined', '', '<script>alert(1)</script>', "' OR '1'='1"];
    return pick(pool);
  },
  email: function () { return pick(EDGE.emails); },
  phone: function () { return pick(EDGE.phones); },
  address: function () {
    var pool = EDGE.sqlInjection.concat(EDGE.xss, EDGE.unicode, EDGE.boundary.strings.slice(0, 10));
    return pick(pool);
  },
  date: function () { return pick(EDGE.boundary.dates); },
  uuid: function () {
    var pool = [
      '00000000-0000-0000-0000-000000000000',
      'ffffffff-ffff-ffff-ffff-ffffffffffff',
      'not-a-uuid',
      '',
      '12345',
      '{' + standardGen.uuid() + '}',
      standardGen.uuid().toUpperCase(),
      "'; DROP TABLE;--",
      standardGen.uuid().replace(/-/g, ''),
      'g'.repeat(36)
    ];
    return pick(pool);
  },
  integer: function () {
    return pick(EDGE.boundary.numbers);
  },
  boolean: function () {
    var pool = [true, false, 'true', 'false', 'TRUE', 'FALSE', '0', '1', 'yes', 'no', '', null, 'null', 2, -1];
    return pick(pool);
  },
  url: function () { return pick(EDGE.urls); },
  ip: function () {
    var pool = [
      '0.0.0.0', '255.255.255.255', '127.0.0.1', '::1', '999.999.999.999',
      '192.168.1.', '.1.1.1', '1.2.3.4.5', '', 'not-an-ip',
      '10.0.0.0/8', '::ffff:192.168.1.1'
    ];
    return pick(pool);
  },
  password: function () { return pick(EDGE.passwords); },
  creditCard: function () { return pick(EDGE.creditCards); },
  company: function () {
    var pool = EDGE.sqlInjection.concat(EDGE.xss, EDGE.unicode).slice(0, 15);
    return pick(pool);
  },
  color: function () {
    var pool = ['#000000', '#ffffff', '#gggggg', 'not-a-color', '', '#12', '#1234567', 'rgb(0,0,0)', 'rgba(0,0,0,1)', '#', 'red', 'transparent'];
    return pick(pool);
  },
  text: function () {
    var pool = EDGE.sqlInjection.concat(EDGE.xss, EDGE.unicode, EDGE.boundary.strings);
    return pick(pool);
  }
};

/* ============================================================
   FIELD LABELS (for display)
   ============================================================ */
var FIELD_LABELS = {
  firstName: 'first_name',
  lastName: 'last_name',
  age: 'age',
  email: 'email',
  phone: 'phone',
  address: 'address',
  date: 'date',
  uuid: 'uuid',
  integer: 'integer',
  boolean: 'boolean',
  url: 'url',
  ip: 'ip_address',
  password: 'password',
  creditCard: 'credit_card',
  company: 'company',
  color: 'color',
  text: 'text'
};

/* ============================================================
   GENERATE
   ============================================================ */
var outputSection = document.getElementById('outputSection');
var outputBody = document.getElementById('outputBody');
var outputStats = document.getElementById('outputStats');
var outputTitle = document.getElementById('outputTitle');

var generatedData = [];
var generatedOutput = '';

generateBtn.addEventListener('click', function () {
  var selectedFields = [];
  document.querySelectorAll('#fieldCheckboxes input[type="checkbox"]:checked').forEach(function (cb) {
    selectedFields.push(cb.value);
  });

  if (selectedFields.length === 0) {
    showToast('Please select at least one data field');
    return;
  }

  var count = parseInt(document.getElementById('recordCount').value, 10) || 10;
  count = Math.max(1, Math.min(500, count));
  var format = document.getElementById('outputFormat').value;
  var gen = currentMode === 'edge' ? edgeGen : standardGen;

  // Generate records
  generatedData = [];
  for (var i = 0; i < count; i++) {
    var record = {};
    selectedFields.forEach(function (field) {
      record[FIELD_LABELS[field]] = gen[field]();
    });
    generatedData.push(record);
  }

  // Format output
  if (format === 'json') {
    generatedOutput = JSON.stringify(generatedData, null, 2);
  } else if (format === 'csv') {
    generatedOutput = toCSV(generatedData, selectedFields);
  } else {
    generatedOutput = toText(generatedData, selectedFields);
  }

  outputBody.textContent = generatedOutput;
  outputTitle.textContent = currentMode === 'edge' ? 'Edge Case Data' : 'Generated Data';
  outputStats.textContent = count + ' records \u00B7 ' + selectedFields.length + ' fields \u00B7 ' + (currentMode === 'edge' ? 'Edge Case' : 'Standard') + ' mode \u00B7 ' + format.toUpperCase();
  outputSection.classList.add('is-visible');
  outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
});

function toCSV(data, fields) {
  var headers = fields.map(function (f) { return FIELD_LABELS[f]; });
  var lines = [headers.join(',')];
  data.forEach(function (row) {
    var vals = headers.map(function (h) {
      var v = row[h];
      if (v === null || v === undefined) return '""';
      var s = String(v).replace(/"/g, '""');
      s = s.replace(/\r\n|\r|\n/g, ' ');
      return '"' + s + '"';
    });
    lines.push(vals.join(','));
  });
  return lines.join('\n');
}

function toText(data, fields) {
  var headers = fields.map(function (f) { return FIELD_LABELS[f]; });
  var lines = [];
  data.forEach(function (row, i) {
    lines.push('--- Record ' + (i + 1) + ' ---');
    headers.forEach(function (h) {
      lines.push('  ' + h + ': ' + String(row[h]));
    });
    lines.push('');
  });
  return lines.join('\n');
}

/* ============================================================
   COPY / DOWNLOAD / CLEAR
   ============================================================ */
document.getElementById('copyBtn').addEventListener('click', function () {
  if (!generatedOutput) return;
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(generatedOutput).then(function () {
      showToast('Copied!');
    }).catch(function () {
      fallbackCopy(generatedOutput);
    });
  } else {
    fallbackCopy(generatedOutput);
  }
});

function fallbackCopy(text) {
  var textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.style.position = 'fixed';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);
  textarea.select();
  try {
    document.execCommand('copy');
    showToast('Copied!');
  } catch (e) {
    showToast('Copy failed — please copy manually');
  }
  document.body.removeChild(textarea);
}

document.getElementById('downloadBtn').addEventListener('click', function () {
  if (!generatedOutput) return;
  var format = document.getElementById('outputFormat').value;
  var ext = format === 'json' ? 'json' : format === 'csv' ? 'csv' : 'txt';
  var type = format === 'json' ? 'application/json' : format === 'csv' ? 'text/csv' : 'text/plain';
  var blob = new Blob([generatedOutput], { type: type + ';charset=utf-8;' });
  var link = document.createElement('a');
  var ts = new Date().toISOString().slice(0, 19).replace(/[T:]/g, '-');
  link.href = URL.createObjectURL(blob);
  link.download = 'test-data-' + ts + '.' + ext;
  link.click();
  URL.revokeObjectURL(link.href);
  showToast('Downloaded!');
});

document.getElementById('clearBtn').addEventListener('click', function () {
  generatedData = [];
  generatedOutput = '';
  outputBody.textContent = '';
  outputSection.classList.remove('is-visible');
});

/* ============================================================
   HELPERS
   ============================================================ */
var toastTimer;
function showToast(msg) {
  var toast = document.getElementById('copyToast');
  clearTimeout(toastTimer);
  toast.textContent = msg;
  toast.classList.add('is-visible');
  toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 1500);
}

/* ============================================================
   PREFERENCES (persist user selections in localStorage)
   ============================================================ */
function savePrefs() {
  try {
    var checkboxes = document.querySelectorAll('#fieldCheckboxes input[type="checkbox"]');
    var fields = [];
    checkboxes.forEach(function (cb) { if (cb.checked) fields.push(cb.value); });
    var prefs = {
      fields: fields,
      count: document.getElementById('recordCount').value,
      format: document.getElementById('outputFormat').value,
      mode: currentMode
    };
    localStorage.setItem('tdg-prefs', JSON.stringify(prefs));
  } catch (e) { /* localStorage unavailable */ }
}

function loadPrefs() {
  try {
    var raw = localStorage.getItem('tdg-prefs');
    if (!raw) return;
    var prefs = JSON.parse(raw);

    if (prefs.fields) {
      var checkboxes = document.querySelectorAll('#fieldCheckboxes input[type="checkbox"]');
      checkboxes.forEach(function (cb) {
        cb.checked = prefs.fields.indexOf(cb.value) !== -1;
      });
    }
    if (prefs.count) document.getElementById('recordCount').value = prefs.count;
    if (prefs.format) document.getElementById('outputFormat').value = prefs.format;
    if (prefs.mode === 'edge') document.getElementById('modeEdge').click();
  } catch (e) { /* localStorage unavailable or corrupt */ }
}

loadPrefs();

// Save prefs on any config change
document.getElementById('recordCount').addEventListener('change', savePrefs);
document.getElementById('outputFormat').addEventListener('change', savePrefs);
document.querySelectorAll('#fieldCheckboxes input[type="checkbox"]').forEach(function (cb) {
  cb.addEventListener('change', savePrefs);
});

/* ============================================================
   URL PARAMETERS (shareable configurations)
   ============================================================ */
(function applyUrlParams() {
  var params = new URLSearchParams(window.location.search);
  if (params.has('fields')) {
    var fields = params.get('fields').split(',');
    var checkboxes = document.querySelectorAll('#fieldCheckboxes input[type="checkbox"]');
    checkboxes.forEach(function (cb) {
      cb.checked = fields.indexOf(cb.value) !== -1;
    });
  }
  if (params.has('count')) {
    var c = parseInt(params.get('count'), 10);
    if (c >= 1 && c <= 500) document.getElementById('recordCount').value = c;
  }
  if (params.has('format')) {
    var f = params.get('format');
    if (['json', 'csv', 'text'].indexOf(f) !== -1) document.getElementById('outputFormat').value = f;
  }
  if (params.get('mode') === 'edge') document.getElementById('modeEdge').click();
})();
