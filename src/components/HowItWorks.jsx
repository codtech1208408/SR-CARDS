import { LogIn, FileText, LayoutTemplate, Eye, ShoppingBag } from 'lucide-react';

const steps = [
  {
    number: '01',
    icon: LogIn,
    title: 'Login',
    description: 'Access the platform using your account.',
  },
  {
    number: '02',
    icon: FileText,
    title: 'Enter Details',
    description: 'Add institution, student or employee details.',
  },
  {
    number: '03',
    icon: LayoutTemplate,
    title: 'Choose Template',
    description: 'Select your preferred design and orientation.',
  },
  {
    number: '04',
    icon: Eye,
    title: 'Preview',
    description: 'Review your customised ID card design.',
  },
  {
    number: '05',
    icon: ShoppingBag,
    title: 'Order',
    description: 'Select quantity and proceed with your order.',
  },
];

export default function HowItWorks() {
  return (
    <section className="py-16 sm:py-20 bg-[#F0FDF4]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-2xl text-center" data-aos="fade-up">
          <span className="inline-block rounded-full bg-[#DCFCE7] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#14532D]">
            Simple Process
          </span>
          <h2 className="mt-3 text-3xl font-extrabold text-[#172B20] sm:text-4xl">
            Create Your ID Cards in 5 Simple Steps
          </h2>
          <p className="mt-3 text-base text-[#64748B]">
            From selecting a template to doorstep delivery, our workflow is built for speed and clarity.
          </p>
        </div>

        <div className="relative mt-14">
          {/* Desktop connecting line */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute top-10 left-[10%] right-[10%] h-0.5 bg-[#DCFCE7]"
          />

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div
                  key={step.number}
                  data-aos="fade-up"
                  data-aos-delay={index * 80}
                  className="relative flex lg:flex-col items-start lg:items-center lg:text-center gap-4 lg:gap-0"
                >
                  <div className="relative z-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-white border-2 border-[#DCFCE7] text-[#15803D] card-shadow">
                    <Icon className="h-8 w-8" />
                    <span className="absolute -top-2.5 -right-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#14532D] text-xs font-bold text-white shadow">
                      {step.number}
                    </span>
                  </div>
                  <div className="lg:mt-5">
                    <h3 className="text-lg font-bold text-[#172B20]">{step.title}</h3>
                    <p className="mt-1.5 text-sm text-[#64748B] leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
