import { MailIcon, MapPinIcon, PhoneIcon, ArrowUpRightIcon, AwardIcon, GraduationCapIcon } from 'lucide-react'
import Elias, { type EliasBook, type EliasLetter } from '@/components/ui/elias-author-hero'

const PROJECTS_AS_BOOKS: EliasBook[] = [
  {
    label: 'Featured Project',
    title: 'Digital Fashion Twin',
    coverLines: ['Digital', 'Fashion', 'Twin'],
    topics: ['React', 'Node.js', 'MongoDB', 'AI / CV'],
    art: 'sunrise',
    colors: { cover: '#f8dccb', type: '#171412', spine: '#ff4829' },
    chapter: 'Full-Stack · AI & CV',
    chapterTitle: 'Virtual Try-On',
    text: 'Full-stack web app for virtual clothing try-on with React UI, Node.js/Express APIs, AI recommendations, and MongoDB.'
  },
  {
    label: 'Java Application',
    title: 'Library Management System',
    coverLines: ['Library', 'Mgmt', 'System'],
    topics: ['Java', 'SQL', 'Debugging'],
    art: 'lamp',
    colors: { cover: '#d3e3d2', type: '#171412', spine: '#ff4829' },
    chapter: 'Core Java',
    chapterTitle: 'Catalog & Loans',
    text: 'Structured Java application built to streamline book inventory, member records, issue tracking, and returns.'
  },
  {
    label: 'Analytics Project',
    title: 'Data Visualization Dashboard',
    coverLines: ['Power BI', 'Analytics', 'Dashboard'],
    topics: ['Power BI', 'Excel', 'Data Analysis'],
    art: 'days',
    colors: { cover: '#d3e6f1', type: '#171412', spine: '#ff4829' },
    chapter: 'Business Intelligence',
    chapterTitle: 'Visual Insights',
    text: 'Interactive Power BI reporting dashboard transforming raw tables into clear KPIs, trends, and operational decisions.'
  },
  {
    label: 'Academic Path',
    title: 'B.Tech Computer Science',
    coverLines: ['B.Tech', 'Computer', 'Science'],
    topics: ['HPTU Hamirpur', '2023–2027'],
    art: 'path',
    colors: { cover: '#e2daf0', type: '#171412', spine: '#ff4829' },
    chapter: 'Education',
    chapterTitle: 'HPTU Hamirpur',
    text: 'Building a strong foundation across Java, Python, C++, SQL, full-stack web engineering, and data analysis.'
  }
]

const PORTFOLIO_LETTER: EliasLetter = {
  eyebrow: 'Note to tomorrow',
  greeting: 'Dear future team,',
  stamp: 'Open to\nWork',
  postmark: 'Palampur',
  seal: 'SD',
  sealing: 'Dispatched for',
  counter: 'Note',
  messages: [
    'Motivated Computer Science student ready to apply full-stack and analytical skills in a real engineering environment.',
    'From React interfaces and Express APIs to MongoDB schemas and AI try-on pipelines, I love shipping complete products.',
    'Equally comfortable debugging Java systems or turning messy spreadsheets into crisp Power BI dashboards.',
    'Always learning, always building — looking forward to growing and contributing with your team.'
  ]
}

const FEATURED_PROJECTS = [
  {
    number: '01',
    title: 'Digital Fashion Twin (Virtual Try-On System)',
    subtitle: 'Full-Stack Web Application · AI & Computer Vision',
    summary:
      'Worked on a full-stack web-based application that enables users to virtually try on clothing using AI and computer vision techniques. The system provides personalized outfit recommendations and size suggestions to enhance the online shopping experience.',
    highlights: [
      'Developed frontend interfaces using React for an interactive user experience',
      'Built backend services using Node.js and Express for handling APIs',
      'Integrated AI models for virtual try-on simulation and recommendation system',
      'Managed database using MongoDB for user data and product catalog'
    ],
    stack: ['React', 'Node.js', 'Express', 'MongoDB', 'AI / Computer Vision']
  },
  {
    number: '02',
    title: 'Library Management System',
    subtitle: 'Desktop / Core Software · Java',
    summary:
      'Designed and developed a Java-based Library Management System focused on reliable record keeping, clean workflows, and structured debugging.',
    highlights: [
      'Structured object-oriented modules in Java for book and member management',
      'Applied systematic debugging and validation for reliable operations'
    ],
    stack: ['Java', 'OOP', 'Debugging']
  },
  {
    number: '03',
    title: 'Data Visualization Dashboard',
    subtitle: 'Analytics & Reporting · Power BI',
    summary:
      'Created an interactive Power BI dashboard to explore datasets, surface key metrics, and communicate findings clearly through visual storytelling.',
    highlights: [
      'Prepared and cleaned tabular datasets using MS Excel and SQL principles',
      'Designed clear visual views for rapid pattern and metric inspection'
    ],
    stack: ['Power BI', 'MS Excel', 'Data Analysis']
  }
]

const SKILL_GROUPS = [
  {
    heading: 'Programming & Web',
    items: ['Java', 'Python', 'C++', 'SQL', 'HTML5', 'React', 'Node.js', 'Express', 'MongoDB']
  },
  {
    heading: 'Analytics & Productivity',
    items: ['Power BI', 'Data Analysis', 'MS Excel', 'Microsoft Office', 'Debugging']
  },
  {
    heading: 'Languages Spoken',
    items: ['English', 'Hindi']
  }
]

const CERTIFICATIONS = [
  {
    title: 'Full Stack Development Certification',
    focus: 'End-to-end web interfaces, REST APIs, and database integration'
  },
  {
    title: 'Data Analysis Certification',
    focus: 'Structured data exploration, spreadsheet modeling, and visual reporting'
  }
]

export default function Home() {
  return (
    <div className='min-h-screen bg-[#0e0d0c] text-[#f4f1ec] selection:bg-[#ff4829] selection:text-[#f4f1ec]'>
      <Elias
        brand={{ name: 'Sumeer', href: '#top' }}
        navLinks={{
          left: [
            { label: 'Home', href: '#top', active: true },
            { label: 'Projects', href: '#projects' }
          ],
          right: [
            { label: 'Skills', href: '#skills' },
            { label: 'Education', href: '#education' }
          ]
        }}
        navCta={{ label: 'Contact', href: '#contact' }}
        navStatus={{ label: 'Palampur, HP', detail: "B.Tech CS '27" }}
        name={{ first: 'Sumeer', last: 'Dhiman' }}
        intro={{
          roles: ['B.Tech CS', 'Full-Stack', 'Data Analyst'],
          headline: ['Building clean', 'software &', 'data stories.'],
          description:
            'Motivated Computer Science student seeking an opportunity to apply technical skills and grow in a professional environment.'
        }}
        portrait={{
          src: '/images/sumee-profile-bw.png',
          alt: 'Black and white portrait cutout of Sumeer Dhiman in a dark jacket',
          width: 680,
          height: 1040
        }}
        books={PROJECTS_AS_BOOKS}
        bookCard={{
          href: '#projects',
          open: 'Inspect project',
          close: 'Close and show next project',
          folio: '01'
        }}
        letter={PORTFOLIO_LETTER}
        socialLinks={[
          { label: 'GitHub', href: 'https://github.com/sumeerdhiman6-spec' },
          { label: 'Email', href: 'mailto:sumeerdhiman101@gmail.com' },
          { label: 'Call', href: 'tel:+918278729542' }
        ]}
      />

      {/* Projects Section */}
      <section id='projects' className='border-t border-[#f4f1ec]/10 bg-[#0e0d0c] py-20 lg:py-28'>
        <div className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
          <div className='mb-12 flex flex-col justify-between gap-6 border-b border-[#f4f1ec]/10 pb-8 md:flex-row md:items-end'>
            <div>
              <p className='font-mono text-[11px] font-medium tracking-[0.22em] text-[#ff4829] uppercase'>
                Selected Work & Projects
              </p>
              <h2 className='mt-3 text-3xl font-black tracking-[-0.03em] text-[#f4f1ec] uppercase sm:text-5xl'>
                Projects Built
              </h2>
            </div>
            <p className='max-w-md text-sm leading-relaxed text-[#a8a099]'>
              Hands-on academic and full-stack projects spanning React, Node.js, MongoDB, Java, and Power BI analytics.
            </p>
          </div>

          <div className='grid gap-6 lg:grid-cols-3'>
            {FEATURED_PROJECTS.map(project => (
              <article
                key={project.number}
                className='group flex flex-col justify-between rounded-xl border border-[#f4f1ec]/12 bg-[#161412] p-7 transition-colors hover:border-[#ff4829]/70'
              >
                <div>
                  <div className='flex items-center justify-between gap-3'>
                    <span className='font-mono text-xs font-medium tracking-[0.18em] text-[#ff4829]'>
                      {project.number}
                    </span>
                    <span className='font-mono text-[11px] tracking-[0.12em] text-[#a8a099] uppercase'>
                      {project.subtitle}
                    </span>
                  </div>

                  <h3 className='mt-5 text-2xl font-bold leading-tight tracking-[-0.02em] text-[#f4f1ec]'>
                    {project.title}
                  </h3>

                  <p className='mt-3 text-sm leading-relaxed text-[#a8a099]'>{project.summary}</p>

                  <ul className='mt-5 space-y-2 border-t border-[#f4f1ec]/10 pt-4 text-sm text-[#e5e0d8]'>
                    {project.highlights.map(item => (
                      <li key={item} className='flex gap-2.5 leading-snug'>
                        <span aria-hidden className='mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ff4829]' />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className='mt-6 flex flex-wrap gap-2 pt-4'>
                  {project.stack.map(tech => (
                    <span
                      key={tech}
                      className='rounded-full border border-[#f4f1ec]/14 bg-[#211e1b] px-3 py-1 font-mono text-[11px] font-medium text-[#f4f1ec]'
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Skills & Certifications Section */}
      <section id='skills' className='border-t border-[#f4f1ec]/10 bg-[#141210] py-20 lg:py-24'>
        <div className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
          <div className='grid gap-12 lg:grid-cols-12'>
            <div className='lg:col-span-7'>
              <p className='font-mono text-[11px] font-medium tracking-[0.22em] text-[#ff4829] uppercase'>
                Capabilities
              </p>
              <h2 className='mt-3 text-3xl font-black tracking-[-0.03em] text-[#f4f1ec] uppercase sm:text-4xl'>
                Technical Skills
              </h2>

              <div className='mt-8 grid gap-6 sm:grid-cols-2'>
                {SKILL_GROUPS.map(group => (
                  <div
                    key={group.heading}
                    className='rounded-xl border border-[#f4f1ec]/12 bg-[#1b1916] p-6 last:sm:col-span-2'
                  >
                    <h3 className='font-mono text-xs font-semibold tracking-[0.16em] text-[#a8a099] uppercase'>
                      {group.heading}
                    </h3>
                    <div className='mt-4 flex flex-wrap gap-2'>
                      {group.items.map(skill => (
                        <span
                          key={skill}
                          className='rounded-full border border-[#f4f1ec]/16 bg-[#0e0d0c] px-3.5 py-1.5 text-sm font-medium text-[#f4f1ec]'
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className='lg:col-span-5'>
              <p className='font-mono text-[11px] font-medium tracking-[0.22em] text-[#ff4829] uppercase'>
                Credentials
              </p>
              <h2 className='mt-3 text-3xl font-black tracking-[-0.03em] text-[#f4f1ec] uppercase sm:text-4xl'>
                Certifications
              </h2>

              <div className='mt-8 space-y-4'>
                {CERTIFICATIONS.map(cert => (
                  <div
                    key={cert.title}
                    className='flex gap-4 rounded-xl border border-[#f4f1ec]/12 bg-[#1b1916] p-6'
                  >
                    <span className='grid h-10 w-10 shrink-0 place-items-center rounded-full bg-[#ff4829]/15 text-[#ff4829]'>
                      <AwardIcon className='h-5 w-5' />
                    </span>
                    <div>
                      <h3 className='text-lg font-bold tracking-[-0.01em] text-[#f4f1ec]'>{cert.title}</h3>
                      <p className='mt-1 text-sm leading-relaxed text-[#a8a099]'>{cert.focus}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id='education' className='border-t border-[#f4f1ec]/10 bg-[#0e0d0c] py-20 lg:py-24'>
        <div className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
          <div className='grid items-start gap-8 rounded-2xl border border-[#f4f1ec]/12 bg-[#161412] p-8 sm:p-10 lg:grid-cols-12'>
            <div className='lg:col-span-5'>
              <p className='font-mono text-[11px] font-medium tracking-[0.22em] text-[#ff4829] uppercase'>
                Academic Background
              </p>
              <h2 className='mt-3 text-3xl font-black tracking-[-0.03em] text-[#f4f1ec] uppercase sm:text-4xl'>
                Education
              </h2>
            </div>

            <div className='flex flex-col gap-4 lg:col-span-7'>
              <div className='flex flex-wrap items-center justify-between gap-2'>
                <span className='inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.14em] text-[#ff4829] uppercase'>
                  <GraduationCapIcon className='h-4 w-4' />
                  2023 – 2027
                </span>
                <span className='rounded-full border border-[#f4f1ec]/15 bg-[#211e1b] px-3.5 py-1 font-mono text-xs font-semibold text-[#f4f1ec]'>
                  CGPA: 6.5 / 10
                </span>
              </div>

              <h3 className='text-2xl font-bold tracking-[-0.02em] text-[#f4f1ec]'>
                Bachelor of Technology (B.Tech) in Computer Science
              </h3>
              <p className='text-base text-[#d2ccc4]'>Himachal Pradesh Technical University (Hamirpur)</p>
              <p className='text-sm leading-relaxed text-[#a8a099]'>
                Focusing on software engineering, data structures, databases, full-stack web development, and applied data
                analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Footer */}
      <footer id='contact' className='border-t border-[#f4f1ec]/10 bg-[#090807] py-16 text-[#f4f1ec] lg:py-20'>
        <div className='mx-auto w-[min(100%-32px,1440px)] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]'>
          <div className='grid gap-10 lg:grid-cols-12 lg:items-end'>
            <div className='lg:col-span-7'>
              <p className='font-mono text-[11px] font-medium tracking-[0.22em] text-[#ff4829] uppercase'>
                Get in Touch
              </p>
              <h2 className='mt-3 text-4xl font-black tracking-[-0.03em] text-[#f4f1ec] uppercase sm:text-6xl'>
                Let&apos;s Work Together
              </h2>
              <p className='mt-4 max-w-lg text-sm leading-relaxed text-[#a8a099]'>
                Open to internships, fresher software engineering roles, full-stack projects, and data analytics
                opportunities.
              </p>
            </div>

            <div className='grid gap-3 text-sm lg:col-span-5'>
              <a
                href='mailto:sumeerdhiman101@gmail.com'
                className='flex items-center justify-between rounded-xl border border-[#f4f1ec]/15 bg-[#13110f] px-5 py-3.5 text-[#f4f1ec] transition-colors hover:border-[#ff4829] hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
              >
                <span className='inline-flex items-center gap-3'>
                  <MailIcon className='h-4 w-4 text-[#ff4829]' />
                  sumeerdhiman101@gmail.com
                </span>
                <ArrowUpRightIcon className='h-4 w-4' />
              </a>

              <a
                href='tel:+918278729542'
                className='flex items-center justify-between rounded-xl border border-[#f4f1ec]/15 bg-[#13110f] px-5 py-3.5 text-[#f4f1ec] transition-colors hover:border-[#ff4829] hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
              >
                <span className='inline-flex items-center gap-3'>
                  <PhoneIcon className='h-4 w-4 text-[#ff4829]' />
                  +91 82787 29542
                </span>
                <ArrowUpRightIcon className='h-4 w-4' />
              </a>

              <div className='flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#f4f1ec]/15 bg-[#13110f] px-5 py-3.5 text-[#d2ccc4]'>
                <span className='inline-flex items-center gap-3'>
                  <MapPinIcon className='h-4 w-4 text-[#ff4829]' />
                  Palampur, Himachal Pradesh
                </span>
                <a
                  href='https://github.com/sumeerdhiman6-spec'
                  target='_blank'
                  rel='noreferrer'
                  className='inline-flex items-center gap-1 rounded font-mono text-xs uppercase tracking-[0.12em] text-[#ff4829] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
                >
                  GitHub
                  <ArrowUpRightIcon className='h-3.5 w-3.5' />
                </a>
              </div>
            </div>
          </div>

          <div className='mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-[#f4f1ec]/10 pt-6 font-mono text-[11px] tracking-[0.16em] text-[#a8a099] uppercase'>
            <span>Sumeer Dhiman · Portfolio</span>
            <a
              href='#top'
              className='rounded text-[#ff4829] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]'
            >
              Back to top
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
