import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, Check, Expand, MapPin, Ruler, Timer, X } from 'lucide-react';
import { BeforeAfterSlider } from '@/src/components/BeforeAfterSlider';
import { ResilientImage } from '@/src/components/ResilientImage';
import { useAuth } from '@/src/contexts/AuthContext';
import { type ProjectItem, VERIFIED_PROJECTS } from '@/src/data/sahacarahData';
import { supabase } from '@/src/lib/supabase';

export const GalleryPage: React.FC = () => {
  const { user } = useAuth();
  const [projects, setProjects] = useState<ProjectItem[]>(VERIFIED_PROJECTS);
  const [category, setCategory] = useState<'All' | 'Residential' | 'Commercial'>('All');
  const [lightboxProject, setLightboxProject] = useState<ProjectItem | null>(null);
  const [savedIds, setSavedIds] = useState<Set<string>>(new Set());
  const [savingId, setSavingId] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    const loadData = async () => {
      if (!supabase) return;
      const { data: projData } = await supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true });
      if (active && projData && projData.length > 0) {
        setProjects(
          projData.map((p) => ({
            id: p.id,
            slug: p.slug,
            title: p.title,
            category: p.category,
            location: p.location,
            area: p.area,
            duration: p.duration,
            description: p.description || '',
            before_image_url: p.before_image_url,
            after_image_url: p.after_image_url,
            highlights: Array.isArray(p.highlights) ? p.highlights : [],
            is_featured: Boolean(p.is_featured),
          }))
        );
      }

      if (user) {
        const { data: saved } = await supabase
          .from('saved_projects')
          .select('project_id')
          .eq('user_id', user.id);
        if (active && saved) {
          setSavedIds(new Set(saved.map((s) => s.project_id)));
        }
      }
    };
    loadData();
    return () => {
      active = false;
    };
  }, [user]);

  const isUuid = (val: string) =>
    /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(val);

  const toggleSaveProject = async (project: ProjectItem) => {
    if (!supabase || !user || !isUuid(project.id)) return;
    setSavingId(project.id);
    const alreadySaved = savedIds.has(project.id);
    if (alreadySaved) {
      const { error } = await supabase
        .from('saved_projects')
        .delete()
        .eq('user_id', user.id)
        .eq('project_id', project.id);
      if (!error) {
        setSavedIds((prev) => {
          const next = new Set(prev);
          next.delete(project.id);
          return next;
        });
      }
    } else {
      const { error } = await supabase.from('saved_projects').insert({
        user_id: user.id,
        project_id: project.id,
      });
      if (!error) {
        setSavedIds((prev) => new Set(prev).add(project.id));
      }
    }
    setSavingId(null);
  };

  const filtered =
    category === 'All'
      ? projects
      : projects.filter((p) => p.category === category);

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#1C1A17] text-[#FAF8F4] py-14 lg:py-20 border-b border-[#2B2723]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
            Completed Projects
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF8F4]">
            Before &amp; After Transformations
          </h1>
          <p className="text-sm sm:text-base text-[#C4BCB2] mt-3 max-w-2xl">
            Drag the comparison slider on any genuine Sahacarah project to
            inspect the pre-renovation shell alongside the completed handover.
          </p>
        </div>
      </section>

      <section className="max-w-[1320px] mx-auto px-5 md:px-8 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-[#E5DEC9]">
          <div className="flex gap-2">
            {(['All', 'Residential', 'Commercial'] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-md text-xs font-medium transition-colors ${
                  category === cat
                    ? 'bg-[#1C1A17] text-[#FAF8F4]'
                    : 'bg-[#F2EDE4] text-[#5B534B] hover:text-[#1C1A17]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#787067] tabular-nums">
            Showing {filtered.length} verified projects
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 pt-8">
          {filtered.map((project) => {
            const isSaved = savedIds.has(project.id);
            const canSaveInDb = isUuid(project.id);

            return (
              <article
                key={project.id}
                className="bg-white border border-[#E5DEC9] rounded-xl overflow-hidden flex flex-col"
              >
                <BeforeAfterSlider
                  beforeSrc={project.before_image_url}
                  afterSrc={project.after_image_url}
                  title={project.title}
                />

                <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <p className="text-xs text-[#9A7448] font-medium">
                        {project.category}
                      </p>
                      <div className="flex items-center gap-2">
                        {canSaveInDb && (
                          <button
                            type="button"
                            disabled={savingId === project.id}
                            onClick={() => toggleSaveProject(project)}
                            className={`inline-flex items-center gap-1.5 text-xs px-2.5 py-1 rounded border transition-colors ${
                              isSaved
                                ? 'border-[#9A7448] bg-[#F2EDE4] text-[#1C1A17]'
                                : 'border-[#E5DEC9] text-[#5B534B] hover:text-[#1C1A17]'
                            }`}
                          >
                            {isSaved ? (
                              <Check className="w-3.5 h-3.5 text-[#9A7448]" />
                            ) : (
                              <Bookmark className="w-3.5 h-3.5" />
                            )}
                            {isSaved ? 'Saved' : 'Save'}
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setLightboxProject(project)}
                          aria-label={`Open lightbox for ${project.title}`}
                          className="inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded border border-[#E5DEC9] text-[#5B534B] hover:text-[#1C1A17]"
                        >
                          <Expand className="w-3.5 h-3.5" />
                          Inspect
                        </button>
                      </div>
                    </div>

                    <h2 className="font-display text-2xl font-semibold text-[#1C1A17] mt-1">
                      {project.title}
                    </h2>
                    <p className="text-sm text-[#5B534B] mt-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#F2EDE4] flex flex-wrap items-center justify-between gap-3 text-xs text-[#5B534B]">
                    <div className="flex flex-wrap gap-4 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#9A7448]" />
                        {project.location}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Ruler className="w-3.5 h-3.5 text-[#9A7448]" />
                        {project.area}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Timer className="w-3.5 h-3.5 text-[#9A7448]" />
                        {project.duration}
                      </span>
                    </div>

                    <Link
                      to={`/gallery/${project.slug}`}
                      className="font-medium text-[#9A7448] hover:underline"
                    >
                      Project Details →
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Lightbox Modal */}
      {lightboxProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxProject.title}
          onClick={() => setLightboxProject(null)}
          className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-5xl w-full bg-[#1C1A17] border border-[#2B2723] rounded-xl overflow-hidden text-[#FAF8F4]"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-[#2B2723]">
              <div>
                <p className="text-xs text-[#B88B58]">
                  {lightboxProject.category} · {lightboxProject.location}
                </p>
                <h3 className="font-display text-2xl font-semibold">
                  {lightboxProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setLightboxProject(null)}
                aria-label="Close lightbox"
                className="p-2 rounded-md border border-white/15 hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="grid md:grid-cols-2 gap-1 bg-[#2B2723]">
              <div className="relative">
                <ResilientImage
                  src={lightboxProject.before_image_url}
                  alt={`${lightboxProject.title} before`}
                  className="w-full aspect-[4/3] object-cover"
                />
                <span className="absolute top-3 left-3 bg-[#1C1A17]/85 text-[#FAF8F4] text-xs px-2.5 py-1">
                  Before
                </span>
              </div>
              <div className="relative">
                <ResilientImage
                  src={lightboxProject.after_image_url}
                  alt={`${lightboxProject.title} after`}
                  className="w-full aspect-[4/3] object-cover"
                />
                <span className="absolute top-3 left-3 bg-[#9A7448] text-[#FAF8F4] text-xs px-2.5 py-1">
                  After
                </span>
              </div>
            </div>
            <div className="px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#C4BCB2]">
              <span>
                Area: {lightboxProject.area} · Timeline: {lightboxProject.duration}
              </span>
              <Link
                to="/contact"
                className="px-4 py-2 rounded-md bg-[#B88B58] text-[#1C1A17] font-medium"
              >
                Book Similar Transformation
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
