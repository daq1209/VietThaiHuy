import { motion } from 'motion/react';
import { useInView } from 'motion/react';
import { useRef } from 'react';

const principles = [
  {
    number: '01',
    title: 'Khảo sát & tư vấn',
    description: 'Đo đạc thực địa, phân tích điều kiện công trình. Tư vấn phương án phù hợp với nhu cầu sử dụng và ngân sách.',
  },
  {
    number: '02',
    title: 'Thiết kế & dự toán',
    description: 'Lập bản vẽ kỹ thuật chi tiết, mô hình 3D. Báo giá minh bạch từng hạng mục để chủ đầu tư kiểm soát chi phí.',
  },
  {
    number: '03',
    title: 'Thi công & giám sát',
    description: 'Thi công theo đúng thiết kế và tiêu chuẩn kỹ thuật. Giám sát chặt chẽ tiến độ và chất lượng tại công trường.',
  },
  {
    number: '04',
    title: 'Nghiệm thu & bàn giao',
    description: 'Kiểm tra kỹ từng hạng mục trước khi bàn giao. Hướng dẫn sử dụng và bảo hành theo cam kết.',
  },
];

export function Approach() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-150px" });

  return (
    <section ref={ref} className="py-32 lg:py-48 px-6 lg:px-12" style={{ backgroundColor: '#FDFBD4' }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-24"
        >
          <h2 className="text-5xl lg:text-6xl font-bold leading-[1.1] max-w-4xl">
            Quy trình thực hiện
          </h2>
        </motion.div>

        <div className="space-y-20 lg:space-y-32">
          {principles.map((principle, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 60 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 1, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
              className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-start"
            >
              <div className="lg:col-span-2">
                <span
                  className="text-7xl lg:text-8xl font-bold opacity-30"
                  style={{ color: '#D4AF37' }}
                >
                  {principle.number}
                </span>
              </div>
              <div className="lg:col-span-10 space-y-4">
                <h3 className="text-3xl lg:text-4xl font-bold">{principle.title}</h3>
                <p className="text-xl text-gray-700 leading-relaxed max-w-3xl">
                  {principle.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}