import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, Award, X } from 'lucide-react'

// image: '/certs/file-name.png' => file public/certs/ madhe thev.
// image nasel tar null thev, card var icon disel.
  const certificates = [
  { title: 'Introduction to MERN Stack', issuer: 'Simplilearn', date: 'Jun 2026', category: 'Web Development', image: '/certs/simplilearn-mern-stack.jpg' },
  { title: 'ReactJS Course Completion', issuer: 'Infosys Springboard', date: 'Jun 2026', category: 'Web Development', image: '/certs/infosys-reactjs.jpg' },
  { title: 'C Programming (88%)', issuer: 'MKCL KLiC', date: 'May 2024', category: 'Programming', image: '/certs/mkcl-c.jpg' },
  { title: 'C++ (97%)', issuer: 'MKCL KLiC', date: 'Nov 2024', category: 'Programming', image: '/certs/mkcl-cpp.jpg' },
  { title: 'Java (76%)', issuer: 'MKCL KLiC', date: 'Dec 2025', category: 'Programming', image: '/certs/mkcl-java.jpg' },
  { title: 'Claude 101', issuer: 'Claude Academy', date: 'Dec 2026', category: 'AI', image: '/certs/claude-101.jpg' },
  { title: 'Claude Code 101', issuer: 'Claude Academy', date: 'Dec 2026', category: 'AI', image: '/certs/claude-code-101.jpg' },
  { title: 'Claude Code in Action', issuer: 'Claude Academy', date: 'Dec 2026', category: 'AI', image: '/certs/claude-code-in-action.jpg' },
  { title: 'AI Fluency', issuer: 'Claude Academy', date: 'Dec 2026', category: 'AI', image: '/certs/claude-ai-fluency.jpg' },
  { title: 'Get Started with Codex', issuer: 'OpenAI Academy', date: '2026', category: 'AI', image: '/certs/openai-get-started-codex.jpg' },
  { title: 'Codex Workflows', issuer: 'OpenAI Academy', date: '2026', category: 'AI', image: '/certs/openai-codex-workflows.jpg' },
  { title: 'Build Agentic Systems', issuer: 'OpenAI Academy', date: '2026', category: 'AI', image: '/certs/openai-agentic-systems.jpg' },
  { title: 'Build with RAG', issuer: 'OpenAI Academy', date: '2026', category: 'AI', image: '/certs/openai-build-with-rag.jpg' },
  { title: 'AI Foundations', issuer: 'OpenAI Academy', date: '2026', category: 'AI', image: '/certs/openai-ai-foundations.jpg' },
  { title: 'AI Fundamentals: Foundations for Understanding AI', issuer: 'IBM SkillsBuild', date: 'Dec 2026', category: 'AI', image: '/certs/ibm-ai-fundamentals.jpg' },
  { title: 'AI Fundamentals Glossary', issuer: 'IBM SkillsBuild', date: 'Dec 2026', category: 'AI', image: '/certs/ibm-ai-fundamentals-glossary.jpg' },
  { title: 'AI Forms and Functions', issuer: 'IBM SkillsBuild', date: 'Dec 2026', category: 'AI', image: '/certs/ibm-ai-forms-functions.jpg' },
  { title: 'Neural Networks and Deep Learning', issuer: 'IBM SkillsBuild', date: 'Dec 2026', category: 'AI', image: '/certs/ibm-neural-networks.jpg' },
  { title: 'Machine Learning', issuer: 'IBM SkillsBuild', date: 'Dec 2026', category: 'AI', image: '/certs/ibm-machine-learning.jpg' },
  { title: 'The Intelligence Behind AI', issuer: 'IBM SkillsBuild', date: 'Dec 2026', category: 'AI', image: '/certs/ibm-intelligence-behind-ai.jpg' },
  { title: 'Intro to AI', issuer: 'IBM SkillsBuild', date: 'Dec 2026', category: 'AI', image: '/certs/ibm-intro-to-ai.jpg' },
  { title: 'Canva Essentials', issuer: 'Canva', date: 'Oct 2026', category: 'Design', image: '/certs/canva-essentials.jpg' },
  { title: 'Computer Typing GCC-TBC (English 30 WPM, A+)', issuer: 'MSCE Pune', date: 'Jan 2026', category: 'Skills', image: '/certs/gcc-tbc-typing.jpg' },
];

const categories = ['All', ...new Set(certificates.map((c) => c.category))]

export default function Certificates() {
  const [filter, setFilter] = useState('All')
  const [preview, setPreview] = useState(null)

  const list = filter === 'All' ? certificates : certificates.filter((c) => c.category === filter)

  return (
    <section className="section certs">
      <div className="container">
        <div style={{ marginBottom: 28 }}>
          <Link
            to="/"
            className="certs__back"
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}
          >
            <ArrowLeft size={18} /> Back to Portfolio
          </Link>
        </div>

        <div style={{ marginBottom: 8 }}>
          <span className="eyebrow">Achievements</span>
        </div>
        <h1 className="title">Certificates</h1>

        <ul className="chips certs__filters">
          {categories.map((c) => (
            <li key={c}>
              <button
                className={`certs__filter ${filter === c ? 'is-active' : ''}`}
                onClick={() => setFilter(c)}
              >
                {c}
              </button>
            </li>
          ))}
        </ul>

        <div className="certs__grid">
          {list.map((c) => (
            <button
              key={c.title + c.issuer}
              className="card glass certs__card"
              onClick={() => c.image && setPreview(c)}
              style={{ cursor: c.image ? 'pointer' : 'default' }}
            >
              {c.image ? (
                <img src={c.image} alt={c.title} loading="lazy" className="certs__img" />
              ) : (
                <div className="certs__placeholder"><Award size={36} /></div>
              )}
              <h3>{c.title}</h3>
              <p className="muted">{c.issuer}</p>
              <p className="muted small">{c.date}</p>
            </button>
          ))}
        </div>
      </div>

      {preview && (
        <div className="certs__modal" onClick={() => setPreview(null)}>
          <button className="certs__close" aria-label="Close"><X size={24} /></button>
          <img src={preview.image} alt={preview.title} onClick={(e) => e.stopPropagation()} />
        </div>
      )}
    </section>
  )
}