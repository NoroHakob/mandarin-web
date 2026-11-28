import { IoVolumeHighOutline } from "react-icons/io5";
import type { PhrasebookEntry } from "@/lib/course";

/** One phrasebook entry with a play/stop toggle (scenario sheet and desktop chat sidebar). */
export default function PhrasebookRow({
  entry,
  playing,
  onToggle,
}: {
  entry: PhrasebookEntry;
  playing: boolean;
  onToggle: () => void;
}) {
  return (
    <li className="flex items-start gap-3 rounded-xl border border-border p-4">
      <div className="min-w-0 flex-1">
        <p lang="zh-CN" className="mb-1 text-xl font-semibold text-text">
          {entry.hanzi}
        </p>
        <p className="text-subdued">{entry.pinyin}</p>
        <p className="text-subdued">{entry.english}</p>
      </div>
      <button
        type="button"
        onClick={onToggle}
        aria-label={playing ? `Stop playing ${entry.hanzi}` : `Play ${entry.hanzi}`}
        aria-pressed={playing}
        className={`flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors ${
          playing ? "bg-accent text-white" : "bg-accent/10 text-accent hover:bg-accent/20"
        }`}
      >
        <IoVolumeHighOutline size={20} aria-hidden />
      </button>
    </li>
  );
}
