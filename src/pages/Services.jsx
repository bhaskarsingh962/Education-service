import { motion } from 'framer-motion'
import ServiceCard from '../components/ServiceCard'
import { Link } from 'react-router-dom'

const Services = () => {
  const services = [
    {
      id: 'cat',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
        </svg>
      ),
      title: 'CAT Preparation',
      description: 'Comprehensive coaching for Common Admission Test (CAT) - the gateway to top IIMs and B-schools.',
      features: [
        'Expert faculty with 10+ years of CAT experience',
        'Comprehensive study material covering all sections',
        'Regular mock tests with detailed analysis',
        'Personalized mentorship and doubt clearing',
        'Quantitative Aptitude, Verbal Ability, and DILR mastery',
        'Current affairs and general knowledge updates'
      ],
      link: '/contact'
    },
    {
      id: 'ipmat',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      ),
      title: 'IPMAT Coaching',
      description: 'Specialized training for Integrated Program in Management Aptitude Test (IPMAT) for IIM Indore, IIM Rohtak, and other institutes.',
      features: [
        'Focused curriculum designed for IPMAT pattern',
        'Quantitative aptitude mastery',
        'Verbal ability and reading comprehension',
        'Regular doubt clearing sessions',
        'Mock tests simulating actual exam environment',
        'Interview preparation and GD/PI training'
      ],
      link: '/contact'
    },
    {
      id: 'clat',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      title: 'CLAT Training',
      description: 'Expert guidance for Common Law Admission Test (CLAT) - your path to prestigious National Law Universities.',
      features: [
        'Legal reasoning and aptitude expertise',
        'Comprehensive current affairs coverage',
        'English language and comprehension mastery',
        'Logical reasoning and analytical skills',
        'Mathematics and legal GK preparation',
        'Previous year papers and mock tests'
      ],
      link: '/contact'
    },
    {
      id: 'iq',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      title: 'IQ+ Program',
      description: 'Enhance your intellectual quotient with our specialized IQ development and cognitive enhancement program.',
      features: [
        'Cognitive skill development exercises',
        'Advanced problem-solving techniques',
        'Critical thinking enhancement',
        'Brain training and mental agility',
        'Pattern recognition and logical puzzles',
        'Memory improvement strategies'
      ],
      link: '/contact'
    },
    {
      id: 'career',
      icon: (
        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      title: 'Career Counselling',
      description: 'Personalized career guidance to help you make informed decisions about your future and choose the right path.',
      features: [
        'One-on-one counseling sessions',
        'Comprehensive career assessment tests',
        'Industry insights and trends',
        'Personalized pathway planning',
        'Resume building and interview prep',
        'Skill gap analysis and development plans'
      ],
      link: '/contact'
    }
  ]

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="section-padding bg-gradient-to-br from-primary-50 via-white to-secondary-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-3xl mx-auto"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
              Our Services
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed">
              Comprehensive coaching programs designed to help you excel in competitive exams and achieve your career goals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={service.id} id={service.id} className="scroll-mt-24">
                <ServiceCard {...service} delay={0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
              How It <span className="bg-gradient-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">Works</span>
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Enroll', description: 'Choose your program and enroll with us' },
              { step: '02', title: 'Assess', description: 'Take our assessment test to understand your level' },
              { step: '03', title: 'Learn', description: 'Attend classes and access study materials' },
              { step: '04', title: 'Excel', description: 'Practice with mock tests and achieve success' }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-primary-600 to-secondary-600 rounded-full flex items-center justify-center text-white text-2xl font-bold mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-r from-primary-600 to-secondary-600">
        <div className="container-custom text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Ready to Get Started?
            </h2>
            <p className="text-xl text-primary-100 mb-8">
              Contact us today to learn more about our programs and take the first step towards your success.
            </p>
            <Link
              to="/contact"
              className="inline-block bg-white text-primary-600 font-semibold py-4 px-8 rounded-lg hover:bg-gray-100 transition-colors shadow-lg"
            >
              Contact Us Now
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  )
}

export default Services

