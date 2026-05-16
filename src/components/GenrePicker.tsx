import { useState } from "react";
import { getGenres, Genre } from "@/lib/tmdb";
import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { usePreferences } from "@/hooks/usePreferences";
import { Sparkles } from "lucide-react";

export function GenrePicker({ onSave }: { onSave?: (ids: number[]) => void }) {
  const { savePreferences } = usePreferences();
  const [selected, setSelected] = useState<number[]>([]);
  const { data: genres = [] } = useQuery({ queryKey: ["genres"], queryFn: getGenres });

  const toggle = (id: number) =>
    setSelected((prev) => (prev.includes(id) ? prev.filter((g) => g !== id) : [...prev, id]));

  const handleSave = () => {
    if (selected.length > 0) {
      if (onSave) onSave(selected);
      else savePreferences(selected);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 backdrop-blur-md animate-fade-in">
      <div className="max-w-lg w-full mx-4 p-8 rounded-xl bg-card border border-border">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-primary" />
          <h2 className="text-2xl font-display tracking-wider">Pick Your Genres</h2>
        </div>
        <p className="text-muted-foreground text-sm mb-6">Select genres you love to get personalized recommendations.</p>
        <div className="flex flex-wrap gap-2 mb-6">
          {genres.map((g: Genre) => (
            <button
              key={g.id}
              onClick={() => toggle(g.id)}
              className={`px-3 py-1.5 rounded-full text-sm transition-colors border ${
                selected.includes(g.id)
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-secondary text-secondary-foreground border-border hover:bg-surface-hover"
              }`}
            >
              {g.name}
            </button>
          ))}
        </div>
        <Button onClick={handleSave} disabled={selected.length === 0} className="w-full">
          Get Recommendations ({selected.length} selected)
        </Button>
      </div>
    </div>
  );
}
