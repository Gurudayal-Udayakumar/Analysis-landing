import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './ExpertPanel.css'

gsap.registerPlugin(ScrollTrigger)

const experts = [
  {
    name: 'Subramani',
    role: 'Chief Data Scientist',
    bio: 'Worked with 15+ international brands, honored as a Top AI Speaker, empowered 1,000+ data aspirants.',
    skills: ['B2B Consultations', 'Data Engineering', 'Data Science', 'GenAI'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Subramani',
  },
  {
    name: 'Aswath',
    role: 'Talent Acquisition Head',
    bio: 'Bridges the gap between industry needs and individual preparation, creating career opportunities.',
    skills: ['Portfolio Building', 'Statistics', 'Leadership', 'Profile Optimization'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Aswath',
  },
  {
    name: 'Nishanth',
    role: 'Senior Data Engineer',
    bio: '8+ years designing scalable data pipelines and architectures across multiple cloud platforms.',
    skills: ['Data Pipelines', 'Data Engineering', 'DBT', 'Snowflake', 'Cloud'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Nishanth',
  },
  {
    name: 'Prasanna',
    role: 'Senior BI Developer',
    bio: 'Builds predictive dashboards and data models for global brands with 5+ years of experience.',
    skills: ['AWS', 'GCP', 'SQL', 'Power BI', 'Databricks'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Prasanna',
  },
  {
    name: 'Bala',
    role: 'Senior Data Scientist',
    bio: 'Builds predictive ML models for healthcare and BFSI sectors with 8+ years of experience.',
    skills: ['AWS', 'Machine Learning', 'SQL', 'GenAI'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Bala',
  },
  {
    name: 'Kishore',
    role: 'Senior AI Engineer',
    bio: 'Builds Agentic AI solutions for supply chain and automobile industry with 8+ years experience.',
    skills: ['Azure', 'Machine Learning', 'SQL', 'GenAI'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Kishore',
  },
  {
    name: 'Mahesh',
    role: 'Senior AI Engineer',
    bio: 'Builds scalable AI solutions for supply chain and automobile industries with 3+ years experience.',
    skills: ['Machine Learning', 'SQL', 'GenAI', 'Agentic AI'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Mahesh',
  },
  {
    name: 'Deepak Raj',
    role: 'Agentic AI Engineer',
    bio: 'Builds Agentic AI automations for supply chain to reduce manual efforts and improve efficiency.',
    skills: ['Machine Learning', 'SQL', 'GenAI', 'Agentic AI'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Deepak+Raj',
  },
  {
    name: 'Rizwan Ahmed',
    role: 'Bio Research Analytics Engineer',
    bio: 'Pre-Doctoral Fellow at IIT Kharagpur. Engineers biomaterial scaffolds with AI-driven analytics.',
    skills: ['Tissue Engineering', 'AI Analytics', 'Systems Pharmacology'],
    avatar: 'https://placehold.co/200x200/1E293B/6366F1?text=Rizwan',
  },
]

export default function ExpertPanel() {
  const sectionRef = useRef(null)
  const scrollRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.expert-heading', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
      })

      gsap.from('.expert-card', {
        scrollTrigger: {
          trigger: scrollRef.current,
          start: 'top 80%',
        },
        y: 40,
        opacity: 0,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section className="expert-section" ref={sectionRef} id="experts">
      <div className="container">
        <div className="expert-heading">
          <span className="section-label">The Team</span>
          <h2 className="section-title">
            Our Data <span className="accent-rose">Experts</span> Panel
          </h2>
          <p className="section-subtitle">
            A unified team of data experts with hands-on experience across Healthcare, Automobile, Manufacturing, Semiconductors, Supply Chain, BFSI and more.
          </p>
        </div>
      </div>

      <div className="expert-scroll-wrapper" ref={scrollRef}>
        <div className="expert-scroll-track">
          {experts.map((expert) => (
            <div key={expert.name} className="expert-card" id={`expert-${expert.name.toLowerCase().replace(/\s/g, '-')}`}>
              <div className="expert-avatar-wrapper">
                <img
                  src={expert.avatar}
                  alt={expert.name}
                  className="expert-avatar"
                  loading="lazy"
                />
              </div>

              <div className="expert-info">
                <h3 className="expert-name">{expert.name}</h3>
                <span className="expert-role">{expert.role}</span>
                <p className="expert-bio">{expert.bio}</p>

                <div className="expert-skills">
                  {expert.skills.map((skill) => (
                    <span key={skill} className="expert-skill-tag">{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
