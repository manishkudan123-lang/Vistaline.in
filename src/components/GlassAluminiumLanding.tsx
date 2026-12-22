
import { motion } from 'motion/react';
import {
  ArrowRight,
  ShieldCheck,
  Building2,
  DoorOpen,
  PanelsTopLeft,
  MoveHorizontal,
  Wrench,
  CheckCircle2,
} from 'lucide-react';

const solutions = [
  {
    icon: DoorOpen,
    title: 'Automatic Sliding Glass Doors',
    description:
      'Enhance entrances with smooth-operating automatic sliding glass doors, ideal for offices, hospitals, hotels and retail spaces.',
  },
  {
    icon: ShieldCheck,
    title: 'Fire-Rated Glass Partitions',
    description:
      'Explore fire-rated glass partition solutions for safety-conscious spaces, with specifications selected according to project requirements.',
  },
  {
    icon: PanelsTopLeft,
    title: 'Toughened Glass Partitions',
    description:
      'Create bright, open interiors with toughened glass partitions for offices, meeting rooms, showrooms and contemporary spaces.',
  },
  {
    icon: MoveHorizontal,
    title: 'Profile Sliding Doors',
    description:
      'Make better use of available space with stylish profile sliding doors designed for smooth operation and modern interiors.',
  },
  {
    icon: Building2,
    title: 'Office Partitions',
    description:
      'Organise workspaces with modern office partitions that balance privacy, natural light and professional aesthetics.',
  },
  {
    icon: Wrench,
    title: 'Glass & Aluminium Works',
    description:
      'Explore glass installations and customised aluminium systems planned around your space and project requirements.',
  },
];

const benefits = [
  'Design, supply and installation under one roof',
  'Direct interaction with our core team',
  'Pan-India project support',
  'Experienced in-house installation team',
  'Quality aluminium profiles and materials',
  '18+ years of industry experience',
];

export default function GlassAluminiumLanding() {
  return (
    <main className="bg-[#FCF9F8] text-[#1C1B1B]">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#F2F4F8] pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-5">
              Vistaline Glass & Aluminium Solutions
            </p>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-7">
              Premium Glass & Aluminium Solutions for Modern Spaces
            </h1>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-2xl mb-9">
              Discover modern glass partitions, sliding doors and
              aluminium solutions for residential, commercial and
              office spaces. Designed around functionality,
              aesthetics and everyday requirements.
            </p>

            <a
              href="/contact"
              className="inline-flex items-center gap-3 bg-[#FF8800] text-white px-7 py-4 rounded-full font-bold hover:bg-[#e97900] transition-colors"
            >
              Discuss Your Project
              <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 lg:py-24">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
            About Our Solutions
          </p>

          <h2 className="font-display text-3xl md:text-5xl font-black mb-6">
            Creating Modern, Functional Interiors
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Vistaline delivers glass and aluminium solutions
            that bring together contemporary design and practical
            functionality. From elegant entrances to workspace
            divisions, we help customers explore suitable systems,
            materials and finishes for their projects.
          </p>
        </div>
      </section>

      {/* Products and Services */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
              What We Offer
            </p>

            <h2 className="font-display text-3xl md:text-5xl font-black mb-5">
              Our Glass & Aluminium Solutions
            </h2>

            <p className="text-slate-600">
              Explore our range of glass partition, sliding door
              and aluminium solutions for different spaces.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {solutions.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="bg-[#FCF9F8] border border-slate-200/70 rounded-3xl p-7 hover:border-[#FF8800]/40 hover:shadow-lg transition-all duration-300"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#FF8800]/10 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-[#FF8800]" />
                  </div>

                  <h3 className="text-xl font-black mb-4">
                    {item.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28 bg-[#F2F4F8]/70">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="text-center mb-14">
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
              The Vistaline Advantage
            </p>

            <h2 className="font-display text-3xl md:text-5xl font-black">
              Why Choose Vistaline?
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {benefits.map((benefit) => (
              <div
                key={benefit}
                className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-slate-200/60"
              >
                <CheckCircle2 className="w-6 h-6 text-[#FF8800] shrink-0" />
                <p className="font-semibold text-slate-700 text-sm leading-relaxed">
                  {benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 lg:py-28 bg-[#1C1B1B] text-white">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 text-center">

          <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-5">
            Start Your Project
          </p>

          <h2 className="font-display text-3xl md:text-5xl font-black mb-6">
            Create Better Spaces with Vistaline
          </h2>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-9">
            Planning a glass partition, sliding door or aluminium
            installation? Connect with our team to discuss your
            project requirements and explore suitable solutions.
          </p>

          <a
            href="/contact"
            className="inline-flex items-center gap-3 bg-[#FF8800] text-white px-8 py-4 rounded-full font-bold hover:bg-[#e97900] transition-colors"
          >
            Get in Touch
            <ArrowRight className="w-5 h-5" />
          </a>

        </div>
      </section>

    </main>
  );
}

