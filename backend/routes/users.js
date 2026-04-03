const express = require('express');
const router = express.Router();
const User = require('../models/User');
const PDFDocument = require('pdfkit');

// GET all users
router.get('/', async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST create user
router.post('/', async (req, res) => {
  try {
    const user = new User(req.body);
    const saved = await user.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT update user
router.put('/:id', async (req, res) => {
  try {
    const updated = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE user
router.delete('/:id', async (req, res) => {
  try {
    await User.findByIdAndDelete(req.params.id);
    res.json({ message: 'User deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.get('/:id/pdf', async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    const doc = new PDFDocument({ margin: 0, size: 'A4' });

    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', `attachment; filename=user_${user._id}.pdf`);
    doc.pipe(res);

    const W = 595.28;
    const H = 841.89;

    doc.rect(0, 0, W, 110).fill('#0f172a');

    // Accent line
    doc.rect(0, 110, W, 4).fill('#3b82f6');

    // Avatar circle
    doc.circle(60, 55, 30).fill('#1e3a5f');
    const initials = user.fullName.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
    doc.fillColor('#63b3ed').font('Helvetica-Bold').fontSize(16)
       .text(initials, 45, 44, { width: 30, align: 'center' });

    // Name & title in header
    doc.fillColor('#f0f4ff').font('Helvetica-Bold').fontSize(20)
       .text(user.fullName, 105, 28);
    doc.fillColor('#93c5fd').font('Helvetica').fontSize(11)
       .text(user.occupation + '  ·  ' + user.email, 105, 54);
    doc.fillColor('#64748b').font('Helvetica').fontSize(9)
       .text('User Registration Report', 105, 76);

    // Doc ID top right
    doc.fillColor('#334155').font('Helvetica').fontSize(8)
       .text(`ID: ${user._id}`, W - 180, 20, { width: 160, align: 'right' });
    doc.text(`Generated: ${new Date().toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })}`,
       W - 180, 34, { width: 160, align: 'right' });

    let y = 130;

    const sectionTitle = (title) => {
      doc.rect(40, y, W - 80, 24).fill('#1e293b');
      doc.rect(40, y, 4, 24).fill('#3b82f6');
      doc.fillColor('#93c5fd').font('Helvetica-Bold').fontSize(8)
         .text(title.toUpperCase(), 52, y + 8, { letterSpacing: 1.5 });
      y += 32;
    };

    const row = (label, value, col = 0, totalCols = 1) => {
      const colW = (W - 80) / totalCols;
      const x = 40 + col * colW;
      const rowH = 32;

      // alternating bg handled outside
      doc.fillColor('#64748b').font('Helvetica').fontSize(8)
         .text(label.toUpperCase(), x + 10, y + 6, { width: colW * 0.38 });
      doc.fillColor('#e2e8f0').font('Helvetica').fontSize(10)
         .text(value || '—', x + colW * 0.4, y + 5, { width: colW * 0.55 });
    };

    const twoColRow = (l1, v1, l2, v2) => {
      // row bg
      doc.rect(40, y, W - 80, 32).fill('#0f1a2e');
      doc.rect(40, y, W - 80, 32).stroke('#1e293b').lineWidth(0.5);
      row(l1, v1, 0, 2);
      row(l2, v2, 1, 2);
      y += 32;
    };

    const oneColRow = (l1, v1) => {
      doc.rect(40, y, W - 80, 32).fill('#0f1a2e');
      doc.rect(40, y, W - 80, 32).stroke('#1e293b').lineWidth(0.5);
      const x = 50;
      doc.fillColor('#64748b').font('Helvetica').fontSize(8)
         .text(l1.toUpperCase(), x, y + 6, { width: 160 });
      doc.fillColor('#e2e8f0').font('Helvetica').fontSize(10)
         .text(v1 || '—', x + 170, y + 5, { width: W - 80 - 180 });
      y += 32;
    };

    sectionTitle('Personal Information');
    twoColRow('Full Name', user.fullName, 'Gender', user.gender);
    twoColRow('Date of Birth', new Date(user.dob).toLocaleDateString('en-IN', { day:'2-digit', month:'long', year:'numeric' }),
              'Predicted Age', user.predictedAge ? `${user.predictedAge} yrs` : '—');
    twoColRow('Phone', user.phone, 'Email', user.email);

    y += 16;

    sectionTitle('Address Details');
    oneColRow('Address Line 1', user.address1);
    if (user.address2) oneColRow('Address Line 2', user.address2);
    twoColRow('Country', user.country, 'State / Province', user.state);
    twoColRow('City', user.city, 'Zip Code', user.zipCode);

    y += 16;

    sectionTitle('Professional Details');
    twoColRow('Occupation', user.occupation,
              'Annual Income', user.annualIncome ? `₹ ${Number(user.annualIncome).toLocaleString('en-IN')}` : '—');

    y += 16;

    sectionTitle('Signature');

    if (user.signature) {
      const imgData = user.signature.replace(/^data:image\/png;base64,/, '');
      const imgBuffer = Buffer.from(imgData, 'base64');

      doc.rect(40, y, W - 80, 110).fill('#0f1a2e');
      doc.rect(40, y, W - 80, 110).stroke('#1e293b').lineWidth(0.5);

      // Dotted baseline
      doc.moveTo(80, y + 88).lineTo(W - 80, y + 88)
         .dash(3, { space: 4 }).stroke('#334155').undash();

      doc.image(imgBuffer, 60, y + 10, { height: 75, fit: [200, 75] });

      doc.fillColor('#334155').font('Helvetica').fontSize(8)
         .text('Authorized Signature', 60, y + 92);
    }

    y += 130;

    doc.rect(0, H - 36, W, 36).fill('#0f172a');
    doc.rect(0, H - 40, W, 4).fill('#3b82f6');
    doc.fillColor('#475569').font('Helvetica').fontSize(8)
       .text('This document is system generated and does not require a physical stamp.',
             40, H - 24, { width: W - 80, align: 'center' });

    doc.end();

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;