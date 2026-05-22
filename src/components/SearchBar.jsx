import { Search } from 'lucide-react';

export default function SearchBar({ value, onChange, placeholder = 'Search designs, tutors, or courses' }) {
  return (
    <div className="w-full max-w-4xl rounded-[2rem] border border-cardBorder bg-card/80 p-3 shadow-[0_0_30px_rgba(0,0,0,0.25)]">
      <label className="sr-only">Search</label>
      <div className="flex items-center gap-3">
        <Search className="w-5 h-5 text-primary" />
        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full bg-transparent text-white placeholder:text-textMuted outline-none border-none px-2 py-3"
        />
      </div>
    </div>
  );
}
