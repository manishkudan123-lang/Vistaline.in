
import { motion } from 'motion/react';
import {
  ShieldCheck,
  FileCheck,
  Award,
  ArrowRight,
  Download,
} from 'lucide-react';

const araiDocuments = [
  {
    title: 'ARAI Test Document 1',
    description: '
import { motion } from 'motion/react';
import {
  ShieldCheck,
  FileCheck,
  Award,
  ArrowRight,
  Download,
} from 'lucide-react';

const araiDocuments = [
  {
    title: 'ARAI Test Document 1',
    description: '
import { motion } from 'motion/react';
import {
  ShieldCheck,
  FileCheck,
  Award,
  ArrowRight,
  Download,
} from 'lucide-react';

const araiDocuments = [
  {
    title: 'ARAI Test Document 1',
import { motion } from 'motion/react';
import {
  ShieldCheck,
  FileCheck,
  Award,
  ArrowRight,
  Download,
} from 'lucide-react';

const araiDocuments = [
  {
    title: 'ARAI Test Document 1',
    description: 'Testing details and specifications as mentioned in the first ARAI document.',
    file: '/documents/arai-document-1.pdf',
  },
  {
    title: 'ARAI Test Document 2',
    description: 'Testing details and specifications as mentioned in the second ARAI document.',
    file: '/documents/arai-document-2.pdf',
  },
  {
    title: 'ARAI Test Document 3',
    description: 'Testing details and specifications as mentioned in the third ARAI document.',
    file: '/documents/arai-document-3.pdf',
  },
];

export default function ARAISection() {
  return (
    <section
      id="arai-testing"
      className="py-20 lg:py-28 bg-[#F2F4F8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-9 h-9 text-[#FF8800]" />
            </div>
          </div>

          <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
            Testing & Documentation
          </p>

          <h2 className="font-display text-3xl md:text-5xl font-black text-[#1C1B1B] mb-6">
            ARAI Testing & Technical Documentation
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Explore the available ARAI testing documents and
            technical reports. Refer to the respective documents
            for verified testing details, specifications and
            applicable product information.
          </p>
        </motion.div>

        {/* Documents */}
        <div className="grid md:grid-cols-3 gap-6">
          {araiDocuments.map((document, index) => (
            <motion.div
              key={document.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#FF8800]/10 flex items-center justify-center mb-6">
                <FileCheck className="w-7 h-7 text-[#FF8800]" />
              </div>

              <h3 className="text-xl font-bold text-[#1C1B1B] mb-3">
                {document.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-7">
                {document.description}
              </p>

              <a
                href={document.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FF8800] font-bold text-sm hover:gap-3 transition-all"
              >
                View Document
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 bg-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-4 border border-slate-200">
          <Award className="w-8 h-8 text-[#FF8800] shrink-0" />

          <div>
            <h3 className="font-bold text-lg mb-2">
              Technical Information & Verification
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed">
              Testing information, applicable standards and
              product specifications should be referred to
              directly from the respective test reports.
              Please contact our team for further technical
              information and project-related enquiries.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

  },
  {
    title: 'ARAI Test Document 2',
    description: 'Testing details and specifications as mentioned in the second ARAI document.',
    file: '/documents/arai-document-2.pdf',
  },
  {
    title: 'ARAI Test Document 3',
    description: 'Testing details and specifications as mentioned in the third ARAI document.',
    file: '/documents/arai-document-3.pdf',
  },
];

export default function ARAISection() {
  return (
    <section
      id="arai-testing"
      className="py-20 lg:py-28 bg-[#F2F4F8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-9 h-9 text-[#FF8800]" />
            </div>
          </div>

          <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
            Testing & Documentation
          </p>

          <h2 className="font-display text-3xl md:text-5xl font-black text-[#1C1B1B] mb-6">
            ARAI Testing & Technical Documentation
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Explore the available ARAI testing documents and
            technical reports. Refer to the respective documents
            for verified testing details, specifications and
            applicable product information.
          </p>
        </motion.div>

        {/* Documents */}
        <div className="grid md:grid-cols-3 gap-6">
          {araiDocuments.map((document, index) => (
            <motion.div
              key={document.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#FF8800]/10 flex items-center justify-center mb-6">
                <FileCheck className="w-7 h-7 text-[#FF8800]" />
              </div>

              <h3 className="text-xl font-bold text-[#1C1B1B] mb-3">
                {document.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-7">
                {document.description}
              </p>

              <a
                href={document.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FF8800] font-bold text-sm hover:gap-3 transition-all"
              >
                View Document
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 bg-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-4 border border-slate-200">
          <Award className="w-8 h-8 text-[#FF8800] shrink-0" />

          <div>
            <h3 className="font-bold text-lg mb-2">
              Technical Information & Verification
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed">
              Testing information, applicable standards and
              product specifications should be referred to
              directly from the respective test reports.
              Please contact our team for further technical
              information and project-related enquiries.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
',
    file: '/documents/arai-document-1.pdf',
  },
  {
    title: 'ARAI Test Document 2',
    description: 'Testing details and specifications as mentioned in the second ARAI document.',
    file: '/documents/arai-document-2.pdf',
  },
  {
    title: 'ARAI Test Document 3',
    description: 'Testing details and specifications as mentioned in the third ARAI document.',
    file: '/documents/arai-document-3.pdf',
  },
];

export default function ARAISection() {
  return (
    <section
      id="arai-testing"
      className="py-20 lg:py-28 bg-[#F2F4F8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-9 h-9 text-[#FF8800]" />
            </div>
          </div>

          <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
            Testing & Documentation
          </p>

          <h2 className="font-display text-3xl md:text-5xl font-black text-[#1C1B1B] mb-6">
            ARAI Testing & Technical Documentation
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Explore the available ARAI testing documents and
            technical reports. Refer to the respective documents
            for verified testing details, specifications and
            applicable product information.
          </p>
        </motion.div>

        {/* Documents */}
        <div className="grid md:grid-cols-3 gap-6">
          {araiDocuments.map((document, index) => (
            <motion.div
              key={document.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#FF8800]/10 flex items-center justify-center mb-6">
                <FileCheck className="w-7 h-7 text-[#FF8800]" />
              </div>

              <h3 className="text-xl font-bold text-[#1C1B1B] mb-3">
                {document.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-7">
                {document.description}
              </p>

              <a
                href={document.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FF8800] font-bold text-sm hover:gap-3 transition-all"
              >
                View Document
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 bg-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-4 border border-slate-200">
          <Award className="w-8 h-8 text-[#FF8800] shrink-0" />

          <div>
            <h3 className="font-bold text-lg mb-2">
              Technical Information & Verification
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed">
              Testing information, applicable standards and
              product specifications should be referred to
              directly from the respective test reports.
              Please contact our team for further technical
              information and project-related enquiries.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
.',
    file: '/documents/arai-document-1.pdf',
  },
  {
    title: 'ARAI Test Document 2',
    description: 'Testing details and specifications as mentioned in the second ARAI document.',
    file: '/documents/arai-document-2.pdf',
  },
  {
    title: 'ARAI Test Document 3',
    description: 'Testing details and specifications as mentioned in the third ARAI document.',
    file: '/documents/arai-document-3.pdf',
  },
];

export default function ARAISection() {
  return (
    <section
      id="arai-testing"
      className="py-20 lg:py-28 bg-[#F2F4F8]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="flex justify-center mb-5">
            <div className="w-16 h-16 rounded-2xl bg-white flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-9 h-9 text-[#FF8800]" />
            </div>
          </div>

          <p className="text-sm font-bold tracking-[0.2em] uppercase text-[#FF8800] mb-4">
            Testing & Documentation
          </p>

          <h2 className="font-display text-3xl md:text-5xl font-black text-[#1C1B1B] mb-6">
            ARAI Testing & Technical Documentation
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Explore the available ARAI testing documents and
            technical reports. Refer to the respective documents
            for verified testing details, specifications and
            applicable product information.
          </p>
        </motion.div>

        {/* Documents */}
        <div className="grid md:grid-cols-3 gap-6">
          {araiDocuments.map((document, index) => (
            <motion.div
              key={document.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-7 border border-slate-200 shadow-sm hover:shadow-lg transition-all"
            >
              <div className="w-14 h-14 rounded-2xl bg-[#FF8800]/10 flex items-center justify-center mb-6">
                <FileCheck className="w-7 h-7 text-[#FF8800]" />
              </div>

              <h3 className="text-xl font-bold text-[#1C1B1B] mb-3">
                {document.title}
              </h3>

              <p className="text-slate-600 text-sm leading-relaxed mb-7">
                {document.description}
              </p>

              <a
                href={document.file}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-[#FF8800] font-bold text-sm hover:gap-3 transition-all"
              >
                View Document
                <ArrowRight className="w-4 h-4" />
              </a>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <div className="mt-12 bg-white rounded-2xl p-6 md:p-8 flex flex-col md:flex-row items-start gap-4 border border-slate-200">
          <Award className="w-8 h-8 text-[#FF8800] shrink-0" />

          <div>
            <h3 className="font-bold text-lg mb-2">
              Technical Information & Verification
            </h3>

            <p className="text-slate-600 text-sm leading-relaxed">
              Testing information, applicable standards and
              product specifications should be referred to
              directly from the respective test reports.
              Please contact our team for further technical
              information and project-related enquiries.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
