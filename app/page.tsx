export default function PortfolioWebsite() {
  const profile = {
    name: "Preetham M",
    headline:
      "Business Analyst | QA Engineer | Tech Enthusiast | Travel Creator",
    intro:
      "Passionate about Business Analysis, QA Engineering, Automation, Data Analytics, and creating meaningful travel & lifestyle content.",
    location: "Dublin, Ireland",
    email: "yourmail@example.com",
    linkedin: "https://linkedin.com/in/yourprofile",
    github: "https://github.com/yourprofile",
    instagram: "https://instagram.com/yourprofile",
  };

  const education = [
    {
      degree: "Master’s Degree",
      institution: "Your University",
      year: "202X",
      details:
        "Focused on technology, analytics, and business systems.",
    },
    {
      degree: "Bachelor’s Degree",
      institution: "Your College",
      year: "202X",
      details: "Specialized in Computer Science / IT.",
    },
  ];

  const experience = [
    {
      company: "Harvey Norman",
      role: "Floor Manager",
      duration: "Mar 2023 – Present",
      points: [
        "Managing operations and customer experience.",
        "Leading team coordination and sales execution.",
        "Handling inventory and operational workflows.",
      ],
    },
    {
      company: "Fidelity Integrity Services (FIS)",
      role: "Quality Analyst",
      duration: "Mar 2021 – Jan 2023",
      points: [
        "Worked on SAFAL automation testing framework.",
        "Performed API testing, regression testing, and defect tracking.",
        "Collaborated in Agile Scrum teams for feature testing.",
        "Worked with Postman, SOAP UI, Batch Processing, and Web Applications.",
      ],
    },
  ];

  const certifications = [
    "ISTQB Foundation Level",
    "Microsoft Power BI Data Analyst Associate",
  ];

  const skills = [
    "Business Analysis",
    "QA Automation",
    "Selenium",
    "Playwright",
    "SQL",
    "Postman",
    "Power BI",
    "Agile",
    "JIRA",
    "Python",
    "API Testing",
    "CI/CD",
  ];

  const achievements = [
    "Identified critical defects before production release at FIS.",
    "Led operational improvements and customer engagement at Harvey Norman.",
    "Built expertise across QA, Business Analysis, and Data Analytics.",
  ];

  const gallery = [
    {
      title: "Professional Journey",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
      caption: "Building expertise in QA, Business Analysis, and leadership.",
    },
    {
      title: "Travel & Lifestyle",
      image:
        "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee",
      caption: "Exploring new places, cultures, cafés, and experiences.",
    },
    {
      title: "Content Creation",
      image:
        "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4",
      caption: "Creating engaging travel and lifestyle content.",
    },
  ];

  const travel = [
    {
      country: "Ireland",
      description:
        "Exploring hidden gems, scenic routes, cafés, and lifestyle content.",
    },
    {
      country: "Georgia",
      description:
        "Travel plans and international content creation experiences.",
    },
  ];

  const projects = [
    {
      title: "QA Automation Framework",
      description:
        "Developed automated testing scenarios using Selenium and SAFAL tools.",
    },
    {
      title: "Portfolio & Travel Brand",
      description:
        "Building a digital identity combining tech career, achievements, and travel storytelling.",
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HERO SECTION */}
      <section className="px-8 md:px-20 py-20 border-b border-gray-800">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-center">
          <div>
            <p className="uppercase tracking-[4px] text-gray-400 text-sm mb-4">
              Personal Portfolio
            </p>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight">
              {profile.name}
            </h1>
            <p className="text-xl text-gray-300 mt-6">
              {profile.headline}
            </p>
            <p className="mt-6 text-gray-400 leading-7 max-w-xl">
              {profile.intro}
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href={profile.linkedin}
                target="_blank"
                className="px-6 py-3 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition"
              >
                LinkedIn
              </a>

              <a
                href={profile.github}
                target="_blank"
                className="px-6 py-3 rounded-2xl border border-gray-700 hover:bg-gray-900 transition"
              >
                GitHub
              </a>

              <a
                href={profile.instagram}
                target="_blank"
                className="px-6 py-3 rounded-2xl border border-gray-700 hover:bg-gray-900 transition"
              >
                Instagram
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-80 h-80 rounded-full bg-gradient-to-br from-gray-700 to-gray-900 flex items-center justify-center text-6xl font-bold shadow-2xl">
              PM
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section className="px-8 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-10">About Me</h2>
          <div className="bg-gray-900 rounded-3xl p-8 border border-gray-800 leading-8 text-gray-300">
            I am a technology-driven professional with experience in Quality
            Assurance, Business Analysis, Data Analytics, and customer-focused
            operations. My journey combines technical expertise, leadership,
            problem-solving, and creativity through travel content creation.
          </div>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="px-8 md:px-20 py-20 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Experience</h2>

          <div className="space-y-8">
            {experience.map((job, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-3xl p-8"
              >
                <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-5">
                  <div>
                    <h3 className="text-2xl font-semibold">{job.role}</h3>
                    <p className="text-gray-400 mt-1">{job.company}</p>
                  </div>

                  <span className="text-gray-500 mt-3 md:mt-0">
                    {job.duration}
                  </span>
                </div>

                <ul className="space-y-3 text-gray-300 list-disc pl-5">
                  {job.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* IMAGE GALLERY */}
      <section className="px-8 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-12 flex-wrap gap-4">
            <div>
              <h2 className="text-4xl font-bold">Visual Journey</h2>
              <p className="text-gray-400 mt-3">
                A mix of career moments, travel experiences, and personal branding.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {gallery.map((item, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-3xl overflow-hidden hover:scale-[1.02] transition duration-300"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-72 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-semibold">{item.title}</h3>
                  <p className="text-gray-400 mt-4 leading-7">
                    {item.caption}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="px-8 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Skills</h2>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="px-5 py-3 rounded-2xl bg-gray-900 border border-gray-800 hover:scale-105 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="px-8 md:px-20 py-20 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Education</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {education.map((item, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-semibold">{item.degree}</h3>
                <p className="text-gray-400 mt-2">{item.institution}</p>
                <p className="text-gray-500 mt-1">{item.year}</p>
                <p className="text-gray-300 mt-5 leading-7">
                  {item.details}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-8 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-semibold">
                  {project.title}
                </h3>
                <p className="text-gray-300 mt-5 leading-7">
                  {project.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ACHIEVEMENTS */}
      <section className="px-8 md:px-20 py-20 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Achievements</h2>

          <div className="space-y-5">
            {achievements.map((achievement, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-2xl p-6 text-gray-300"
              >
                {achievement}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TRAVEL */}
      <section className="px-8 md:px-20 py-20">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Travel & Lifestyle</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {travel.map((item, index) => (
              <div
                key={index}
                className="bg-gray-900 border border-gray-800 rounded-3xl p-8"
              >
                <h3 className="text-2xl font-semibold">{item.country}</h3>
                <p className="text-gray-300 mt-5 leading-7">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CERTIFICATIONS */}
      <section className="px-8 md:px-20 py-20 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-12">Certifications</h2>

          <div className="grid md:grid-cols-2 gap-6">
            {certifications.map((cert, index) => (
              <div
                key={index}
                className="bg-black border border-gray-800 rounded-2xl p-6"
              >
                {cert}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section className="px-8 md:px-20 py-20 border-t border-gray-800">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-4xl font-bold">Let’s Connect</h2>
          <p className="text-gray-400 mt-6 max-w-2xl mx-auto leading-7">
            Open to opportunities in Business Analysis, QA Engineering,
            Automation, Data Analytics, and collaborative tech projects.
          </p>

          <div className="flex justify-center gap-5 mt-10 flex-wrap">
            <a
              href={`mailto:${profile.email}`}
              className="px-6 py-3 rounded-2xl bg-white text-black font-semibold"
            >
              Email Me
            </a>

            <a
              href={profile.linkedin}
              target="_blank"
              className="px-6 py-3 rounded-2xl border border-gray-700"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
