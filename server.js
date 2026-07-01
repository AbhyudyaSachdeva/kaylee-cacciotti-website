const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// API: Contact form
app.post('/api/contact', (req, res) => {
  const { name, email, phone, service, message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
  }
  console.log('Contact form submission:', { name, email, phone, service, message });
  res.json({ success: true, message: 'Thank you! Your message has been received. Kaylee will be in touch within 24 hours.' });
});

// API: Newsletter signup
app.post('/api/newsletter', (req, res) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ success: false, message: 'Email is required.' });
  console.log('Newsletter signup:', email);
  res.json({ success: true, message: 'Welcome! You\'re now subscribed to Kaylee\'s newsletter.' });
});

// API: Booking request
app.post('/api/booking', (req, res) => {
  const { name, email, phone, service, date, notes } = req.body;
  if (!name || !email || !service) {
    return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
  }
  console.log('Booking request:', { name, email, phone, service, date, notes });
  res.json({ success: true, message: 'Booking request received! You\'ll get a confirmation email within 24 hours.' });
});

// API: Event registration
app.post('/api/event-register', (req, res) => {
  const { name, email, eventId } = req.body;
  if (!name || !email || !eventId) {
    return res.status(400).json({ success: false, message: 'Please fill in all required fields.' });
  }
  console.log('Event registration:', { name, email, eventId });
  res.json({ success: true, message: 'You\'re registered! Check your email for confirmation details.' });
});

// Serve index.html for all other routes (SPA)
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`\n✨ Kaylee Cacciotti website running at http://localhost:${PORT}\n`);
});
