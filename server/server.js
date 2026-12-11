import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { randomBytes } from 'crypto';
import { fileURLToPath } from 'url';
import { createClient } from '@supabase/supabase-js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function loadLocalServerEnvironment() {
  const envFile = path.resolve(__dirname, '..', '.env');
  if (!fs.existsSync(envFile)) return;

  const serverKeys = new Set([
    'ADMIN_EMAIL',
    'SUPABASE_URL',
    'SUPABASE_SERVICE_ROLE_KEY',
    'SUPABASE_STORAGE_BUCKET',
    'FRONTEND_ORIGIN',
    'PORT',
  ]);
  const lines = fs.readFileSync(envFile, 'utf-8').replace(/^\uFEFF/, '').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*(?:export\s+)?([A-Z_]+)\s*=\s*(.*?)\s*$/);
    if (!match || !serverKeys.has(match[1]) || process.env[match[1]] !== undefined) continue;

    let value = match[2];
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, '').trim();
    }
    process.env[match[1]] = value;
  }
}

loadLocalServerEnvironment();

const app = express();
const PORT = process.env.PORT || 5000;
const allowedOrigins = (process.env.FRONTEND_ORIGIN || 'http://localhost:3000,http://127.0.0.1:3000,http://localhost:4000,http://127.0.0.1:4000')
  .split(',')
  .map(origin => origin.trim())
  .filter(Boolean);
const supabaseUrl = process.env.SUPABASE_URL;
const supabaseServiceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
const supabaseStorageBucket = process.env.SUPABASE_STORAGE_BUCKET || 'business-image';
const hasSupabaseCredentials = Boolean(supabaseUrl && supabaseServiceRoleKey);

if (Boolean(supabaseUrl) !== Boolean(supabaseServiceRoleKey)) {
  throw new Error('Set both SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY, or leave both unset for local development.');
}

if (process.env.NODE_ENV === 'production' && !hasSupabaseCredentials) {
  throw new Error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY are required in production.');
}

const supabase = hasSupabaseCredentials
  ? createClient(supabaseUrl, supabaseServiceRoleKey, {
      auth: { autoRefreshToken: false, persistSession: false },
    })
  : null;

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// Database file path
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');
const PRODUCT_IMAGE_DIR = path.join(DATA_DIR, 'product-images');
const PRODUCT_IMAGE_TYPES = new Map([
  ['image/jpeg', { extension: 'jpg', signature: bytes => bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff }],
  ['image/png', { extension: 'png', signature: bytes => bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a])) }],
  ['image/webp', { extension: 'webp', signature: bytes => bytes.toString('ascii', 0, 4) === 'RIFF' && bytes.toString('ascii', 8, 12) === 'WEBP' }],
]);

async function requireAdmin(req, res, next) {
  const token = req.get('Authorization')?.replace(/^Bearer\s+/i, '');
  const adminEmail = process.env.ADMIN_EMAIL?.trim().toLowerCase();

  if (!token) {
    return res.status(401).json({ error: 'Sign in to access the admin console.' });
  }

  if (!supabase || !adminEmail) {
    return res.status(503).json({ error: 'Admin authentication is not configured on the API server.' });
  }

  try {
    const payload = token.split('.')[1];
    if (!payload) {
      return res.status(401).json({ error: 'Your admin session is invalid or expired. Sign in again.' });
    }

    let claims;
    try {
      claims = JSON.parse(Buffer.from(payload, 'base64').toString('utf8'));
    } catch {
      return res.status(401).json({ error: 'Your admin session is invalid or expired. Sign in again.' });
    }

    const { data, error } = await supabase.auth.getUser(token);
    if (error) {
      if (error.status === 401 || error.status === 403) {
        return res.status(401).json({ error: 'Your admin session is invalid or expired. Sign in again.' });
      }
      return next(error);
    }

    if (!data.user || data.user.email?.trim().toLowerCase() !== adminEmail) {
      return res.status(403).json({ error: 'This account is not authorized to manage the site.' });
    }

    if (claims.aal !== 'aal2') {
      return res.status(403).json({ error: 'Complete authenticator verification to access the admin console.' });
    }

    next();
  } catch (error) {
    next(error);
  }
}

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}
fs.mkdirSync(PRODUCT_IMAGE_DIR, { recursive: true });
app.use('/uploads/product-images', express.static(PRODUCT_IMAGE_DIR, {
  fallthrough: false,
  index: false,
  maxAge: '1y',
  immutable: true,
  setHeaders(res) {
    res.setHeader('X-Content-Type-Options', 'nosniff');
  },
}));

// Initial seed data if database file does not exist
const initialDatabase = {
  businesses: [
    {
      id: "b1",
      slug: "papeterie",
      name: "Papeterie Saint François Co Ltd",
      tagline: "Supplying Education, Equipping Business",
      email: "vedastechristine@gmail.com",
      phone: "+250 788 247 068",
      whatsapp: "250788247068",
      address: " Rwanda"
    },
    {
      id: "b2",
      slug: "joyful-advisor",
      name: "Joyful Advisor Ltd",
      tagline: "Empowering Businesses, Creating Opportunities",
      email: "vedastechristine@gmail.com",
      phone: "+250 788 247 068 / +250 788 793 776 / +250 785 974 312",
      whatsapp: "250788247068",
      address: " Rwanda"
    }
  ],
  products: [
    {
      id: "sch-1",
      name: "Exercise Books & Ruled Notebooks (Cahiers)",
      nameRw: "Amakaye y'Umwimerere y'Abanyeshuri (Cahiers)",
      category: "school",
      description: "Quality lined, squared, and graph notebooks (96 / 192 pages) suitable for primary, secondary, and university students.",
      unit: "per unit",
      inStock: true,
      featured: true
    },
    {
      id: "sch-2",
      name: "Mathematical Geometry Sets & Precision Rulers",
      nameRw: "Ibikoresho by'Imibare (Boîte Géométrique & Rulers)",
      category: "school",
      description: "Complete metal and transparent geometry tins including protractor, set squares, compass, divider, and 30cm rulers.",
      unit: "per set",
      inStock: true,
      featured: true
    },
    {
      id: "sch-3",
      name: "Ballpoint Pens & Colored Pencils Sets",
      nameRw: "Amakaramu y'Ibara n'Amasuka (Bic & Pencils)",
      category: "school",
      description: "Smooth-writing blue, black, and red pens, plus 12-pack and 24-pack artist colored pencils and sharpeners.",
      unit: "box / pack",
      inStock: true,
      featured: false
    },
    {
      id: "sch-4",
      name: "Dust-Free White & Colored School Chalk",
      nameRw: "Ikirabo Cyera n'icy'Amabara cy'Amashuri (Chalk)",
      category: "school",
      description: "High-grade non-toxic blackboard chalk for schools and training academies.",
      unit: "box of 100",
      inStock: true,
      featured: false
    },
    {
      id: "sch-backpack-for-pc",
      name: "Backpack for Laptop",
      nameRw: "Igikapu cyo mu mugongo cya Mudasobwa",
      category: "school",
      description: "A backpack for carrying a laptop and everyday school or work essentials.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/back%20pack%20for%20pc.png",
      unit: "per bag",
      inStock: true,
      featured: false
    },
    {
      id: "sch-laptop-bag",
      name: "Laptop Bag",
      nameRw: "Igikapu cya Mudasobwa",
      category: "school",
      description: "A bag for carrying and protecting a laptop while travelling to school or work.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/laptop%20bag%20.png",
      unit: "per bag",
      inStock: true,
      featured: false
    },
    {
      id: "sch-school-bag-children",
      name: "School Bag for Children",
      nameRw: "Igikapu cy'Ishuri cy'Abana",
      category: "school",
      description: "A school bag for children to carry books and everyday school supplies.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/school%20bag%20for%20children%20.png",
      unit: "per bag",
      inStock: true,
      featured: false
    },
    {
      id: "off-1",
      name: "Premium Multipurpose A4 Copy Paper (80 GSM)",
      nameRw: "Impapuro zo Gucapaho za A4 (Ramme 500)",
      category: "office",
      description: "High-brightness, jam-free A4 paper reams (500 sheets) ideal for high-volume office printing and official documents.",
      unit: "per ream (500 sheets)",
      inStock: true,
      featured: true
    },
    {
      id: "off-2",
      name: "Heavy-Duty Lever Arch Files & Folders (Classeurs)",
      nameRw: "Amadosiye Akomeye yo Kubikamo Impapuro (Classeurs)",
      category: "office",
      description: "Rigid 75mm spine document storage binders with metal edge protectors for company archives and accounting files.",
      unit: "per binder",
      inStock: true,
      featured: true
    },
    {
      id: "off-3",
      name: "Custom Corporate Rubber Stamps & Ink Pads",
      nameRw: "Kora Kashe y'Ubucuruzi (Trodat Self-Inking Stamp)",
      category: "office",
      description: "Trodat Printy self-inking stamps customized with your company name, registration number (TIN), and logo.",
      unit: "per stamp",
      inStock: true,
      featured: true
    },
    {
      id: "off-4",
      name: "Heavy Duty Desktop Staplers, Staples & Packaging Tape",
      nameRw: "Agasimbuzo, Ibyuma n'Umutego w'Impapuro (Agrafeuse & Tape)",
      category: "office",
      description: "Office staplers (20 to 100 sheets capacity), standard No. 10 / 24/6 staples, and durable adhesive packing tapes.",
      unit: "per item",
      inStock: true,
      featured: false
    },
    {
      id: "it-1",
      name: "Multifunction Laser & Inkjet Office Printers",
      nameRw: "Imashini Zicapa Z'Ibiro (Printers HP, Canon, Epson)",
      category: "it",
      description: "High-speed color and monochrome multifunction printers (Print, Copy, Scan, Wi-Fi) from HP, Canon, and Epson.",
      unit: "per unit",
      inStock: true,
      featured: true
    },
    {
      id: "it-2",
      name: "Original HP, Canon & Epson Ink Bottles & Toner Cartridges",
      nameRw: "Wino z'Umwimerere (Cartridges & Toners HP / Canon / Epson)",
      category: "it",
      description: "Genuine high-yield black and color replacement ink tanks and laser toner cartridges for crisp printing.",
      unit: "per cartridge / bottle",
      inStock: true,
      featured: true
    },
    {
      id: "it-3",
      name: "Computer Accessories (Mice, Keyboards, USB Flash Drives)",
      nameRw: "Ibikoresho bya Mudasobwa (Mice, Keyboards, Flash Disks)",
      category: "it",
      description: "Ergonomic USB optical mice, keyboards, Kingston/SanDisk flash drives (32GB, 64GB, 128GB), and extension cables.",
      unit: "per unit",
      inStock: true,
      featured: false
    },
    {
      id: "sch-manuscript-book",
      name: "Manuscript Exercise Book",
      nameRw: "Igitabo kinini cy'imyandikire",
      category: "school",
      description: "A large hard-cover manuscript notebook with squared pages for schoolwork, notes, and records.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/big%20notebook%20fis.png",
      unit: "per book",
      inStock: true,
      featured: false
    },
    {
      id: "sch-colored-exercise-book",
      name: "Coloured Exercise Books",
      nameRw: "Amakaye y'imyitozo afite amabara",
      category: "school",
      description: "Colour-covered exercise books for school notes and everyday class assignments.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/colered%20exercise%20book%20.png",
      unit: "per book",
      inStock: true,
      featured: false
    },
    {
      id: "sch-highlighter-set",
      name: "Highlighter Pens",
      nameRw: "Amakaramu agaragaza amagambo y'ingenzi",
      category: "school",
      description: "Bright-coloured highlighter pens for marking important information in notes and documents.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/highlighter.png",
      unit: "per set",
      inStock: true,
      featured: false
    },
    {
      id: "sch-jambo-notebook",
      name: "Jambo Notebook",
      nameRw: "Ikaye ya Jambo",
      category: "school",
      description: "A Jambo-branded school notebook with a durable blue cover for everyday writing.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/jambo%20notebook.png",
      unit: "per book",
      inStock: true,
      featured: false
    },
    {
      id: "sch-nkunda-amahoro-book",
      name: "Nkunda Amahoro Exercise Book",
      nameRw: "Ikaye y'imyitozo ya Nkunda Amahoro",
      category: "school",
      description: "A school exercise book with the Nkunda Amahoro cover and spaces for student details.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/nkundamahoro.png",
      unit: "per book",
      inStock: true,
      featured: false
    },
    {
      id: "sch-pen-holder",
      name: "Mesh Desk Pen Holder",
      nameRw: "Agakoresho ko gushyiramo amakaramu",
      category: "school",
      description: "A mesh desk cup for organizing pens, pencils, scissors, and other small stationery.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/pen%20holder.png",
      unit: "per holder",
      inStock: true,
      featured: false
    },
    {
      id: "sch-periodic-table",
      name: "Periodic Table Chart",
      nameRw: "Imbonerahamwe y'ibinyabutabire",
      category: "school",
      description: "A periodic table reference chart for classroom display and student study.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/periodical%20.png",
      unit: "per chart",
      inStock: true,
      featured: false
    },
    {
      id: "off-adhesive-tape",
      name: "Double-Sided Adhesive Tape",
      nameRw: "Tape ifatanya impande zombi",
      category: "office",
      description: "A double-sided adhesive tape roll for general office, school, and craft use.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/adhesive%20tape.png",
      unit: "per roll",
      inStock: true,
      featured: false
    },
    {
      id: "it-brother-printer",
      name: "Brother Multifunction Printer",
      nameRw: "Mucapyi ya Brother ikora imirimo myinshi",
      category: "it",
      description: "A Brother multifunction printer for everyday document printing and copying.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/brother%20printer.png",
      unit: "per printer",
      inStock: true,
      featured: false
    },
    {
      id: "it-ink-refill-bottles",
      name: "Printer Ink Refill Bottles",
      nameRw: "Amacupa y'ino yo gucapa",
      category: "it",
      description: "Printer ink refill bottles shown in black, cyan, magenta, and yellow; compatibility depends on printer model.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/cartidge%20ink.png",
      unit: "per bottle",
      inStock: true,
      featured: false
    },
    {
      id: "it-keyboard",
      name: "Computer Keyboard",
      nameRw: "Mwandikisho ya mudasobwa",
      category: "it",
      description: "A compact computer keyboard for everyday typing.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/keyboard.png",
      unit: "per keyboard",
      inStock: true,
      featured: false
    },
    {
      id: "it-mouse",
      name: "Wired Computer Mouse",
      nameRw: "Mouse ya mudasobwa ifite umugozi",
      category: "it",
      description: "A wired USB computer mouse for everyday desktop use.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/mouse%20.png",
      unit: "per mouse",
      inStock: true,
      featured: false
    },
    {
      id: "it-sandisk-flash-drive",
      name: "SanDisk USB Flash Drive",
      nameRw: "Flash ya SanDisk",
      category: "it",
      description: "A SanDisk USB flash drive for portable file storage; capacity options depend on stock.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/sandisk%20flash%20.png",
      unit: "per drive",
      inStock: true,
      featured: false
    },
    {
      id: "it-toner-cartridge",
      name: "Laser Toner Cartridge",
      nameRw: "Toner ya mucapyi ya laser",
      category: "it",
      description: "A laser-printer toner cartridge; model compatibility and colour options depend on availability.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/toner%20catridge.png",
      unit: "per cartridge",
      inStock: true,
      featured: false
    },
    {
      id: "sch-pencil-sharpener",
      name: "Pencils and Sharpener",
      nameRw: "Amakaramu y'igiti n'agatyazura",
      category: "school",
      description: "Writing pencils and a sharpener for schoolwork, drawing, and everyday use.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/pencil%20and%20sharpenr.png",
      unit: "per set",
      inStock: true,
      featured: false
    },
    {
      id: "off-stamp-pad",
      name: "Stamp Pad",
      nameRw: "Agakoresho ko gushyiraho wino ya kashe",
      category: "office",
      description: "An ink pad for use with manual rubber stamps; ink colour depends on availability.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/stamp%20pad.png",
      unit: "per pad",
      inStock: true,
      featured: false
    },
    {
      id: "it-canon-printer",
      name: "Canon Printer",
      nameRw: "Mucapyi ya Canon",
      category: "it",
      description: "A Canon printer for documents and other everyday printing; model and functions depend on availability.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/canon%20printer.png",
      unit: "per printer",
      inStock: true,
      featured: false
    },
    {
      id: "it-hp-printer",
      name: "HP Printer",
      nameRw: "Mucapyi ya HP",
      category: "it",
      description: "An HP printer for documents and other everyday printing; model and functions depend on availability.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/hp%20printer.png",
      unit: "per printer",
      inStock: true,
      featured: false
    },
    {
      id: "it-laptop",
      name: "Laptop Computer",
      nameRw: "Mudasobwa igendanwa",
      category: "it",
      description: "A laptop for study, office work, and everyday computing; specifications depend on the available model.",
      imageUrl: "https://xaxkxkegnkeuunsdfenx.supabase.co/storage/v1/object/public/business-image/laptop%20.png",
      unit: "per laptop",
      inStock: true,
      featured: false
    }
  ],
  inquiries: [
    {
      id: "INQ-101",
      customerName: "Immaculée Mukamana",
      phone: "+250 788 112 233",
      email: "immaculee@example.rw",
      department: "Joyful Advisor Ltd",
      service: "Accounting & Finance Consultancy",
      message: "We need assistance with annual RRA tax filing and payroll setup for 12 staff members.",
      date: new Date().toISOString(),
      status: "new"
    },
    {
      id: "INQ-102",
      customerName: "Kigali Academic Institute",
      phone: "+250 788 445 566",
      email: "procurement@kai.edu.rw",
      department: "Papeterie Saint François",
      service: "A4 Copy Paper Reams & Exercise Books",
      message: "Requesting a proforma invoice for 50 reams of A4 paper and 200 student exercise books.",
      date: new Date(Date.now() - 86400000).toISOString(),
      status: "in_progress"
    }
  ],
  idea_submissions: [
    {
      id: "IDEA-201",
      authorName: "Claude Nzeyimana",
      phone: "+250 788 990 011",
      category: "Computer Training",
      text: "Could you introduce evening computer training sessions (6:00 PM - 8:00 PM) for professionals who work during the day?",
      date: new Date(Date.now() - 172800000).toISOString(),
      status: "reviewed"
    }
  ]
};

// Database helper functions
const PRODUCT_CATALOG_SEED_VERSION = 3;
const PRODUCT_CATALOG_SEED_IDS = [
  "sch-manuscript-book",
  "sch-colored-exercise-book",
  "sch-pencil-sharpener",
  "sch-highlighter-set",
  "sch-jambo-notebook",
  "sch-nkunda-amahoro-book",
  "sch-pen-holder",
  "sch-periodic-table",
  "off-adhesive-tape",
  "off-stamp-pad",
  "it-brother-printer",
  "it-canon-printer",
  "it-hp-printer",
  "it-laptop",
  "it-ink-refill-bottles",
  "it-keyboard",
  "it-mouse",
  "it-sandisk-flash-drive",
  "it-toner-cartridge",
  "sch-backpack-for-pc",
  "sch-laptop-bag",
  "sch-school-bag-children"
];
const PRODUCT_CATALOG_LATEST_SEED_IDS = [
  "sch-backpack-for-pc",
  "sch-laptop-bag",
  "sch-school-bag-children"
];
let databaseState;
let persistenceQueue = Promise.resolve();

function readLocalDb() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify(initialDatabase, null, 2), 'utf-8');
    return initialDatabase;
  }
  try {
    const raw = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    console.error('Error reading database file, resetting to initial seed:', err);
    return initialDatabase;
  }
}

function readDb() {
  if (!databaseState) throw new Error('The database has not finished initializing.');
  return databaseState;
}

async function writeDb(data) {
  databaseState = data;
  const snapshot = JSON.parse(JSON.stringify(data));

  if (!supabase) {
    fs.writeFileSync(DB_FILE, JSON.stringify(snapshot, null, 2), 'utf-8');
    return;
  }

  persistenceQueue = persistenceQueue.catch(() => {}).then(async () => {
    const { error } = await supabase
      .from('app_state')
      .upsert({ id: 'main', payload: snapshot, updated_at: new Date().toISOString() });
    if (error) throw error;
  });
  await persistenceQueue;
}

function addMissingSeedProducts(storedState, seedIds) {
  const products = Array.isArray(storedState.products) ? storedState.products : [];
  const existingIds = new Set(products.map(product => product.id));
  const newProducts = initialDatabase.products.filter(product =>
    seedIds.includes(product.id) && !existingIds.has(product.id)
  );
  return {
    ...storedState,
    products: [...products, ...newProducts],
    productCatalogSeedVersion: PRODUCT_CATALOG_SEED_VERSION
  };
}

// One-time cleanup of products that are already stored:
// - removes the old priceRwf / priceUsd fields (prices are no longer used)
// - fills an EMPTY or missing nameRw from the seed list (never overwrites a name the owner set)
// - sets a missing featured flag (from the seed list, otherwise false)
// Returns changed: false when nothing needed fixing, so the database is only written when necessary.
function cleanStoredProducts(storedState) {
  if (!Array.isArray(storedState.products)) {
    return { state: storedState, changed: false, fixedIds: [] };
  }

  const seedById = new Map(initialDatabase.products.map(product => [product.id, product]));
  const fixedIds = [];

  const products = storedState.products.map(product => {
    const { priceRwf, priceUsd, ...cleaned } = product;
    const seed = seedById.get(product.id);
    let changed = priceRwf !== undefined || priceUsd !== undefined;

    if (typeof cleaned.nameRw !== 'string' || !cleaned.nameRw.trim()) {
      const seedNameRw = seed && typeof seed.nameRw === 'string' ? seed.nameRw : '';
      if (cleaned.nameRw !== seedNameRw) {
        cleaned.nameRw = seedNameRw;
        changed = true;
      }
    }

    if (typeof cleaned.featured !== 'boolean') {
      cleaned.featured = seed ? seed.featured === true : false;
      changed = true;
    }

    if (changed) fixedIds.push(product.id);
    return changed ? cleaned : product;
  });

  if (fixedIds.length === 0) {
    return { state: storedState, changed: false, fixedIds };
  }
  return { state: { ...storedState, products }, changed: true, fixedIds };
}

async function saveInitialState(storedState, mustWrite) {
  const { state, changed, fixedIds } = cleanStoredProducts(storedState);
  if (changed) {
    console.log(`🧹 Cleaned ${fixedIds.length} stored product(s): ${fixedIds.join(', ')}`);
  }
  if (mustWrite || changed) {
    await writeDb(state);
  } else {
    databaseState = state;
  }
}

async function initializeDatabase() {
  if (!supabase) {
    const storedState = readLocalDb();
    if ((storedState.productCatalogSeedVersion || 0) < PRODUCT_CATALOG_SEED_VERSION) {
      await saveInitialState(addMissingSeedProducts(storedState, PRODUCT_CATALOG_LATEST_SEED_IDS), true);
    } else {
      await saveInitialState(storedState, false);
    }
    return;
  }

  const { data, error } = await supabase
    .from('app_state')
    .select('payload')
    .eq('id', 'main')
    .maybeSingle();
  if (error) throw error;

  if (data) {
    const storedState = data.payload;
    if ((storedState.productCatalogSeedVersion || 0) < PRODUCT_CATALOG_SEED_VERSION) {
      await saveInitialState(addMissingSeedProducts(storedState, PRODUCT_CATALOG_SEED_IDS), true);
    } else {
      await saveInitialState(storedState, false);
    }
    return;
  }

  databaseState = readLocalDb();
  databaseState.productCatalogSeedVersion = PRODUCT_CATALOG_SEED_VERSION;
  const { error: seedError } = await supabase
    .from('app_state')
    .insert({ id: 'main', payload: databaseState });
  if (seedError) throw seedError;
}

const asyncRoute = handler => (req, res, next) => {
  Promise.resolve(handler(req, res, next)).catch(next);
};

// ---------------- API ROUTES ----------------

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'Saint François Business Group API Server',
    timestamp: new Date().toISOString()
  });
});

// GET all products
app.get('/api/products', (req, res) => {
  const db = readDb();
  // Defaults only fill fields that are missing; a product's own values always win.
  let items = (db.products || []).map(product => ({ nameRw: '', featured: false, ...product }));
  const { category, search } = req.query;

  if (category && category !== 'all') {
    items = items.filter(p => p.category === category);
  }

  if (search) {
    const q = search.toLowerCase();
    items = items.filter(p =>
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
    );
  }

  res.json(items);
});

function validateProduct(product) {
  const validCategory = ['school', 'office', 'it'].includes(product.category);
  return Boolean(
    typeof product.name === 'string' &&
    product.name.trim() &&
    typeof product.description === 'string' &&
    validCategory &&
    typeof product.unit === 'string' && product.unit.trim()
  );
}

function normalizeProduct(product, id) {
  return {
    id,
    name: product.name.trim(),
    nameRw: typeof product.nameRw === 'string' ? product.nameRw.trim() : '',
    category: product.category,
    description: product.description.trim(),
    imageUrl: typeof product.imageUrl === 'string' ? product.imageUrl.trim() : '',
    unit: product.unit.trim(),
    inStock: product.inStock !== false,
    featured: product.featured === true
  };
}

// Product management (Owner action)
app.post('/api/product-images', requireAdmin, (req, res, next) => {
  const contentType = req.get('Content-Type')?.split(';')[0].toLowerCase();
  if (!PRODUCT_IMAGE_TYPES.has(contentType)) {
    return res.status(415).json({ error: 'Choose a JPG, PNG, or WebP image.' });
  }

  express.raw({ type: contentType, limit: '5mb' })(req, res, error => {
    if (error) {
      const status = error.status === 413 ? 413 : 400;
      return res.status(status).json({
        error: status === 413 ? 'Choose an image smaller than 5 MB.' : 'Could not read the uploaded image.',
      });
    }
    next();
  });
}, asyncRoute(async (req, res) => {
  const imageType = PRODUCT_IMAGE_TYPES.get(req.get('Content-Type')?.split(';')[0].toLowerCase());
  if (!imageType || !Buffer.isBuffer(req.body) || req.body.length === 0 || !imageType.signature(req.body)) {
    return res.status(400).json({ error: 'The selected file is not a valid JPG, PNG, or WebP image.' });
  }

  const filename = `${randomBytes(16).toString('hex')}.${imageType.extension}`;
  if (supabase) {
    const { error } = await supabase.storage
      .from(supabaseStorageBucket)
      .upload(filename, req.body, { contentType: req.get('Content-Type'), upsert: false });
    if (error) throw error;
    const { data } = supabase.storage.from(supabaseStorageBucket).getPublicUrl(filename);
    return res.status(201).json({ imageUrl: data.publicUrl });
  }

  fs.writeFileSync(path.join(PRODUCT_IMAGE_DIR, filename), req.body, { flag: 'wx' });
  res.status(201).json({ imageUrl: `/uploads/product-images/${filename}` });
}));

app.post('/api/products', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  if (!validateProduct(req.body)) {
    return res.status(400).json({ error: 'Enter a name, description, valid category, and unit.' });
  }

  const newProduct = normalizeProduct(req.body, 'prod-' + randomBytes(8).toString('hex'));
  db.products.unshift(newProduct);
  await writeDb(db);
  res.status(201).json(newProduct);
}));

app.patch('/api/products/:id', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  const index = db.products.findIndex(product => product.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found.' });
  if (!validateProduct(req.body)) {
    return res.status(400).json({ error: 'Enter a name, description, valid category, and unit.' });
  }

  db.products[index] = normalizeProduct(req.body, req.params.id);
  await writeDb(db);
  res.json(db.products[index]);
}));

app.delete('/api/products/:id', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  const originalCount = db.products.length;
  db.products = db.products.filter(product => product.id !== req.params.id);
  if (db.products.length === originalCount) return res.status(404).json({ error: 'Product not found.' });
  await writeDb(db);
  res.status(204).end();
}));

function validateService(service) {
  return Boolean(
    typeof service.title === 'string' && service.title.trim() &&
    typeof service.description === 'string' && service.description.trim() &&
    typeof service.category === 'string' && service.category.trim() &&
    Array.isArray(service.deliverables) &&
    service.deliverables.every(item => typeof item === 'string')
  );
}

function normalizeService(service, id) {
  return {
    id,
    title: service.title.trim(),
    category: service.category,
    description: service.description.trim(),
    imageUrl: typeof service.imageUrl === 'string' ? service.imageUrl.trim() : '',
    deliverables: service.deliverables.map(item => item.trim()).filter(Boolean),
    partnerLogos: Array.isArray(service.partnerLogos)
      ? service.partnerLogos.filter(item => typeof item === 'string').map(item => item.trim()).filter(Boolean)
      : [],
    badge: typeof service.badge === 'string' ? service.badge.trim() : ''
  };
}

app.get('/api/services', (req, res) => {
  const db = readDb();
  res.json({
    services: db.services || [],
    initialized: db.servicesInitialized === true
  });
});

app.post('/api/services/initialize', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  if (db.servicesInitialized === true) {
    return res.status(409).json({ error: 'Services have already been initialized.' });
  }
  if (!Array.isArray(req.body.services) || req.body.services.some(service => !validateService(service))) {
    return res.status(400).json({ error: 'A valid initial services list is required.' });
  }

  db.services = req.body.services.map(service => normalizeService(service, service.id));
  db.servicesInitialized = true;
  await writeDb(db);
  res.status(201).json({ services: db.services, initialized: true });
}));

app.post('/api/services', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  if (!validateService(req.body)) return res.status(400).json({ error: 'Enter a title, category, description, and valid deliverables.' });
  if (!Array.isArray(db.services)) db.services = [];
  const service = normalizeService(req.body, 'srv-' + randomBytes(8).toString('hex'));
  db.services.unshift(service);
  db.servicesInitialized = true;
  await writeDb(db);
  res.status(201).json(service);
}));

app.patch('/api/services/:id', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  if (!Array.isArray(db.services)) db.services = [];
  const index = db.services.findIndex(service => service.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Service not found.' });
  if (!validateService(req.body)) return res.status(400).json({ error: 'Enter a title, category, description, and valid deliverables.' });
  db.services[index] = normalizeService(req.body, req.params.id);
  await writeDb(db);
  res.json(db.services[index]);
}));

app.delete('/api/services/:id', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  if (!Array.isArray(db.services)) db.services = [];
  const originalCount = db.services.length;
  db.services = db.services.filter(service => service.id !== req.params.id);
  if (db.services.length === originalCount) return res.status(404).json({ error: 'Service not found.' });
  await writeDb(db);
  res.status(204).end();
}));

// GET all inquiries (Admin)
app.get('/api/inquiries', requireAdmin, (req, res) => {
  const db = readDb();
  res.json(db.inquiries || []);
});

// POST customer inquiry (From Contact page or Joyful Advisor booking)
app.post('/api/inquiries', asyncRoute(async (req, res) => {
  const db = readDb();
  const { customerName, phone, email, department, service, message } = req.body;

  if (!customerName || !phone || !message) {
    return res.status(400).json({ error: 'Customer name, phone, and message are required.' });
  }

  const newInquiry = {
    id: 'INQ-' + Math.floor(100 + Math.random() * 900),
    customerName,
    phone,
    email: email || '',
    department: department || 'General Group Inquiries',
    service: service || 'General Inquiry',
    message,
    date: new Date().toISOString(),
    status: 'new'
  };

  db.inquiries.unshift(newInquiry);
  await writeDb(db);
  res.status(201).json({ success: true, inquiry: newInquiry });
}));

// PATCH update inquiry status
app.patch('/api/inquiries/:id/status', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const { status } = req.body;

  const inq = db.inquiries.find(i => i.id === id);
  if (!inq) {
    return res.status(404).json({ error: 'Inquiry not found' });
  }

  inq.status = status || inq.status;
  await writeDb(db);
  res.json({ success: true, inquiry: inq });
}));

app.delete('/api/inquiries/:id', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  const inquiries = db.inquiries || [];
  const updatedInquiries = inquiries.filter(inquiry => inquiry.id !== req.params.id);
  if (updatedInquiries.length === inquiries.length) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }
  db.inquiries = updatedInquiries;
  await writeDb(db);
  res.status(204).end();
}));

// GET all idea submissions (Admin)
app.get('/api/ideas', requireAdmin, (req, res) => {
  const db = readDb();
  res.json(db.idea_submissions || []);
});

// POST new idea submission ("Share Your Ideas" form)
app.post('/api/ideas', asyncRoute(async (req, res) => {
  const db = readDb();
  const { authorName, phone, category, text } = req.body;

  if (!authorName || !phone || !text) {
    return res.status(400).json({ error: 'Author name, phone, and suggestion text are required.' });
  }

  const newIdea = {
    id: 'IDEA-' + Math.floor(200 + Math.random() * 800),
    authorName,
    phone,
    category: category || 'General Suggestion',
    text,
    date: new Date().toISOString(),
    status: 'new'
  };

  db.idea_submissions.unshift(newIdea);
  await writeDb(db);
  res.status(201).json({ success: true, idea: newIdea });
}));

app.delete('/api/ideas/:id', requireAdmin, asyncRoute(async (req, res) => {
  const db = readDb();
  const ideas = db.idea_submissions || [];
  const updatedIdeas = ideas.filter(idea => idea.id !== req.params.id);
  if (updatedIdeas.length === ideas.length) {
    return res.status(404).json({ error: 'Community idea not found.' });
  }
  db.idea_submissions = updatedIdeas;
  await writeDb(db);
  res.status(204).end();
}));

// GET Dashboard Stats
app.get('/api/admin/stats', requireAdmin, (req, res) => {
  const db = readDb();
  res.json({
    totalProducts: db.products ? db.products.length : 0,
    totalInquiries: db.inquiries ? db.inquiries.length : 0,
    newInquiries: db.inquiries ? db.inquiries.filter(i => i.status === 'new').length : 0,
    totalIdeas: db.idea_submissions ? db.idea_submissions.length : 0,
    newIdeas: db.idea_submissions ? db.idea_submissions.filter(i => i.status === 'new').length : 0
  });
});

app.use((error, req, res, next) => {
  console.error('API request failed:', error);
  if (res.headersSent) return next(error);
  res.status(500).json({ error: 'The request could not be completed.' });
});

async function startServer() {
  await initializeDatabase();
  app.listen(PORT, '0.0.0.0', () => {
    console.log('=======================================================');
    console.log('🚀 Saint François Business Group Backend Server Live!');
    console.log(`📡 Port: ${PORT}`);
    console.log(`🗄️ Database: ${supabase ? 'Supabase app_state' : DB_FILE}`);
    console.log('=======================================================');
  });
}

startServer().catch(error => {
  console.error('Could not start API server:', error);
  process.exitCode = 1;
});
