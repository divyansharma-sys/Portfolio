const puppeteer = require('puppeteer');
const fs = require('fs');
const path = require('path');

const resumeHtml = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Divyansh Sharma | Full Stack Developer & BCA Graduate</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&family=JetBrains+Mono:wght@400;500;600;700&display=swap" rel="stylesheet">
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }
    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }
    body {
      font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
      background-color: #ffffff;
      color: #0f172a;
      width: 210mm;
      height: 297mm;
      max-height: 297mm;
      padding: 14mm 16mm 12mm 16mm;
      margin: 0 auto;
      overflow: hidden;
      display: flex;
      flex-direction: column;
      justify-content: flex-start;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      line-height: 1.45;
    }

    /* Top Candidate Header */
    .header {
      padding-bottom: 12px;
      border-bottom: 1.5px solid #e2e8f0;
      margin-bottom: 16px;
    }
    .header-top {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
    }
    .candidate-name {
      font-size: 26px;
      font-weight: 800;
      color: #0f172a;
      letter-spacing: -0.5px;
      line-height: 1.1;
    }
    .candidate-role {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      font-weight: 700;
      color: #2563eb;
      text-transform: uppercase;
      letter-spacing: 0.6px;
      margin-top: 4px;
    }
    .contact-row {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 14px;
      margin-top: 8px;
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: #475569;
    }
    .contact-item {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      color: #334155;
      text-decoration: none;
    }
    .contact-item svg {
      width: 13px;
      height: 13px;
      color: #2563eb;
    }
    .contact-sep {
      color: #94a3b8;
    }

    /* Section Headings */
    .section-title {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10.5px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 1.2px;
      color: #2563eb;
      margin-bottom: 8px;
    }

    .section {
      margin-bottom: 16px;
    }

    /* Executive Profile */
    .profile-text {
      font-size: 11.5px;
      color: #334155;
      line-height: 1.55;
      text-align: justify;
    }

    /* Skills Grid */
    .skills-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
    }
    .skill-card {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 9px 12px;
      font-size: 11px;
      line-height: 1.45;
    }
    .skill-label {
      font-weight: 700;
      color: #0f172a;
      display: block;
      margin-bottom: 3px;
    }
    .skill-value {
      color: #475569;
    }

    /* Experience */
    .exp-title-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .exp-role {
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
    .exp-sub {
      font-size: 11px;
      color: #64748b;
      margin-bottom: 4px;
    }
    .exp-desc {
      font-size: 11.5px;
      color: #334155;
      line-height: 1.5;
    }

    /* Education */
    .edu-title-row {
      display: flex;
      justify-content: space-between;
      align-items: baseline;
    }
    .edu-degree {
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
    }
    .edu-dates {
      font-family: 'JetBrains Mono', monospace;
      font-size: 11px;
      color: #64748b;
    }
    .edu-school {
      font-size: 11px;
      color: #64748b;
      margin-bottom: 4px;
    }
    .edu-desc {
      font-size: 11.5px;
      color: #334155;
      line-height: 1.5;
    }

    /* Projects */
    .project-card {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 8px;
      padding: 10px 14px;
    }
    .project-title {
      font-size: 13px;
      font-weight: 700;
      color: #0f172a;
      margin-bottom: 2px;
    }
    .project-subtitle {
      font-family: 'JetBrains Mono', monospace;
      font-size: 10px;
      color: #64748b;
      margin-bottom: 6px;
    }
    .project-desc {
      font-size: 11.5px;
      color: #334155;
      line-height: 1.5;
      margin-bottom: 6px;
    }
    .project-bullets {
      padding-left: 18px;
      font-size: 11px;
      color: #475569;
      line-height: 1.5;
    }
    .project-bullets li {
      margin-bottom: 2px;
    }
  </style>
</head>
<body>
  <!-- Header -->
  <div class="header">
    <div class="header-top">
      <div>
        <h1 class="candidate-name">DIVYANSH SHARMA</h1>
        <div class="candidate-role">Full Stack Developer &bull; BCA Graduate</div>
      </div>
    </div>
    <div class="contact-row">
      <span class="contact-item">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
        ds4455955@gmail.com
      </span>
      <span class="contact-sep">&bull;</span>
      <span class="contact-item">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/></svg>
        India (Remote Available)
      </span>
      <span class="contact-sep">&bull;</span>
      <span class="contact-item">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
        linkedin.com/in/divyansh-sharma-a6bb48434
      </span>
    </div>
  </div>

  <!-- Executive Profile -->
  <div class="section">
    <div class="section-title">EXECUTIVE PROFILE</div>
    <p class="profile-text">
      As a BCA graduate with a deep commitment to modern software engineering, I specialize in architecting backend systems with Python, Django, and Django REST Framework, paired seamlessly with reactive, accessible user interfaces built in React.js. My approach balances backend rigor—database normalization, secure authentication, and optimized API payloads—with intuitive frontend aesthetics.
    </p>
  </div>

  <!-- Core Competencies & Stack -->
  <div class="section">
    <div class="section-title">CORE COMPETENCIES & STACK</div>
    <div class="skills-grid">
      <div class="skill-card">
        <span class="skill-label">Backend Architecture:</span>
        <span class="skill-value">Python, Django, Django REST Framework (DRF), RESTful API Design, JWT Authentication, Object-Relational Mapping (ORM).</span>
      </div>
      <div class="skill-card">
        <span class="skill-label">Frontend Engineering:</span>
        <span class="skill-value">HTML5, CSS3, JavaScript (ES6+), React.js, Responsive Web Design, Tailwind CSS, State Management.</span>
      </div>
      <div class="skill-card">
        <span class="skill-label">Database & Performance:</span>
        <span class="skill-value">PostgreSQL, SQLite, Schema Normalization, Relational Modeling, Query Optimization (select_related).</span>
      </div>
      <div class="skill-card">
        <span class="skill-label">Development Workflow:</span>
        <span class="skill-value">Git, GitHub Version Control, Agile Sprints, API Documentation (OpenAPI/Swagger), Postman.</span>
      </div>
    </div>
  </div>

  <!-- Experience -->
  <div class="section">
    <div class="section-title">EXPERIENCE</div>
    <div class="exp-title-row">
      <span class="exp-role">Full Stack Developer Intern</span>
    </div>
    <div class="exp-sub">IT Infonity | 6 Months</div>
    <p class="exp-desc">
      Designed and implemented end-to-end features for robust web applications using Python, Django, DRF, and React.js.
    </p>
  </div>

  <!-- Education -->
  <div class="section">
    <div class="section-title">EDUCATION</div>
    <div class="edu-title-row">
      <span class="edu-degree">Bachelor of Computer Applications (BCA)</span>
      <span class="edu-dates">2023 &mdash; 2026</span>
    </div>
    <div class="edu-school">Himachal Pradesh University (HPU)</div>
    <p class="edu-desc">
      Focus on Web Technologies, Object-Oriented Programming (OOP), and Database Management Systems (DBMS).
    </p>
  </div>

  <!-- Key Engineering Projects -->
  <div class="section" style="margin-bottom: 0;">
    <div class="section-title">KEY ENGINEERING PROJECTS</div>
    <div class="project-card">
      <div class="project-title">Aura Sound E-Commerce</div>
      <div class="project-subtitle">India's Leading Lifestyle Audio & Wearables Brand &bull; Technologies: React.js, HTML5, CSS3, JavaScript, Tailwind CSS</div>
      <p class="project-desc">
        A premium frontend e-commerce platform for wireless earbuds, headphones, smartwatches, speakers, and gaming gear. Designed with a sleek, modern interface prioritizing user experience and product showcase.
      </p>
      <ul class="project-bullets">
        <li>Stateless architecture utilizing local storage for cart persistence</li>
        <li>Optimized asset delivery and fast load times</li>
      </ul>
    </div>
  </div>
</body>
</html>
`;

(async () => {
  console.log('Launching Puppeteer...');
  const browser = await puppeteer.launch({
    headless: 'new',
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  const page = await browser.newPage();
  
  await page.setContent(resumeHtml, { waitUntil: 'networkidle0' });

  // Generate PDF
  const outputPath = path.join(__dirname, 'public', 'Divyansh_Sharma_Resume.pdf');
  console.log('Writing PDF to', outputPath);
  await page.pdf({
    path: outputPath,
    format: 'A4',
    pageRanges: '1',
    printBackground: true,
    margin: {
      top: '0mm',
      bottom: '0mm',
      left: '0mm',
      right: '0mm'
    }
  });

  console.log('PDF generated successfully!');
  await browser.close();
})();
