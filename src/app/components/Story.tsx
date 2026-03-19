import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

export function Story() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });

  return (
    <section ref={ref} className="py-32 lg:py-48 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-start">
          {/* Left Column - Text */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-12"
          >
            <div className="space-y-6">
              <h2 className="text-5xl lg:text-6xl font-bold leading-[1.1]">
                Chúng tôi xây dựng những điều{' '}
                <span style={{ color: '#D4AF37' }}>bền vững</span>
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#D4AF37] to-[#CE8946]" />
            </div>

            <div className="space-y-8 text-xl text-gray-700 leading-relaxed">
              <p>
                Tư vấn thiết kế và xây dựng công trình với tiêu chuẩn cao. 
                Từ biệt thự, văn phòng đến các dự án thương mại.
              </p>

              <p>
                Mỗi công trình được thiết kế riêng, phù hợp với nhu cầu 
                và phong cách sống của từng khách hàng.
              </p>
            </div>
          </motion.div>

          {/* Right Column - Images */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="grid grid-cols-2 gap-6">
              <div className="col-span-2">
                <img
                  src="https://images.unsplash.com/photo-1622015663319-e97e697503ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjB2aWxsYSUyMGFyY2hpdGVjdHVyZXxlbnwxfHx8fDE3NzM4NDgzODJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Project showcase"
                  className="w-full h-[400px] lg:h-[500px] object-cover rounded-lg"
                />
              </div>
              <div>
                <img
                  src="https://images.unsplash.com/photo-1703355685639-d558d1b0f63e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjBpbnRlcmlvciUyMGRlc2lnbnxlbnwxfHx8fDE3NzM4OTI0MzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Interior design"
                  className="w-full h-[280px] object-cover rounded-lg"
                />
              </div>
              <div className="pt-12">
                <img
                  src="https://images.unsplash.com/photo-1692166525289-be57203f44a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBzaXRlJTIwd29ya2VycyUyMGJ1aWxkaW5nfGVufDF8fHx8MTc3Mzg2ODc4OHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Construction"
                  className="w-full h-[280px] object-cover rounded-lg"
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}