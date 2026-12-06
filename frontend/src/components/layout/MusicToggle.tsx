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
        size="icon"
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? "Pause lofi music" : "Play lofi music"}
        title={playing ? "Pause music" : "Play lofi music"}
      >
        <Music
          className={cn("h-5 w-5", playing && "animate-pulse text-primary")}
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
