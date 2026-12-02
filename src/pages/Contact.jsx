import { useState } from 'react';
import { Phone, Mail, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { usePageSEO } from '../utils/seo';
import { contactInfo } from '../data/navigationData';
import { validateContactForm } from '../utils/validation';
import { useAdmin } from '../context/AdminContext';
import PageHeader from '../components/PageHeader';

const INITIAL_FORM = {
  fullName: '',
  institutionName: '',
  email: '',
  phone: '',
  message: '',
};

export default function Contact() {
  usePageSEO({
    title: 'Contact SR CARDS | ID Card Solutions',
    description:
      'Get in touch with SR CARDS for ID card enquiries, bulk orders, and template assistance.',
    path: '/contact',
  });

  const { addEnquiry, cmsContent } = useAdmin();
  const [values, setValues] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    addEnquiry(values);
    setErrors({});
    setSubmitted(true);
    setValues(INITIAL_FORM);
  };

  return (
    <>
      <PageHeader
        badge="Contact Us"
        title="Get in Touch With Us"
        description="Have questions about our ID card services? Contact our team and we will be happy to assist you."
      />

      <section className="py-14 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-5">
            {/* Contact Information */}
            <div className="lg:col-span-2 space-y-6" data-aos="fade-up">
              <div className="rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7] p-6 sm:p-8">
                <h2 className="text-xl font-bold text-[#14532D]">Contact Information</h2>
                <p className="mt-2 text-sm text-[#64748B]">
                  Reach out to us using the details below or send us an enquiry using the form.
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Phone Number
                      </p>
                      <p className="text-sm font-semibold text-[#172B20] mt-0.5">
                        {cmsContent.contactPhone || contactInfo.phone}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Email Address
                      </p>
                      <p className="text-sm font-semibold text-[#172B20] mt-0.5">
                        {cmsContent.contactEmail || contactInfo.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#DCFCE7] text-[#15803D]">
                      <MapPin className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                        Company Address
                      </p>
                      <p className="text-sm font-semibold text-[#172B20] mt-0.5">
                        {cmsContent.contactAddress || contactInfo.address}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-3" data-aos="fade-up" data-aos-delay="100">
              <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 card-shadow">
                {submitted ? (
                  <div className="rounded-2xl bg-[#F0FDF4] border border-[#DCFCE7] p-8 text-center">
                    <CheckCircle2 className="mx-auto h-12 w-12 text-[#15803D]" />
                    <h2 className="mt-4 text-2xl font-bold text-[#14532D]">Enquiry Received</h2>
                    <p className="mt-2 text-sm sm:text-base text-[#64748B]">
                      Thank you for contacting SR CARDS. Your enquiry has been received in this demo
                      interface.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="mt-6 rounded-xl bg-[#15803D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-5">
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-medium text-[#172B20] mb-1.5"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          type="text"
                          value={values.fullName}
                          onChange={handleChange}
                          placeholder="Enter your full name"
                          className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                        />
                        {errors.fullName && (
                          <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="institutionName"
                          className="block text-sm font-medium text-[#172B20] mb-1.5"
                        >
                          Institution / Organisation Name *
                        </label>
                        <input
                          id="institutionName"
                          name="institutionName"
                          type="text"
                          value={values.institutionName}
                          onChange={handleChange}
                          placeholder="School, college or company"
                          className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                        />
                        {errors.institutionName && (
                          <p className="mt-1 text-xs text-red-600">{errors.institutionName}</p>
                        )}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-medium text-[#172B20] mb-1.5"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          value={values.email}
                          onChange={handleChange}
                          placeholder="you@organisation.com"
                          className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                        />
                        {errors.email && (
                          <p className="mt-1 text-xs text-red-600">{errors.email}</p>
                        )}
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-sm font-medium text-[#172B20] mb-1.5"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={values.phone}
                          onChange={handleChange}
                          placeholder="+91 XXXXX XXXXX"
                          className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                        />
                        {errors.phone && (
                          <p className="mt-1 text-xs text-red-600">{errors.phone}</p>
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-medium text-[#172B20] mb-1.5"
                      >
                        Your Message *
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        value={values.message}
                        onChange={handleChange}
                        placeholder="Tell us about your ID card requirements..."
                        className="w-full rounded-xl border border-[#E2E8F0] px-4 py-2.5 text-sm focus:border-[#15803D] focus:outline-none focus:ring-2 focus:ring-[#DCFCE7]"
                      />
                      {errors.message && (
                        <p className="mt-1 text-xs text-red-600">{errors.message}</p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-[#15803D] px-7 py-3 text-sm font-semibold text-white hover:bg-[#14532D] transition-colors shadow-sm"
                    >
                      <Send className="h-4 w-4" />
                      Send Message
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
