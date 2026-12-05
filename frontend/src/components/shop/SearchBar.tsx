import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

interface SearchBarProps {
  value: string; // what the URL currently says
  onChange: (value: string) => void;
}

export default function SearchBar({ value, onChange }: SearchBarProps) {
  const [text, setText] = useState(value);

  // URL changed from outside (e.g. "Clear filters"): update the box
  useEffect(() => setText(value), [value]);

  // Push to the URL only after 400ms without typing
  useEffect(() => {
    if (text === value) return;
    const timer = setTimeout(() => onChange(text), 400);
    return () => clearTimeout(timer);
  }, [text, value, onChange]);

  return (
    <div className="relative flex-1">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        placeholder="Search products..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        className="pl-9"
        aria-label="Search products"
      />
    </div>
  );
}
