import { Building2, Facebook, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16 px-6 lg:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-16 mb-16">
          {/* Company */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold">Việt Thái Huy</h3>
            <p className="text-gray-400 leading-relaxed">
              Xây dựng những công trình
              <br />
              đáng để tồn tại.
            </p>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-400 text-sm uppercase tracking-wider">Liên hệ</h4>
            <div className="space-y-3 text-gray-300">
              <p>TP. Hồ Chí Minh</p>
              <p>0123 456 789</p>
              <p>contact@vietthaihy.vn</p>
            </div>
          </div>

          {/* Hours */}
          <div className="space-y-4">
            <h4 className="font-medium text-gray-400 text-sm uppercase tracking-wider">Giờ làm việc</h4>
            <div className="space-y-2 text-gray-300">
              <p>Thứ 2 - Thứ 6: 8:00 - 18:00</p>
              <p>Thứ 7: 8:00 - 12:00</p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <p className="text-gray-500 text-sm">
            © 2026 Việt Thái Huy. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}