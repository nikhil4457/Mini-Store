import { useRef, useState } from "react";
import { Music } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import lofiAudio from "@/assets/lofi.mp3";

export default function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  async function toggle() {
    const audio = audioRef.current;
    if (!audio) return;

    if (playing) {
      audio.pause();
      return;
    }

    try {
      audio.volume = 0.4; // soft background level
      await audio.play();
    } catch {
      toast.error("Couldn't play the music.");
    }
  }

  return (
    <>
      <Button
        variant="ghost"
        size="lg"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause lofi music" : "Play lofi music"}
        title={playing ? "Pause music" : "Play lofi music"}
        className={cn(
          // floats in the same spot on every page, above other content
          "fixed bottom-10 right-10 z-50 rounded-full aspect-square  h-16 w-16 card-hover-big",
          "border-2 border-transparent hover:border-foreground bg-gray-500 hover:bg-gray-500 dark:bg-gray-500 dark:hover:bg-gray-500 not-hover:bg-linear-to-br not-hover:from-gray-950/65  not-hover:via-gray-900/65 not-hover:to-gray-500/65 hover:cursor-pointer ",
        )}
      >
        <Music
          className={cn(
            "h-20 w-20 text-primary",
            playing && "animate-[spin_3s_linear_infinite] ",
          )}
        />
      </Button>

      {/* preload="none": nothing downloads until the first click */}
      <audio
        ref={audioRef}
        src={lofiAudio}
        loop
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onError={() => setPlaying(false)}
      />
    </>
  );
}
