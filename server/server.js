import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { randomBytes, timingSafeEqual } from 'crypto';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Database file path
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'database.json');
const adminSessions = new Map();
const ADMIN_SESSION_TTL = 8 * 60 * 60 * 1000;

function loadLocalAdminCredentials() {
  const envFile = path.resolve(__dirname, '..', '.env');
  if (!fs.existsSync(envFile)) return;

  const lines = fs.readFileSync(envFile, 'utf-8').replace(/^\uFEFF/, '').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*(?:export\s+)?(ADMIN_EMAIL|ADMIN_PASSWORD)\s*=\s*(.*?)\s*$/);
    if (!match || process.env[match[1]] !== undefined) continue;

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

loadLocalAdminCredentials();

function isValidAdminCredential(input, expected) {
  const inputBuffer = Buffer.from(input);
  const expectedBuffer = Buffer.from(expected);
  return inputBuffer.length === expectedBuffer.length && timingSafeEqual(inputBuffer, expectedBuffer);
}

function requireAdmin(req, res, next) {
  const token = req.get('Authorization')?.replace(/^Bearer\s+/i, '');
  const expiresAt = token ? adminSessions.get(token) : undefined;

  if (!expiresAt || expiresAt <= Date.now()) {
    if (token) adminSessions.delete(token);
    return res.status(401).json({ error: 'Please sign in again to manage the catalog.' });
  }

  req.adminToken = token;
  next();
}

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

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
      priceRwf: 800,
      priceUsd: 0.60,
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
      priceRwf: 2500,
      priceUsd: 1.90,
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
      priceRwf: 3500,
      priceUsd: 2.70,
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
      priceRwf: 3000,
      priceUsd: 2.30,
      unit: "box of 100",
      inStock: true,
      featured: false
    },
    {
      id: "off-1",
      name: "Premium Multipurpose A4 Copy Paper (80 GSM)",
      nameRw: "Impapuro zo Gucapaho za A4 (Ramme 500)",
      category: "office",
      description: "High-brightness, jam-free A4 paper reams (500 sheets) ideal for high-volume office printing and official documents.",
      priceRwf: 6500,
      priceUsd: 5.00,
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
      priceRwf: 4500,
      priceUsd: 3.50,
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
      priceRwf: 25000,
      priceUsd: 19.00,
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
      priceRwf: 7500,
      priceUsd: 5.80,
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
      priceRwf: 195000,
      priceUsd: 150.00,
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
      priceRwf: 18000,
      priceUsd: 14.00,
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
      priceRwf: 9000,
      priceUsd: 7.00,
      unit: "per unit",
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
function readDb() {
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

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
}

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
  let items = db.products || [];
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
  const priceRwf = Number(product.priceRwf);
  const priceUsd = Number(product.priceUsd);
  const validCategory = ['school', 'office', 'it'].includes(product.category);
  return Boolean(
    typeof product.name === 'string' &&
    product.name.trim() &&
    typeof product.description === 'string' &&
    validCategory &&
    Number.isFinite(priceRwf) && priceRwf >= 0 &&
    Number.isFinite(priceUsd) && priceUsd >= 0 &&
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
    priceRwf: Number(product.priceRwf),
    priceUsd: Number(product.priceUsd),
    unit: product.unit.trim(),
    inStock: product.inStock !== false,
    featured: product.featured === true
  };
}

// Product management (Owner action)
app.post('/api/products', requireAdmin, (req, res) => {
  const db = readDb();
  if (!validateProduct(req.body)) {
    return res.status(400).json({ error: 'Enter a name, description, valid category, non-negative prices, and unit.' });
  }

  const newProduct = normalizeProduct(req.body, 'prod-' + randomBytes(8).toString('hex'));
  db.products.unshift(newProduct);
  writeDb(db);
  res.status(201).json(newProduct);
});

app.patch('/api/products/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const index = db.products.findIndex(product => product.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Product not found.' });
  if (!validateProduct(req.body)) {
    return res.status(400).json({ error: 'Enter a name, description, valid category, non-negative prices, and unit.' });
  }

  db.products[index] = normalizeProduct(req.body, req.params.id);
  writeDb(db);
  res.json(db.products[index]);
});

app.delete('/api/products/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const originalCount = db.products.length;
  db.products = db.products.filter(product => product.id !== req.params.id);
  if (db.products.length === originalCount) return res.status(404).json({ error: 'Product not found.' });
  writeDb(db);
  res.status(204).end();
});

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

app.post('/api/services/initialize', requireAdmin, (req, res) => {
  const db = readDb();
  if (db.servicesInitialized === true) {
    return res.status(409).json({ error: 'Services have already been initialized.' });
  }
  if (!Array.isArray(req.body.services) || req.body.services.some(service => !validateService(service))) {
    return res.status(400).json({ error: 'A valid initial services list is required.' });
  }

  db.services = req.body.services.map(service => normalizeService(service, service.id));
  db.servicesInitialized = true;
  writeDb(db);
  res.status(201).json({ services: db.services, initialized: true });
});

app.post('/api/services', requireAdmin, (req, res) => {
  const db = readDb();
  if (!validateService(req.body)) return res.status(400).json({ error: 'Enter a title, category, description, and valid deliverables.' });
  if (!Array.isArray(db.services)) db.services = [];
  const service = normalizeService(req.body, 'srv-' + randomBytes(8).toString('hex'));
  db.services.unshift(service);
  db.servicesInitialized = true;
  writeDb(db);
  res.status(201).json(service);
});

app.patch('/api/services/:id', requireAdmin, (req, res) => {
  const db = readDb();
  if (!Array.isArray(db.services)) db.services = [];
  const index = db.services.findIndex(service => service.id === req.params.id);
  if (index === -1) return res.status(404).json({ error: 'Service not found.' });
  if (!validateService(req.body)) return res.status(400).json({ error: 'Enter a title, category, description, and valid deliverables.' });
  db.services[index] = normalizeService(req.body, req.params.id);
  writeDb(db);
  res.json(db.services[index]);
});

app.delete('/api/services/:id', requireAdmin, (req, res) => {
  const db = readDb();
  if (!Array.isArray(db.services)) db.services = [];
  const originalCount = db.services.length;
  db.services = db.services.filter(service => service.id !== req.params.id);
  if (db.services.length === originalCount) return res.status(404).json({ error: 'Service not found.' });
  writeDb(db);
  res.status(204).end();
});

// GET all inquiries (Admin)
app.get('/api/inquiries', requireAdmin, (req, res) => {
  const db = readDb();
  res.json(db.inquiries || []);
});

// POST customer inquiry (From Contact page or Joyful Advisor booking)
app.post('/api/inquiries', (req, res) => {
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
  writeDb(db);
  res.status(201).json({ success: true, inquiry: newInquiry });
});

// PATCH update inquiry status
app.patch('/api/inquiries/:id/status', requireAdmin, (req, res) => {
  const db = readDb();
  const { id } = req.params;
  const { status } = req.body;

  const inq = db.inquiries.find(i => i.id === id);
  if (!inq) {
    return res.status(404).json({ error: 'Inquiry not found' });
  }

  inq.status = status || inq.status;
  writeDb(db);
  res.json({ success: true, inquiry: inq });
});

app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const inquiries = db.inquiries || [];
  const updatedInquiries = inquiries.filter(inquiry => inquiry.id !== req.params.id);
  if (updatedInquiries.length === inquiries.length) {
    return res.status(404).json({ error: 'Inquiry not found.' });
  }
  db.inquiries = updatedInquiries;
  writeDb(db);
  res.status(204).end();
});

// GET all idea submissions (Admin)
app.get('/api/ideas', requireAdmin, (req, res) => {
  const db = readDb();
  res.json(db.idea_submissions || []);
});

// POST new idea submission ("Share Your Ideas" form)
app.post('/api/ideas', (req, res) => {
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
  writeDb(db);
  res.status(201).json({ success: true, idea: newIdea });
});

app.delete('/api/ideas/:id', requireAdmin, (req, res) => {
  const db = readDb();
  const ideas = db.idea_submissions || [];
  const updatedIdeas = ideas.filter(idea => idea.id !== req.params.id);
  if (updatedIdeas.length === ideas.length) {
    return res.status(404).json({ error: 'Community idea not found.' });
  }
  db.idea_submissions = updatedIdeas;
  writeDb(db);
  res.status(204).end();
});

// POST Admin Login
app.post('/api/admin/login', (req, res) => {
  const { email, password } = req.body;

  if (
    !process.env.ADMIN_EMAIL ||
    !process.env.ADMIN_PASSWORD ||
    process.env.ADMIN_EMAIL.trim().toLowerCase() === 'owner@example.com' ||
    process.env.ADMIN_PASSWORD === 'change-this-to-a-strong-private-password' ||
    process.env.ADMIN_PASSWORD.length < 12
  ) {
    return res.status(503).json({ error: 'Set a private ADMIN_EMAIL and an ADMIN_PASSWORD with at least 12 characters in the root .env file.' });
  }

  if (
    typeof email !== 'string' ||
    typeof password !== 'string' ||
    !isValidAdminCredential(email.trim().toLowerCase(), process.env.ADMIN_EMAIL.trim().toLowerCase()) ||
    !isValidAdminCredential(password, process.env.ADMIN_PASSWORD)
  ) {
    return res.status(401).json({ error: 'Invalid admin credentials.' });
  }

  const token = randomBytes(32).toString('hex');
  adminSessions.set(token, Date.now() + ADMIN_SESSION_TTL);
  res.json({
    success: true,
    token,
    user: {
      email: process.env.ADMIN_EMAIL,
      role: 'owner',
      name: 'Saint François Business Owner'
    }
  });
});

app.post('/api/admin/logout', requireAdmin, (req, res) => {
  adminSessions.delete(req.adminToken);
  res.status(204).end();
});

// GET Dashboard Stats
app.get('/api/admin/stats', (req, res) => {
  const db = readDb();
  res.json({
    totalProducts: db.products ? db.products.length : 0,
    totalInquiries: db.inquiries ? db.inquiries.length : 0,
    newInquiries: db.inquiries ? db.inquiries.filter(i => i.status === 'new').length : 0,
    totalIdeas: db.idea_submissions ? db.idea_submissions.length : 0,
    newIdeas: db.idea_submissions ? db.idea_submissions.filter(i => i.status === 'new').length : 0
  });
});

// Start Express Server
app.listen(PORT, '127.0.0.1', () => {
  console.log(`=======================================================`);
  console.log(`🚀 Saint François Business Group Backend Server Live!`);
  console.log(`📡 URL: http://localhost:${PORT}`);
  console.log(`🗄️ Database: ${DB_FILE}`);
  console.log(`=======================================================`);
});
