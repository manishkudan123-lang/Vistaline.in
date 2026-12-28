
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

const services = [
  {
    icon: DoorOpen,
    title: 'Automatic Sliding Glass Doors',
    description: 'Smooth-operating entrance solutions for offices, retail outlets, hospitals and hotels.',
  },
  {
    icon: ShieldCheck,
    title: 'Fire-Rated Glass Partitions',
    description: 'Fire-protection glass systems selected according to project specifications and safety requirements.',
  },
  {
    icon: PanelsTopLeft,
    title: 'Toughened Glass Partitions',
    description: 'Modern glass partitions that maintain natural light and create refined interiors.',
  },
  {
    icon: MoveHorizontal,
    title: 'Profile Sliding Doors',
    description: 'Practical framed sliding door systems for offices, cabins and interior spaces.',
  },
  {
    icon: Building2,
    title: 'Office Partitions',
    description: 'Functional workspace divisions designed around privacy, light and everyday use.',
  },
  {
    icon: Wrench,
    title: 'Glass & Aluminium Works',
    description: 'Coordinated glass installations and aluminium systems for residential and commercial projects.',
  },
];

const advantages = [
  'Understanding the purpose, layout and requirements of your space.',
  'Discussing suitable glass, aluminium profiles, finishes and hardware.',
  'Planning measurements and installation requirements.',
  'Maintaining attention to alignment, finishing and usability.',
  'Helping customers understand specifications and quotation details.',
];

const solutionLinks = [
  'Glass Office Solutions',
  'Fluted Glass Kitchen Cabinets',
  'Bathroom Glass Partitions',
  'Aluminium Office Partitions',
  'Glass Partition Walls',
  'Aluminium Glass Partitions',
];

export default function GlassAluminiumLanding() {
  return (
    <main className="bg-[#FCF9F8] text-[#1C1B1B]">

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#F2F4F8] pt-32 pb-20 lg:pt-40 lg:pb-28">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="max-w-4xl"
          >
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-5">
              Vistaline – Premium Glass Solutions, Sliding Doors & Office Partitions
            </p>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-black leading-tight tracking-tight mb-7">
              Premium Glass & Aluminium Solutions for Modern Spaces
            </h1>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-6">
              Vistaline delivers thoughtfully designed glass and aluminium
              solutions that bring style, functionality and lasting value to
              residential, commercial and office spaces. From elegant entrances
              to practical workspace layouts, our solutions are planned around
              your space, design preferences and day-to-day requirements. We
              focus on quality materials, precise installation and clean
              finishing to help create interiors that feel open, bright and
              professional.
            </p>

            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-9">
              Whether you are renovating an existing property or planning a new
              project, the right glass system can make a noticeable difference.
              Vistaline helps you explore suitable designs, understand material
              options and choose solutions that balance appearance, safety
              and performance.
            </p>

            <a href="/contact"
              className="inline-flex items-center gap-3 bg-[#FF8800] text-white px-7 py-4 rounded-full font-bold hover:bg-[#e97900] transition-colors">
              Discuss Your Project <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-14">
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
              What We Offer
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-black mb-5">
              Our Glass & Aluminium Solutions
            </h2>
            <p className="text-slate-600 leading-relaxed">
              Explore Vistaline's comprehensive range of glass and aluminium
              solutions, designed to enhance modern residential, commercial
              and office spaces.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.08 }}
                  className="bg-[#FCF9F8] border border-slate-200 rounded-3xl p-7 hover:shadow-lg transition-all"
                >
                  <div className="w-14 h-14 rounded-2xl bg-[#FF8800]/10 flex items-center justify-center mb-6">
                    <Icon className="w-7 h-7 text-[#FF8800]" />
                  </div>
                  <h3 className="text-xl font-black mb-4">{item.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Automatic Sliding Glass Doors */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Automatic Sliding Glass Door Solutions
          </h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            An Automatic sliding glass door is a practical choice for offices,
            retail outlets, hospitals, hotels and other spaces where convenient
            access matters. Its smooth opening mechanism supports easy movement
            while the transparent glass helps maintain an open, welcoming
            appearance. It can also make entrances more accessible for visitors
            and staff.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Vistaline provides entrance solutions selected to suit the layout,
            traffic flow and design of each project. Factors such as door width,
            glass specification, frame finish and sensor requirements should be
            considered before installation. A well-planned Automatic sliding
            glass door can improve the user experience while complementing the
            building’s overall design.
          </p>
        </div>
      </section>

      {/* Fire Rated Glass */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Fire-Rated Glass Partition Price and Planning
          </h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            When safety is a priority, choosing the right fire-protection
            system is essential. The Fire rated glass partition price depends
            on several factors, including the required fire-resistance rating,
            glass type, panel dimensions, framing system, hardware and
            installation conditions. Project size and site requirements can
            also influence the final quotation.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Rather than comparing prices on glass thickness or appearance
            alone, confirm that the proposed system is tested and certified
            for the intended application. Ask for details about the complete
            assembly, including compatible frames, seals and fittings.
            Vistaline can help assess project requirements and explain the
            specifications that should be considered when evaluating the Fire
            rated glass partition price. A clear scope of work makes it easier
            to compare quotations and plan your budget and compare the Fire
            rated glass partition price on a like-for-like basis.
          </p>
        </div>
      </section>

      {/* Toughened Glass */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Toughened Glass Partition for Contemporary Interiors
          </h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            A Toughened glass partition is widely used to divide spaces without
            making them feel closed or dark. It allows natural light to travel
            through an interior and creates a neat, modern finish. These
            partitions are suitable for offices, meeting rooms, showrooms and
            selected residential applications.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Toughened safety glass is processed to improve its strength
            compared with ordinary annealed glass. The correct thickness,
            panel size, edge treatment, hardware and fixing method must be
            selected for the specific application. Vistaline considers the
            layout and intended use before recommending a Toughened glass
            partition, helping create a solution that looks refined and works
            reliably.
          </p>
        </div>
      </section>

      {/* Profile Sliding Door */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Profile Sliding Door Systems
          </h2>
          <p className="text-slate-600 leading-relaxed">
            A Profile sliding door combines a structured frame with sliding
            functionality, making it useful where a hinged door would take up
            valuable floor space. Depending on the design, it can be considered
            for office cabins, interior divisions and other areas that need
            practical movement between spaces.
          </p>
          <p className="text-slate-600 leading-relaxed mt-5">
            The choice of profile, finish, glass, track and handle affects both
            appearance and performance. Accurate measurements and suitable
            hardware are important for smooth operation. Vistaline helps
            customers select a Profile sliding door that complements the
            surrounding interiors and meets the functional needs of the project.
          </p>
        </div>
      </section>

      {/* Glass and Aluminium Works */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Find Glass and Aluminium Works Near Me
          </h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            If you are searching for Glass and aluminium works near me, look
            for a provider that can understand your site conditions, recommend
            suitable materials and explain the installation process clearly.
            A reliable project partner should discuss measurements, design
            options, hardware, finishing, timelines and after-installation
            support before work begins.
          </p>
          <p className="text-slate-600 leading-relaxed">
            Vistaline offers glass and aluminium solutions for projects that
            require a coordinated approach to design and execution. Before
            finalising a contractor, review relevant work samples, clarify the
            scope and ask how the proposed system will be installed. When
            comparing options for Glass and aluminium works near me, consider
            workmanship, product specifications and service—not only the
            initial quotation.
          </p>
        </div>
      </section>

      {/* Office Partitions */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Office Partitions for Productive Workspaces
          </h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            Well-designed Office partitions help organise a workplace into
            focused zones while maintaining a sense of openness. Glass
            partitions are especially useful for cabins, conference rooms,
            reception areas and collaborative spaces because they separate
            functions while allowing light to pass through.
          </p>
          <p className="text-slate-600 leading-relaxed mb-5">
            Every office has different requirements. Some teams need private
            meeting rooms, while others prefer flexible layouts that encourage
            communication. Vistaline can help plan Office partitions around
            available floor space, privacy needs, visual style and daily usage.
            Options may include clear, frosted or other suitable glass finishes,
            depending on the desired balance between transparency and discretion.
          </p>
          <p className="text-slate-600 leading-relaxed">
            A carefully planned partition layout can improve circulation,
            reduce visual clutter and create a consistent interior design.
            Consider acoustic requirements, door access, safety markings and
            maintenance when choosing a system. Selecting the right partition
            layout at the planning stage can help avoid unnecessary changes later.
          </p>
        </div>
      </section>

      {/* Why Choose Vistaline */}
      <section className="py-20 lg:py-24 bg-[#F2F4F8]/70">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
              The Vistaline Advantage
            </p>
            <h2 className="text-3xl md:text-5xl font-black">
              Why Choose Vistaline?
            </h2>
          </div>

          <p className="text-slate-600 leading-relaxed mb-8">
            Choosing a glass and aluminium solution involves more than
            selecting a product. It requires careful measurement, appropriate
            material selection and attention to installation details.
            Vistaline aims to make the process straightforward through
            project-focused guidance and solutions designed around each space.
          </p>

          <p className="font-bold mb-6">Our approach includes:</p>

          <div className="grid sm:grid-cols-2 gap-5">
            {advantages.map((item) => (
              <div key={item}
                className="flex items-start gap-4 bg-white rounded-2xl p-6 border border-slate-200">
                <CheckCircle2 className="w-6 h-6 text-[#FF8800] shrink-0" />
                <p className="text-slate-700 text-sm leading-relaxed">{item}</p>
              </div>
            ))}
          </div>

          <p className="text-slate-600 leading-relaxed mt-8">
            From entrance systems and sliding doors to glass divisions and
            workspace layouts, the goal is to deliver a result that supports
            the way your space is used.
          </p>
        </div>
      </section>

      {/* Get Started */}
      <section className="py-20 lg:py-24">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-6">
            Get Started with Your Glass Project
          </h2>
          <p className="text-slate-600 leading-relaxed mb-5">
            Upgrade your property with glass and aluminium solutions that
            combine contemporary design with everyday practicality. Whether
            you are planning a new entrance, improving an office layout or
            dividing an interior, Vistaline can help you explore the right
            approach for your project.
          </p>
          <p className="text-slate-600 leading-relaxed mb-8">
            Visit Vistaline to learn more about the available solutions and
            get in touch with the team. Share your project location,
            measurements, preferred design and intended use to help the team
            understand your requirements and provide a suitable recommendation
            and quotation.
          </p>
          <a href="/contact"
            className="inline-flex items-center gap-3 bg-[#FF8800] text-white px-8 py-4 rounded-full font-bold hover:bg-[#e97900] transition-colors">
            Get in Touch <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

      {/* Glass and Aluminium Services */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-5 text-center">
            Glass & Aluminium Services
          </h2>
          <p className="text-slate-600 text-center mb-8">
            Automatic Sliding Glass Doors | Fire-Rated Glass Partitions |
            Toughened Glass Partitions | Profile Sliding Doors |
            Glass & Aluminium Works | Office Partitions
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {services.map((item) => (
              <span key={item.title}
                className="px-5 py-3 rounded-full bg-[#FCF9F8] border border-slate-200 text-sm font-semibold">
                {item.title}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Interior Solutions */}
      <section className="py-16 lg:py-20">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <h2 className="text-3xl md:text-4xl font-black mb-8 text-center">
            Glass Partition & Interior Solutions
          </h2>

          <div className="flex flex-wrap justify-center gap-3">
            {solutionLinks.map((item) => (
              <span key={item}
                className="px-5 py-3 rounded-full bg-white border border-slate-200 text-sm font-semibold">
                {item}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 lg:py-24 bg-[#1C1B1B] text-white">
        <div className="max-w-[1000px] mx-auto px-4 sm:px-6 text-center">
          <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-5">
            Start Your Project
          </p>
          <h2 className="text-3xl md:text-5xl font-black mb-6">
            Create Better Spaces with Vistaline
          </h2>
          <p className="text-slate-300 leading-relaxed max-w-2xl mx-auto mb-9">
            Planning a glass partition, sliding door or aluminium installation?
            Connect with our team to discuss your project requirements and
            explore suitable solutions.
          </p>
          <a href="/contact"
            className="inline-flex items-center gap-3 bg-[#FF8800] text-white px-8 py-4 rounded-full font-bold hover:bg-[#e97900] transition-colors">
            Contact Vistaline <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>

    </main>
  );
}
