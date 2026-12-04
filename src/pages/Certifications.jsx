import React, { useEffect, useRef } from 'react';
import computerNetCertificate from '../assets/certifications/Computer_Net_Certificate.png';
import datacomCourseCompletion from '../assets/certifications/HCIA-Datacom V1. Course Completion.png';
import awsMlaDomain1 from '../assets/certifications/AWS-MLA-C02-Domain-1-Review.png';
import awsMlaDomain1Pdf from '../assets/certifications/4682bb9e-fc3f-486c-987a-14a13d94ce3f.pdf';
import awsMlaDomain2 from '../assets/certifications/AWS-MLA-C02-Domain-2-Review.png';
import awsMlaDomain2Pdf from '../assets/certifications/76ab764d-aa99-4092-bde4-7d844e0656af.pdf';
import awsMlaDomain3 from '../assets/certifications/AWS-MLA-C02-Domain-3-Review.png';
import awsMlaDomain3Pdf from '../assets/certifications/bd254015-a320-48ae-89ad-bc056dd77646.pdf';
import awsMlaDomain4 from '../assets/certifications/AWS-MLA-C02-Domain-4-Review.png';
import awsMlaDomain4Pdf from '../assets/certifications/7b7aa7a8-2938-405b-ab89-088c313c91a8.pdf';
import anthropicMcp from '../assets/certifications/anthropic-intro-to-mcp.jpg';
import anthropicAgentSkills from '../assets/certifications/anthropic-intro-to-agent-skills.jpg';
import anthropicClaudeCode from '../assets/certifications/anthropic-claude-code-in-action.jpg';
import anthropicAiFluency from '../assets/certifications/anthropic-ai-capabilities-limitations.jpg';
import anthropicClaudeApi from '../assets/certifications/anthropic-claude-api.jpg';
import comptiaBadge from '../assets/certifications/badges/comptia-itf.png';
import ciscoJs1Badge from '../assets/certifications/badges/cisco-js1.png';
import ciscoJs2Badge from '../assets/certifications/badges/cisco-js2.png';
import databasesBadge from '../assets/certifications/badges/its-databases.png';
import claudeDeveloperBadge from '../assets/certifications/badges/claude-certified-developer.png';
import SectionHeader from '../components/SectionHeader';
import '../styles/global.css';
import '../styles/responsive.css';
import '../styles/certifications.css';

// Dates are YYYY-MM-DD. `expires: null` = the credential doesn't expire.
// Credential dates come from each Credly badge page; course dates from the certificates.
const credentials = [
  {
    title: 'CompTIA IT Fundamentals+',
    image: comptiaBadge,
    status: 'Earned',
    issued: '2024-12-05',
    expires: null,
    url: 'https://www.credly.com/badges/f92e6647-a29a-40d0-9f2a-55f894224d12/public_url',
  },
  {
    title: 'Cisco JavaScript Essentials 1',
    image: ciscoJs1Badge,
    status: 'Earned',
    issued: '2026-07-23',
    expires: null,
    url: 'https://www.credly.com/badges/f4f58d47-2a54-4cfd-9221-048608479b4d/public_url',
  },
  {
    title: 'Cisco JavaScript Essentials 2',
    image: ciscoJs2Badge,
    status: 'Earned',
    issued: '2026-07-23',
    expires: null,
    url: 'https://www.credly.com/badges/0c94dc1c-8d58-4c70-aec1-7ca91b036e8e/public_url',
  },
  {
    title: 'IT Specialist – Databases',
    image: databasesBadge,
    status: 'Earned',
    issued: '2026-05-06',
    expires: '2031-05-06',
    url: 'https://www.credly.com/badges/284ae140-9ca6-4365-ac18-77f81311a9af/public_url',
  },
  {
    title: 'Claude Certified Developer – Foundations',
    image: claudeDeveloperBadge,
    status: 'Earned',
    issued: '2026-12-02',
    expires: '2027-12-02',
    url: 'https://www.credly.com/badges/c5cbae78-ba8c-4126-8acb-2be801d77abf/public_url',
  },
];

const courses = [
  {
    title: 'Computer Networks Experiment – Huawei ICT Academy',
    image: computerNetCertificate,
    status: 'Completed',
    issued: '2026-09-09',
    expires: null,
    url: computerNetCertificate,
  },
  {
    title: 'HCIA-Datacom V1.0 Course – Huawei ICT Academy',
    image: datacomCourseCompletion,
    status: 'Completed',
    issued: '2026-10-11',
    expires: null,
    url: datacomCourseCompletion,
  },
  ...[
    [1, awsMlaDomain1, awsMlaDomain1Pdf],
    [2, awsMlaDomain2, awsMlaDomain2Pdf],
    [3, awsMlaDomain3, awsMlaDomain3Pdf],
    [4, awsMlaDomain4, awsMlaDomain4Pdf],
  ].map(([domain, image, pdf]) => ({
    title: `Domain ${domain} Review: AWS Certified Machine Learning Engineer – Associate (MLA-C02) – AWS Training & Certification`,
    image,
    status: 'Completed',
    issued: '2026-11-16',
    expires: null,
    url: pdf,
  })),
  // Anthropic Academy courses: only the month is known, so dates are YYYY-MM.
  ...[
    ['Introduction to Model Context Protocol (MCP) – Anthropic', anthropicMcp, '2026-11', 'kqv27nxcztat'],
    ['Introduction to Agent Skills – Anthropic', anthropicAgentSkills, '2026-11', 'yfsyi5im3q96'],
    ['AI Fluency: AI Capabilities and Limitations – Anthropic', anthropicAiFluency, '2026-11', '4b7u2yujk3fo'],
    ['Building with the Claude API – Anthropic', anthropicClaudeApi, '2026-11', 'mrhrnhgsuqxs'],
    ['Claude Code in Action – Anthropic', anthropicClaudeCode, '2026-12', 'uggdvmopkbhf'],
  ].map(([title, image, issued, credentialId]) => ({
    title,
    image,
    status: 'Completed',
    issued,
    expires: null,
    url: `https://verify.skilljar.com/c/${credentialId}`,
  })),
];

// Accepts YYYY-MM-DD, or YYYY-MM when only the month is known.
const formatDate = (iso) => {
  const monthOnly = iso.length === 7;
  return new Date(`${monthOnly ? `${iso}-01` : iso}T00:00:00Z`).toLocaleDateString('en-US', {
    month: 'short',
    ...(monthOnly ? {} : { day: 'numeric' }),
    year: 'numeric',
    timeZone: 'UTC',
  });
};

// One item layout shared by both sections, so credentials and courses line up identically.
function CredentialItem({ title, image, status, issued, expires, url }) {
  return (
    <li className="credential reveal-on-scroll">
      <a className="credential-media" href={url} target="_blank" rel="noreferrer" aria-label={`${title} (opens in a new tab)`}>
        <img src={image} alt={title} loading="lazy" />
      </a>
      <p className="credential-status">{status}</p>
      <dl className="credential-dates">
        <div>
          <dt>Issued</dt>
          <dd><time dateTime={issued}>{formatDate(issued)}</time></dd>
        </div>
        <div>
          <dt>Expires</dt>
          <dd>{expires ? <time dateTime={expires}>{formatDate(expires)}</time> : 'No expiration'}</dd>
        </div>
      </dl>
    </li>
  );
}

const Certificates = () => {
  const containerRef = useRef(null);

  useEffect(() => {
    const elements = containerRef.current?.querySelectorAll('.reveal-on-scroll');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    elements?.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page-shell" ref={containerRef}>
      <main className="page-width">
        <section id="certificates" className="section-container page-intro cert-page">
          <SectionHeader
            as="h1"
            className="reveal-on-scroll"
            index="01"
            label="Certificates"
            title="Professional credentials."
            description="Validated technical skills, industry-standard learning, and continuous growth across software, data, and cloud systems."
          />
          <ul className="credential-grid">
            {credentials.map((item) => <CredentialItem key={item.title} {...item} />)}
          </ul>
        </section>

        <section id="course-completions" className="section-container cert-page">
          <SectionHeader
            className="reveal-on-scroll"
            index="02"
            label="Courses"
            title="Course completions."
            description="A consistent record of ongoing education, practical skill-building, and professional development."
          />
          <ul className="credential-grid">
            {courses.map((item) => <CredentialItem key={item.title} {...item} />)}
          </ul>
        </section>
      </main>
    </div>
  );
};

export default Certificates;
