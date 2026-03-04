interface UserSearchInputProps {
  value: string;
  onChange: (value: string) => void;
}

export function UserSearchInput({ value, onChange }: UserSearchInputProps) {
  return (
    <div className="w-full sm:max-w-sm">
      <label htmlFor="user-search" className="sr-only">
        Search users by name
      </label>
      <input
        id="user-search"
        type="text"
        placeholder="Search by name..."
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-lg border border-zinc-300 bg-white px-4 py-2 text-sm text-zinc-900 placeholder-zinc-400 transition-colors focus:border-zinc-500 focus:outline-none focus:ring-2 focus:ring-zinc-500/20 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-100 dark:placeholder-zinc-500 dark:focus:border-zinc-400"
      />
    </div>
  );
}
