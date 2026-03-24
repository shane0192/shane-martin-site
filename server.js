const express = require('express');
const { Resend } = require('resend');
const path = require('path');

const app = express();
const resend = new Resend('re_dCaGkY5E_EpUotbhN8Ju9AcoFzZYrrAbi');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname)));

app.post('/api/contact', async (req, res) => {
  const { firstName, lastName, email, aboutSender, message } = req.body;

  try {
    await resend.emails.send({
      from: 'Contact Form <noreply@scopeconcierge.com>',
      to: 'shane@paperboystudios.co',
      subject: `New Contact: ${firstName} ${lastName}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>About:</strong> ${aboutSender}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
      `,
      replyTo: email,
    });

    res.json({ success: true });
  } catch (error) {
    console.error('Email send error:', error);
    res.status(500).json({ success: false, error: error.message });
  }
});

const PORT = 4444;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
