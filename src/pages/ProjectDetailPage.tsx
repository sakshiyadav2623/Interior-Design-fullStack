import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Check, MapPin, Ruler, Timer } from 'lucide-react';
import { BeforeAfterSlider } from '@/src/components/BeforeAfterSlider';
import { ResilientImage } from '@/src/components/ResilientImage';
import { type ProjectItem, VERIFIED_PROJECTS } from '@/src/data/sahacarahData';
import { supabase } from '@/src/lib/supabase';

export const ProjectDetailPage: React.FC = () => {
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<ProjectItem | null>(
    () =>
      VERIFIED_PROJECTS.find(
        (p) => p.slug === projectId || p.id === projectId
      ) ?? null
  );

  useEffect(() => {
    let active = true;
    const load = async () => {
      if (!supabase || !projectId) return;
      const { data } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', projectId)
        .maybeSingle();
      if (active && data) {
        setProject({
          id: data.id,
          slug: data.slug,
          title: data.title,
          category: data.category,
          location: data.location,
          area: data.area,
          duration: data.duration,
          description: data.description || '',
          before_image_url: data.before_image_url,
          after_image_url: data.after_image_url,
          highlights: Array.isArray(data.highlights) ? data.highlights : [],
          is_featured: Boolean(data.is_featured),
        });
      }
    };
    load();
    return () => {
      active = false;
    };
  }, [projectId]);

  if (!project) {
    return (
      <div className="max-w-3xl mx-auto px-5 py-24 text-center space-y-4">
        <h1 className="font-display text-3xl font-semibold text-[#1C1A17]">
          Project Not Found
        </h1>
        <p className="text-sm text-[#5B534B]">
          The requested Sahacarah project could not be located.
        </p>
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Gallery
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF8F4] min-h-screen py-10 lg:py-16">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 space-y-10">
        <Link
          to="/gallery"
          className="inline-flex items-center gap-2 text-sm text-[#5B534B] hover:text-[#1C1A17]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Project Gallery
        </Link>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl overflow-hidden border border-[#E5DEC9]">
              <BeforeAfterSlider
                beforeSrc={project.before_image_url}
                afterSrc={project.after_image_url}
                title={project.title}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="border border-[#E5DEC9] rounded-xl overflow-hidden bg-white">
                <ResilientImage
                  src={project.before_image_url}
                  alt={`${project.title} before`}
                  className="w-full aspect-[4/3] object-cover"
                />
                <p className="p-3 text-xs text-[#5B534B]">
                  Site Condition Before Execution
                </p>
              </div>
              <div className="border border-[#E5DEC9] rounded-xl overflow-hidden bg-white">
                <ResilientImage
                  src={project.after_image_url}
                  alt={`${project.title} after`}
                  className="w-full aspect-[4/3] object-cover"
                />
                <p className="p-3 text-xs text-[#5B534B]">
                  Completed Handover Finish
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-xl p-7 space-y-6">
            <div>
              <p className="text-xs text-[#9A7448] font-medium">
                {project.category} Project
              </p>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1C1A17] mt-1">
                {project.title}
              </h1>
              <p className="text-sm text-[#5B534B] mt-3 leading-relaxed">
                {project.description}
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 py-4 border-y border-[#F2EDE4] text-xs">
              <div>
                <p className="text-[#787067] flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#9A7448]" /> Location
                </p>
                <p className="font-medium text-[#1C1A17] mt-1">
                  {project.location}
                </p>
              </div>
              <div>
                <p className="text-[#787067] flex items-center gap-1">
                  <Ruler className="w-3.5 h-3.5 text-[#9A7448]" /> Area
                </p>
                <p className="font-medium text-[#1C1A17] mt-1 tabular-nums">
                  {project.area}
                </p>
              </div>
              <div>
                <p className="text-[#787067] flex items-center gap-1">
                  <Timer className="w-3.5 h-3.5 text-[#9A7448]" /> Duration
                </p>
                <p className="font-medium text-[#1C1A17] mt-1 tabular-nums">
                  {project.duration}
                </p>
              </div>
            </div>

            {project.highlights.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold uppercase tracking-wider text-[#1C1A17] mb-3">
                  Project Highlights
                </h2>
                <ul className="space-y-2 text-sm text-[#5B534B]">
                  {project.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2">
                      <Check className="w-4 h-4 text-[#9A7448] shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-3 pt-2">
              <Link
                to="/pricing"
                className="block w-full text-center py-3 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723]"
              >
                Estimate Cost in Calculator
              </Link>
              <Link
                to="/contact"
                className="block w-full text-center py-3 px-4 rounded-md border border-[#D8CFC0] text-[#1C1A17] text-sm font-medium hover:bg-[#F2EDE4]"
              >
                Request Free Site Visit
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
