import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

export function FinalCTA() {
  return (
    <section className="py-32 lg:py-48 px-6 lg:px-12 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          {/* Left - Content */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-8"
          >
            <div className="space-y-6">
              <h2 className="text-5xl lg:text-6xl font-bold leading-[1.1]">
                Nhận tư vấn chi tiết
                <br />
                cho dự án của bạn
              </h2>
              <div className="w-20 h-1 bg-gradient-to-r from-[#D4AF37] to-[#CE8946]" />
            </div>

            <p className="text-xl text-gray-700 leading-relaxed">
              Đội ngũ chuyên gia của Việt Thái Huy sẵn sàng tư vấn giải pháp tối ưu 
              cho công trình của bạn. Khảo sát hiện trạng, phân tích yêu cầu kỹ thuật 
              và lập phương án thiết kế - thi công phù hợp.
            </p>

            <div className="pt-4">
              <button
                className="group inline-flex items-center gap-3 px-8 py-4 text-lg font-medium rounded-full transition-all"
                style={{ backgroundColor: '#D4AF37', color: '#000' }}
              >
                Liên hệ tư vấn
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="pt-8 space-y-3 text-gray-600">
              <p>Hotline: <strong className="text-gray-900">0123 456 789</strong></p>
              <p className="text-sm">Email: contact@vietthaihy.vn</p>
            </div>
          </motion.div>

          {/* Right - Image */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <img
              src="https://images.unsplash.com/photo-1721244654392-9c912a6eb236?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25zdHJ1Y3Rpb24lMjBibHVlcHJpbnQlMjBhcmNoaXRlY3R8ZW58MXx8fHwxNzczOTA0NjcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Consultation"
              className="w-full h-[500px] lg:h-[600px] object-cover rounded-lg"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}