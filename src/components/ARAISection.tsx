
import { ShieldCheck } from 'lucide-react';
import { motion } from 'motion/react';

const products = [
  {
    name: 'Single Glazed Glass Partition',
    stc: '34 dB',
    rw: '35 dB',
    report: '6299',
  },
  {
    name: 'Double Glazed Glass Partition',
    stc: '42 dB',
    rw: '45 dB',
    report: '6300',
  },
  {
    name: 'Single Glazed Glass Door',
    stc: '31 dB',
    rw: '32 dB',
    report: '6301',
  },
];

export default function ARAISection() {
  return (
    <section className="py-24 lg:py-28 bg-white border-y border-slate-200/60">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="w-16 h-16 rounded-2xl bg-[#FF8800]/10 flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8 text-[#FF8800]" />
          </div>

          <p className="text-sm font-bold uppercase tracking-[0.2em] text-[#FF8800] mb-4">
            Quality & Performance Testing
          </p>

          <h2 className="font-display text-4xl md:text-5xl font-black text-[#1C1B1B] mb-5">
            Tested by ARAI. Built for Confidence.
          </h2>

          <p className="text-slate-600 text-base md:text-lg leading-relaxed">
            Our glass partition and door systems have undergone
            acoustic performance testing by the Automotive
            Research Association of India (ARAI).
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.report}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.12 }}
              className="bg-[#F2F4F8]/60 rounded-3xl p-7 border border-slate-200/60 hover:border-[#FF8800]/40 transition-all"
            >
              <ShieldCheck className="w-8 h-8 text-[#FF8800] mb-5" />

              <h3 className="text-xl font-black text-[#1C1B1B] mb-6">
                {product.name}
              </h3>

              <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                  <p className="text-3xl font-black text-[#FF8800]">
                    {product.stc}
                  </p>
                  <p className="text-xs text-slate-500 font-semibold">
                    STC Rating
                  </p>
                </div>

                <div>
                  <p className="text-3xl font-black text-[#1C1B1B]">
                    {product.rw}
                  </p>
                  <p className="text-xs text-slate-500 font-semibold">
                    Rw Rating
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-4">
                <p className="text-xs text-slate-500">
                  ARAI Test Report No.
                </p>
                <p className="text-sm font-bold text-[#1C1B1B]">
                  {product.report}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="text-xs text-slate-500 text-center mt-8">
          Test results apply to the specific product configurations tested.
        </p>

      </div>
    </section>
  );
}
