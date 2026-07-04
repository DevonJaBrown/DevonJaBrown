const express = require('express');
const cors = require('cors');
const path = require('path');
const { execSync } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the site's dist directory
const distPath = path.join(__dirname, '..', 'site', 'dist');
app.use(express.static(distPath));

// POST /api/waitlist — sign up for early access
app.post('/api/waitlist', async (req, res) => {
  try {
    const { email } = req.body;

    // Validate email
    if (!email || typeof email !== 'string') {
      return res.status(400).json({ error: 'Email is required.' });
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email.trim())) {
      return res.status(400).json({ error: 'Please provide a valid email address.' });
    }

    const cleanEmail = email.trim().toLowerCase();

    // Insert into database via team-db CLI
    try {
      execSync(
        `team-db "INSERT INTO waitlist (email, created_at) VALUES ('${cleanEmail.replace(/'/g, "''")}', datetime('now'))"`,
        { stdio: 'pipe' }
      );
    } catch (dbErr) {
      const stderr = dbErr.stderr?.toString() || '';
      if (stderr.includes('UNIQUE')) {
        return res.status(409).json({ error: 'This email is already on the waitlist!' });
      }
      throw dbErr;
    }

    return res.status(201).json({ message: 'Successfully joined the waitlist!' });
  } catch (err) {
    console.error('Waitlist error:', err);
    return res.status(500).json({ error: 'Something went wrong. Please try again.' });
  }
});

// GET /api/waitlist/count — get total waitlist count (for analytics)
app.get('/api/waitlist/count', (req, res) => {
  try {
    const result = execSync(
      `team-db "SELECT COUNT(*) as count FROM waitlist"`,
      { stdio: 'pipe', encoding: 'utf-8' }
    );
    const data = JSON.parse(result);
    return res.json({ count: data[0]?.count || 0 });
  } catch (err) {
    console.error('Count error:', err);
    return res.status(500).json({ error: 'Could not retrieve count.' });
  }
});

// Fallback to index.html for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(distPath, 'index.html'));
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Cadence AI server running on http://0.0.0.0:${PORT}`);
});