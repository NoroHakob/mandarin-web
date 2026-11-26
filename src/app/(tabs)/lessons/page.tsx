"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent, type RefObject } from "react";
import { IoFlash, IoStar, IoStarOutline } from "react-icons/io5";
import Ionicon from "@/components/Ionicon";
import StatItem from "@/components/StatItem";
import { useLessonProgress } from "@/hooks/useLessonProgress";
import { useSpeakingListeningStats } from "@/hooks/useSpeakingListeningStats";
import { COURSE_DATA, type Lesson } from "@/lib/course";
import type { WeeklyStats } from "@/lib/speakingListeningStats";

const MAX_STARS = 3;

function practiseHref(lessonId: string) {
  return `/practise?lessonId=${encodeURIComponent(lessonId)}`;
}

function CompletionStars({ count }: { count: number }) {
  const filled = Math.min(count, MAX_STARS);
  return (
    <div
      className="flex items-center"
      role="img"
      aria-label={`Completed ${count} ${count === 1 ? "time" : "times"}`}
    >
      {Array.from({ length: MAX_STARS }, (_, i) =>
        i < filled ? (
          <IoStar key={i} size={16} color="#FFD700" className="mr-[3px]" />
        ) : (
          <IoStarOutline key={i} size={16} className="mr-[3px] text-subdued" />
        ),
      )}
      {count > MAX_STARS && (
        <span className="ml-1 text-sm font-bold text-subdued">+{count - MAX_STARS}</span>
      )}
    </div>
  );
}

function LessonNode({ lesson, index, count }: { lesson: Lesson; index: number; count: number }) {
  const isMastered = count >= MAX_STARS;
  return (
    <div className={`flex min-h-20 items-center ${index % 2 === 0 ? "justify-start" : "justify-end"}`}>
      <Link
        href={practiseHref(lesson.id)}
        className={`flex w-4/5 items-center gap-4 rounded-3xl border-2 bg-white px-5 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.08)] transition-transform active:scale-[0.98] ${
          isMastered ? "border-accent" : "border-border"
        }`}
      >
        <Ionicon name={lesson.icon} size={28} className="shrink-0 text-accent" />
        <div className="min-w-0 flex-1">
          <p className="mb-1.5 text-base font-semibold text-text">{lesson.title}</p>
          <CompletionStars count={count} />
        </div>
      </Link>
    </div>
  );
}

/** Minutes spoken / listened this week; shared by the mobile header and the desktop "This week" card. */
function WeeklyStatsPair({
  stats,
  loading,
  className = "",
}: {
  stats: WeeklyStats | null;
  loading: boolean;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-4 ${className}`}>
      <StatItem
        value={loading ? "-" : Math.floor(stats?.minutesSpoken ?? 0)}
        change={Math.floor(stats?.weeklyChange.spoken ?? 0)}
        label="minutes spoken"
      />
      <div className="h-6 w-px bg-border" />
      <StatItem
        value={loading ? "-" : Math.floor(stats?.minutesListened ?? 0)}
        change={Math.floor(stats?.weeklyChange.listened ?? 0)}
        label="minutes listened"
      />
    </div>
  );
}

const chapterSectionId = (id: number) => `chapter-${id}`;

/** Tracks which chapter section is in view inside the given scroll container (desktop chapter list). */
function useActiveChapter(rootRef: RefObject<HTMLElement | null>) {
  const [activeId, setActiveId] = useState(COURSE_DATA.chapters[0]?.id);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const visible = new Set<number>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = Number((entry.target as HTMLElement).dataset.chapterId);
          if (entry.isIntersecting) visible.add(id);
          else visible.delete(id);
        }
        // The topmost chapter in the upper 40% of the scroll area wins; in gaps, keep the last one.
        const first = COURSE_DATA.chapters.find((c) => visible.has(c.id));
        if (first) setActiveId(first.id);
      },
      { root, rootMargin: "0px 0px -60% 0px" },
    );
    for (const chapter of COURSE_DATA.chapters) {
      const el = document.getElementById(chapterSectionId(chapter.id));
      if (el) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [rootRef]);

  return activeId;
}

function scrollToChapter(event: MouseEvent<HTMLAnchorElement>, id: number) {
  event.preventDefault();
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document
    .getElementById(chapterSectionId(id))
    ?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth", block: "start" });
}

export default function LessonsPage() {
  const { stats, loading } = useSpeakingListeningStats();
  const progress = useLessonProgress();
  const mainRef = useRef<HTMLElement>(null);
  const activeChapterId = useActiveChapter(mainRef);

  return (
    <div className="flex h-full flex-col lg:bg-page">
      <header className="flex shrink-0 items-center justify-between border-b border-border px-4 py-3 lg:hidden">
        <div>
          <h1 className="text-[22px] font-bold text-text">This week</h1>
          <p className="-mt-0.5 text-sm text-subdued">In reviews</p>
        </div>
        <WeeklyStatsPair stats={stats} loading={loading} />
      </header>

      <main ref={mainRef} className="min-h-0 flex-1 overflow-y-auto px-5 pt-6 pb-12 lg:p-0">
        <div className="lg:mx-auto lg:flex lg:max-w-[1120px] lg:items-start lg:gap-8 lg:px-10 lg:py-8">
          <div className="lg:min-w-0 lg:flex-1">
            {COURSE_DATA.chapters.map((chapter) => (
              <section
                key={chapter.id}
                id={chapterSectionId(chapter.id)}
                data-chapter-id={chapter.id}
                className="mb-6 lg:max-w-[720px] lg:scroll-mt-8 lg:rounded-3xl lg:bg-white lg:p-9"
                aria-labelledby={`chapter-${chapter.id}-title`}
              >
                <div className="mb-6">
                  <p className="text-sm font-bold text-[#8e8e93] uppercase">Chapter {chapter.id}</p>
                  <h2
                    id={`chapter-${chapter.id}-title`}
                    className="mt-1 text-[32px] leading-8 font-bold text-text"
                  >
                    {chapter.title}
                  </h2>
                </div>

                <div className="flex flex-col gap-5">
                  {chapter.lessons.map((lesson, index) => (
                    <LessonNode
                      key={lesson.id}
                      lesson={lesson}
                      index={index}
                      count={progress[lesson.id] || 0}
                    />
                  ))}
                </div>

                {chapter.review && (
                  <div className="my-6 flex justify-center lg:mb-0">
                    <Link
                      href={practiseHref(chapter.review.id)}
                      className="flex items-center justify-center gap-2 rounded-3xl bg-accent px-6 py-3 text-base font-bold text-white shadow-[0_4px_5px_rgba(0,0,0,0.2)] transition-transform active:scale-[0.98]"
                    >
                      <IoFlash size={20} aria-hidden />
                      Review &apos;{chapter.title}&apos;
                    </Link>
                  </div>
                )}
              </section>
            ))}
          </div>

          {/* Desktop-only right column; sticks inside the scrolling <main>. */}
          <aside className="sticky hidden lg:top-8 w-[320px] shrink-0 flex-col gap-6 lg:flex">
            <section aria-labelledby="this-week-title" className="rounded-3xl bg-white p-5">
              <h2 id="this-week-title" className="text-[22px] font-bold text-text">
                This week
              </h2>
              <p className="-mt-0.5 text-sm text-subdued">In reviews</p>
              <WeeklyStatsPair stats={stats} loading={loading} className="mt-4 justify-center" />
            </section>

            <nav aria-labelledby="chapters-title" className="rounded-3xl bg-white p-5">
              <h2 id="chapters-title" className="mb-3 text-lg font-bold text-text">
                Chapters
              </h2>
              <ul className="flex flex-col gap-1">
                {COURSE_DATA.chapters.map((chapter) => {
                  const active = chapter.id === activeChapterId;
                  return (
                    <li key={chapter.id}>
                      <a
                        href={`#${chapterSectionId(chapter.id)}`}
                        onClick={(e) => scrollToChapter(e, chapter.id)}
                        aria-current={active ? "location" : undefined}
                        className={`flex min-h-11 items-center gap-3 rounded-xl px-3 text-[15px] transition-colors ${
                          active
                            ? "bg-accent/10 font-bold text-[#c23800]"
                            : "font-medium text-text hover:bg-black/[0.04]"
                        }`}
                      >
                        <span className="w-5 shrink-0 text-center tabular-nums">{chapter.id}</span>
                        <span className="min-w-0 truncate">{chapter.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>
          </aside>
        </div>
      </main>
    </div>
  );
}
