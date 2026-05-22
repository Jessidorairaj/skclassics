import PageTransition from '../components/ui/PageTransition';

const skills = [
  { name: 'JavaScript', learners: '45K+', gradient: 'from-amber-400 to-orange-500', icon: '</>' },
  { name: 'React', learners: '42K+', gradient: 'from-cyan-400 to-blue-500', icon: '</>' },
  { name: 'Node.js', learners: '38K+', gradient: 'from-green-400 to-emerald-600', icon: '⬡' },
  { name: 'Python', learners: '50K+', gradient: 'from-blue-500 to-violet-600', icon: '</>' },
  { name: 'Web Dev', learners: '55K+', gradient: 'from-pink-500 to-purple-600', icon: '🌐' },
  { name: 'Mobile', learners: '32K+', gradient: 'from-rose-400 to-red-500', icon: '📱' },
  { name: 'AI/ML', learners: '28K+', gradient: 'from-violet-500 to-fuchsia-600', icon: '🧠' },
  { name: 'Cloud', learners: '35K+', gradient: 'from-sky-400 to-blue-600', icon: '☁' },
  { name: 'Data Science', learners: '40K+', gradient: 'from-teal-400 to-green-600', icon: '▣' },
  { name: 'UI/UX', learners: '30K+', gradient: 'from-orange-400 to-pink-500', icon: '✦' },
  { name: 'Cybersecurity', learners: '22K+', gradient: 'from-slate-700 to-blue-900', icon: '🛡' },
  { name: 'DevOps', learners: '26K+', gradient: 'from-blue-500 to-teal-500', icon: '🚀' },
];

export default function LMS() {
  return (
    <PageTransition>
      <section className="bg-white px-6 pb-24 pt-12 md:px-10 lg:px-16">
        <div className="mx-auto max-w-[1100px] text-center">
          <h1 className="text-[2.5rem] font-bold leading-[1.15] text-black md:text-[3.25rem] lg:text-[3.75rem]">
            Master Skills That{' '}
            <span className="text-gradient-skill">Guarantee Success</span>
          </h1>
          <p className="mx-auto mt-7 max-w-[720px] text-[16px] leading-[1.7] text-gray-500">
            From coding to business strategy, Sklassics helps you master job-ready skills that today&apos;s top
            employers demand. Gain practical expertise, earn recognized certifications, and accelerate your
            career growth
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-[1200px] grid-cols-2 gap-5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="flex flex-col items-center rounded-[20px] border border-gray-100 bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.05)] transition-shadow hover:shadow-[0_8px_30px_rgba(0,0,0,0.08)]"
            >
              <div
                className={`mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-gradient-to-br ${skill.gradient} text-lg text-white`}
              >
                {skill.icon}
              </div>
              <h3 className="text-[15px] font-bold text-black">{skill.name}</h3>
              <p className="mt-1 text-[12px] text-gray-500">{skill.learners} learners</p>
              <span className="mt-4 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                High Demand
              </span>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white px-6 pb-24 md:px-10 lg:px-16">
        <div className="mx-auto max-w-[1100px] text-center">
          <h2 className="text-[2rem] font-bold text-black md:text-[2.75rem]">
            Why 50,000+ Students & Professionals Choose{' '}
            <span>
              <span className="bg-gradient-to-r from-teal-500 to-green-500 bg-clip-text text-transparent">sklass</span>
              <span className="bg-gradient-to-r from-red-500 to-pink-500 bg-clip-text text-transparent">ics?</span>
            </span>
          </h2>
          <p className="mx-auto mt-6 max-w-[680px] text-[16px] text-gray-500">
            We don&apos;t just teach — we <strong className="font-semibold text-gray-700">transform careers</strong>.
            Whether you&apos;re 18 or 48, student or CEO, we have the system to get you hired and promoted.
          </p>
        </div>

        <div className="mx-auto mt-12 grid max-w-[1100px] grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { title: '90-Day Career Transformation', desc: 'Our proven system gets you job-ready in just 3 months, guaranteed', grad: 'from-amber-400 to-yellow-500' },
            { title: 'Personalized Success Path', desc: 'AI-powered learning that adapts to your goals and schedule', grad: 'from-cyan-400 to-blue-500' },
            { title: 'Industry-Recognized Certificates', desc: 'Credentials that open doors at Google, Microsoft, Amazon & more', grad: 'from-pink-500 to-purple-500' },
            { title: 'Guaranteed Salary Increase', desc: 'Average 85% salary boost or your money back - that\'s our promise', grad: 'from-green-400 to-emerald-500' },
          ].map((card) => (
            <div
              key={card.title}
              className="rounded-2xl border border-gray-100 bg-white p-7 text-center shadow-[0_10px_25px_-5px_rgba(0,0,0,0.08)]"
            >
              <div className={`mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${card.grad} text-white`}>
                ★
              </div>
              <h3 className="text-[15px] font-bold text-black">{card.title}</h3>
              <p className="mt-3 text-[13px] leading-relaxed text-gray-500">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </PageTransition>
  );
}
