"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import LessonContent from "@/components/lesson/LessonContent";
import VocabularyIntroScreen from "@/components/lesson/VocabularyIntroScreen";
import { findLesson, type Lesson } from "@/lib/course";

export default function PractiseContent() {
  const router = useRouter();
  const lessonId = useSearchParams().get("lessonId");
  const lesson = lessonId ? findLesson(lessonId) : undefined;
  const isPlayable = !!lesson && lesson.questions.length > 0;

  useEffect(() => {
    if (!isPlayable) router.replace("/lessons");
  }, [isPlayable, router]);

  if (!isPlayable) return null;

  // Keyed by lesson so switching lessons via the URL restarts the whole flow.
  return <PractiseSession key={lesson.id} lesson={lesson} />;
}

function PractiseSession({ lesson }: { lesson: Lesson }) {
  const [isStudyingVocabulary, setIsStudyingVocabulary] = useState(true);
  const startLesson = useCallback(() => setIsStudyingVocabulary(false), []);

  return (
    <div className="absolute inset-0 flex flex-col bg-white lg:items-center lg:justify-center lg:bg-page lg:p-8">
      {/* Below lg this is a plain full-height column (same as the old direct child); at lg+ it's a
          centered card. `relative` keeps the feedback overlay and other absolute layers inside it. */}
      <div className="relative flex min-h-0 flex-1 flex-col lg:h-[min(900px,100%)] lg:w-full lg:max-w-[640px] lg:flex-none lg:overflow-hidden lg:rounded-3xl lg:bg-white lg:shadow-[0_2px_8px_rgba(0,0,0,0.08)]">
        {isStudyingVocabulary ? (
          <VocabularyIntroScreen questions={lesson.questions} onStartLesson={startLesson} />
        ) : (
          <LessonContent questions={lesson.questions} lessonId={lesson.id} />
        )}
      </div>
    </div>
  );
}
