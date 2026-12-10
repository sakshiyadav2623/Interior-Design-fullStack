import React, { useCallback, useEffect, useState } from 'react';
import { Loader2, MessageSquare, Send, Trash2 } from 'lucide-react';
import { z } from 'zod';
import { useAuth } from '@/src/contexts/AuthContext';
import { supabase } from '@/src/lib/supabase';

interface CommunityPost {
  id: string;
  user_id: string;
  author_name: string;
  title: string;
  content: string;
  category: string;
  created_at: string;
}

interface CommunityComment {
  id: string;
  post_id: string;
  user_id: string;
  author_name: string;
  content: string;
  created_at: string;
}

const postSchema = z.object({
  title: z.string().trim().min(3, 'Please enter a concise topic title.'),
  content: z
    .string()
    .trim()
    .min(5, 'Please write at least 5 characters for your post.')
    .max(2000),
  category: z.enum([
    'Discussion',
    'Design Question',
    'Material Advice',
    'Project Update',
  ]),
});

export const CommunityPage: React.FC = () => {
  const { user, profile, isAdmin } = useAuth();
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [commentsByPost, setCommentsByPost] = useState<
    Record<string, CommunityComment[]>
  >({});
  const [expandedPostId, setExpandedPostId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<
    'Discussion' | 'Design Question' | 'Material Advice' | 'Project Update'
  >('Discussion');
  const [content, setContent] = useState('');
  const [posting, setPosting] = useState(false);

  const [commentInputs, setCommentInputs] = useState<Record<string, string>>(
    {}
  );

  const fetchPosts = useCallback(async () => {
    if (!supabase) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setErrorMsg(null);
    const { data, error } = await supabase
      .from('community_posts')
      .select('*')
      .eq('is_published', true)
      .order('created_at', { ascending: false });

    if (error) {
      setErrorMsg(error.message);
    } else if (data) {
      setPosts(data as CommunityPost[]);
    }
    setLoading(false);
  }, []);

  useEffect(() => {
    fetchPosts();
  }, [fetchPosts]);

  const loadComments = async (postId: string) => {
    if (!supabase) return;
    const { data } = await supabase
      .from('community_comments')
      .select('*')
      .eq('post_id', postId)
      .order('created_at', { ascending: true });
    if (data) {
      setCommentsByPost((prev) => ({
        ...prev,
        [postId]: data as CommunityComment[],
      }));
    }
  };

  const toggleComments = async (postId: string) => {
    if (expandedPostId === postId) {
      setExpandedPostId(null);
      return;
    }
    setExpandedPostId(postId);
    await loadComments(postId);
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!supabase || !user || posting) return;
    setErrorMsg(null);

    const parsed = postSchema.safeParse({ title, content, category });
    if (!parsed.success) {
      setErrorMsg(parsed.error.issues[0]?.message ?? 'Invalid post.');
      return;
    }

    setPosting(true);
    const authorName =
      profile?.full_name || user.email?.split('@')[0] || 'Sahacarah Member';
    const { error } = await supabase.from('community_posts').insert({
      user_id: user.id,
      author_name: authorName,
      title: parsed.data.title,
      content: parsed.data.content,
      category: parsed.data.category,
      is_published: true,
    });
    setPosting(false);

    if (error) {
      setErrorMsg(error.message);
      return;
    }

    setTitle('');
    setContent('');
    await fetchPosts();
  };

  const handleDeletePost = async (postId: string) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('community_posts')
      .delete()
      .eq('id', postId);
    if (!error) {
      setPosts((prev) => prev.filter((p) => p.id !== postId));
    }
  };

  const handleAddComment = async (postId: string) => {
    if (!supabase || !user) return;
    const text = (commentInputs[postId] ?? '').trim();
    if (!text) return;

    const authorName =
      profile?.full_name || user.email?.split('@')[0] || 'Sahacarah Member';
    const { error } = await supabase.from('community_comments').insert({
      post_id: postId,
      user_id: user.id,
      author_name: authorName,
      content: text,
    });

    if (!error) {
      setCommentInputs((prev) => ({ ...prev, [postId]: '' }));
      await loadComments(postId);
    }
  };

  const handleDeleteComment = async (commentId: string, postId: string) => {
    if (!supabase) return;
    const { error } = await supabase
      .from('community_comments')
      .delete()
      .eq('id', commentId);
    if (!error) {
      await loadComments(postId);
    }
  };

  return (
    <div className="bg-[#FAF8F4] min-h-screen">
      <section className="bg-[#1C1A17] text-[#FAF8F4] py-14 lg:py-20 border-b border-[#2B2723]">
        <div className="max-w-[1320px] mx-auto px-5 md:px-8">
          <p className="text-xs font-medium tracking-[0.14em] text-[#B88B58] mb-2">
            Client &amp; Homeowner Forum
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF8F4]">
            Sahacarah Interior Community
          </h1>
          <p className="text-sm sm:text-base text-[#C4BCB2] mt-3 max-w-2xl">
            Ask material or layout questions, share interior planning ideas, and
            connect with fellow homeowners across Kolkata, Howrah, and Hooghly.
          </p>
        </div>
      </section>

      <div className="max-w-[1100px] mx-auto px-5 md:px-8 py-12 grid lg:grid-cols-12 gap-8 items-start">
        {/* Composer */}
        <form
          onSubmit={handleCreatePost}
          className="lg:col-span-5 bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4 lg:sticky lg:top-24"
        >
          <h2 className="font-display text-2xl font-semibold text-[#1C1A17]">
            Start a Discussion
          </h2>

          {errorMsg && (
            <div
              role="alert"
              className="rounded-md border border-[#8F2D2D]/30 bg-[#FDF3F3] px-3.5 py-2.5 text-xs text-[#8F2D2D]"
            >
              {errorMsg}
            </div>
          )}

          <div>
            <label className="block text-xs font-medium text-[#1C1A17] mb-1">
              Category
            </label>
            <select
              value={category}
              onChange={(e) =>
                setCategory(
                  e.target.value as
                    | 'Discussion'
                    | 'Design Question'
                    | 'Material Advice'
                    | 'Project Update'
                )
              }
              className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] bg-white text-sm text-[#1C1A17] focus:outline-none focus:border-[#9A7448]"
            >
              <option value="Discussion">Discussion</option>
              <option value="Design Question">Design Question</option>
              <option value="Material Advice">Material Advice</option>
              <option value="Project Update">Project Update</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1C1A17] mb-1">
              Topic Title *
            </label>
            <input
              type="text"
              required
              maxLength={120}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Acrylic vs Laminate shutters for humid Kolkata kitchens"
              className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448]"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-[#1C1A17] mb-1">
              Details *
            </label>
            <textarea
              rows={4}
              required
              maxLength={2000}
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Share your layout question, material comparison, or experience..."
              className="w-full px-3 py-2 rounded-md border border-[#D8CFC0] text-sm focus:outline-none focus:border-[#9A7448] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={posting}
            className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-sm font-medium hover:bg-[#2B2723] disabled:opacity-50"
          >
            {posting ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <Send className="w-4 h-4" />
            )}
            <span>{posting ? 'Publishing...' : 'Publish Post'}</span>
          </button>
        </form>

        {/* Feed */}
        <div className="lg:col-span-7 space-y-5">
          {loading ? (
            <div className="bg-white border border-[#E5DEC9] rounded-xl p-8 flex items-center gap-3 text-sm text-[#5B534B]">
              <Loader2 className="w-5 h-5 animate-spin text-[#9A7448]" />
              <span>Loading community discussions...</span>
            </div>
          ) : posts.length === 0 ? (
            <div className="bg-white border border-[#E5DEC9] rounded-xl p-8 text-center space-y-2">
              <h3 className="font-display text-2xl font-semibold text-[#1C1A17]">
                No Discussions Yet
              </h3>
              <p className="text-sm text-[#5B534B]">
                Be the first member to start a design or material discussion in
                the Sahacarah Interior community.
              </p>
            </div>
          ) : (
            posts.map((post) => {
              const canDelete = user?.id === post.user_id || isAdmin;
              const isOpen = expandedPostId === post.id;
              const postComments = commentsByPost[post.id] ?? [];

              return (
                <article
                  key={post.id}
                  className="bg-white border border-[#E5DEC9] rounded-xl p-6 space-y-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-xs text-[#787067]">
                        {post.category} · {post.author_name} ·{' '}
                        {new Date(post.created_at).toLocaleDateString('en-IN')}
                      </p>
                      <h3 className="font-display text-2xl font-semibold text-[#1C1A17] mt-1">
                        {post.title}
                      </h3>
                    </div>
                    {canDelete && (
                      <button
                        type="button"
                        onClick={() => handleDeletePost(post.id)}
                        aria-label="Delete post"
                        className="p-1.5 text-[#787067] hover:text-[#8F2D2D]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>

                  <p className="text-sm text-[#5B534B] whitespace-pre-wrap leading-relaxed">
                    {post.content}
                  </p>

                  <div className="pt-2 border-t border-[#F2EDE4]">
                    <button
                      type="button"
                      onClick={() => toggleComments(post.id)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A7448] hover:underline"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      {isOpen ? 'Hide Comments' : 'View & Add Comments'}
                    </button>

                    {isOpen && (
                      <div className="mt-4 space-y-3">
                        {postComments.length === 0 ? (
                          <p className="text-xs text-[#787067]">
                            No comments yet.
                          </p>
                        ) : (
                          postComments.map((c) => (
                            <div
                              key={c.id}
                              className="bg-[#FAF8F4] border border-[#F2EDE4] rounded-md p-3 flex items-start justify-between gap-2"
                            >
                              <div>
                                <p className="text-[11px] text-[#787067]">
                                  {c.author_name} ·{' '}
                                  {new Date(c.created_at).toLocaleDateString(
                                    'en-IN'
                                  )}
                                </p>
                                <p className="text-xs text-[#1C1A17] mt-1">
                                  {c.content}
                                </p>
                              </div>
                              {(user?.id === c.user_id || isAdmin) && (
                                <button
                                  type="button"
                                  onClick={() =>
                                    handleDeleteComment(c.id, post.id)
                                  }
                                  aria-label="Delete comment"
                                  className="text-[#787067] hover:text-[#8F2D2D]"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          ))
                        )}

                        <div className="flex gap-2 pt-1">
                          <input
                            type="text"
                            maxLength={500}
                            value={commentInputs[post.id] ?? ''}
                            onChange={(e) =>
                              setCommentInputs((prev) => ({
                                ...prev,
                                [post.id]: e.target.value,
                              }))
                            }
                            placeholder="Write a helpful reply..."
                            className="flex-1 px-3 py-2 rounded-md border border-[#D8CFC0] text-xs focus:outline-none focus:border-[#9A7448]"
                          />
                          <button
                            type="button"
                            onClick={() => handleAddComment(post.id)}
                            className="px-3.5 py-2 rounded-md bg-[#1C1A17] text-[#FAF8F4] text-xs font-medium"
                          >
                            Reply
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </article>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
