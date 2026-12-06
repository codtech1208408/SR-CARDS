import { useState, useEffect } from 'react';
import { usePageSEO } from '../utils/seo';
import { useAdmin } from '../context/AdminContext';
import PageHeader from '../components/PageHeader';
import TemplateCard from '../components/TemplateCard';
import TemplatePreviewModal from '../components/TemplatePreviewModal';

const FILTERS = ['All', 'Horizontal', 'Vertical'];

export default function Templates() {
  usePageSEO({
    title: 'Explore 15 ID Card Templates | SR CARDS',
    description:
      'Browse 15 professionally designed horizontal and vertical ID card templates for schools, colleges, companies, events and memberships.',
    path: '/templates',
  });

  const { templates, templateStatus } = useAdmin();
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedTemplate, setSelectedTemplate] = useState(null);

  useEffect(() => {
    if (selectedTemplate) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedTemplate]);

  const enabledTemplates = templates.filter((tpl) => templateStatus[tpl.id] !== false);
  const filteredTemplates =
    activeFilter === 'All'
      ? enabledTemplates
      : enabledTemplates.filter((tpl) => tpl.orientation === activeFilter);

  return (
    <>
      <PageHeader
        badge="15 Ready-Made Templates"
        title="Explore Our ID Card Templates"
        description="Choose from professionally designed horizontal and vertical ID card templates for your institution or organisation."
      />

      <section className="py-12 sm:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Filter Controls */}
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-10">
            <div
              className="inline-flex rounded-xl bg-[#F0FDF4] p-1.5 border border-[#DCFCE7]"
              role="group"
              aria-label="Filter templates by orientation"
            >
              {FILTERS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    onClick={() => setActiveFilter(filter)}
                    className={`rounded-lg px-5 py-2 text-sm font-semibold transition-all ${
                      isActive
                        ? 'bg-[#15803D] text-white shadow-sm'
                        : 'text-[#172B20] hover:text-[#15803D]'
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <p className="text-sm text-[#64748B]">
              Showing <span className="font-bold text-[#172B20]">{filteredTemplates.length}</span>{' '}
              {filteredTemplates.length === 1 ? 'template' : 'templates'}
            </p>
          </div>

          {/* Template Grid */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredTemplates.map((template, idx) => (
              <TemplateCard
                key={template.id}
                template={template}
                onSelect={setSelectedTemplate}
                delay={(idx % 3) * 60}
              />
            ))}
          </div>
        </div>
      </section>

      <TemplatePreviewModal
        template={selectedTemplate}
        onClose={() => setSelectedTemplate(null)}
      />
    </>
  );
}
