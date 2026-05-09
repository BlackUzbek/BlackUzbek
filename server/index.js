import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import path from 'node:path';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';

const app = express();
const port = process.env.PORT || 4000;
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const memoryRegistrations = [];
let memoryContent = null;
let mongoReady = false;

const registrationSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  phone: { type: String, required: true, trim: true },
  course: { type: String, required: true, trim: true },
  message: { type: String, default: '', trim: true },
}, { timestamps: true });

const contentSchema = new mongoose.Schema({
  key: { type: String, unique: true, default: 'site' },
  data: { type: mongoose.Schema.Types.Mixed, required: true },
}, { timestamps: true });

const Registration = mongoose.model('Registration', registrationSchema);
const SiteContent = mongoose.model('SiteContent', contentSchema);

app.use(cors());
app.use(express.json({ limit: '1mb' }));

if (process.env.MONGO_URI) {
  mongoose.connect(process.env.MONGO_URI)
    .then(() => {
      mongoReady = true;
      console.log('MongoDB connected');
    })
    .catch((error) => {
      console.warn('MongoDB unavailable, using in-memory fallback:', error.message);
    });
} else {
  console.warn('MONGO_URI is not set, using in-memory fallback.');
}

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, mongoReady });
});

app.post('/api/registrations', async (req, res) => {
  const payload = {
    name: String(req.body.name || '').trim(),
    phone: String(req.body.phone || '').trim(),
    course: String(req.body.course || '').trim(),
    message: String(req.body.message || '').trim(),
  };

  if (!payload.name || !payload.phone || !payload.course) {
    return res.status(400).json({ error: 'name, phone and course are required' });
  }

  if (mongoReady) {
    const saved = await Registration.create(payload);
    return res.status(201).json(saved);
  }

  const saved = { ...payload, _id: randomUUID(), createdAt: new Date().toISOString() };
  memoryRegistrations.unshift(saved);
  return res.status(201).json(saved);
});

app.get('/api/registrations', async (_req, res) => {
  if (mongoReady) {
    const items = await Registration.find().sort({ createdAt: -1 }).limit(100);
    return res.json(items);
  }
  return res.json(memoryRegistrations);
});

app.get('/api/content', async (_req, res) => {
  if (mongoReady) {
    const item = await SiteContent.findOne({ key: 'site' });
    return res.json(item?.data || null);
  }
  return res.json(memoryContent);
});

app.put('/api/content', async (req, res) => {
  if (mongoReady) {
    const item = await SiteContent.findOneAndUpdate(
      { key: 'site' },
      { key: 'site', data: req.body },
      { new: true, upsert: true },
    );
    return res.json(item.data);
  }
  memoryContent = req.body;
  return res.json(memoryContent);
});

app.use(express.static(path.join(__dirname, '..', 'dist')));
app.use((_req, res) => {
  res.sendFile(path.join(__dirname, '..', 'dist', 'index.html'));
});

app.listen(port, () => {
  console.log(`IMKON LC server running on http://localhost:${port}`);
});
