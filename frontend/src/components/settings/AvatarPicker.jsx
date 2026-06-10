import { Palette } from 'lucide-react';

const AVATAR_STYLES = [
  'avataaars', 'bottts', 'identicon', 'personas', 'pixel-art', 'adventurer', 'lorelei',
];

export default function AvatarPicker({ email, activeStyle, onSelect }) {
  return (
    <div>
      <p className="mb-2 flex items-center gap-1.5 text-xs font-medium text-ink-secondary">
        <Palette size={12} /> Avatar style
      </p>
      <div className="flex flex-wrap gap-2">
        {AVATAR_STYLES.map((style) => (
          <button
            key={style}
            type="button"
            onClick={() => onSelect(style)}
            className={`relative h-11 w-11 overflow-hidden rounded-xl border-2 transition-all touch-manipulation
              ${activeStyle === style
                ? 'border-brand-500 ring-2 ring-brand-200 shadow-sm'
                : 'border-line hover:border-brand-300'}`}
            aria-label={`Avatar style ${style}`}
            aria-pressed={activeStyle === style}
          >
            <img
              src={`https://api.dicebear.com/7.x/${style}/svg?seed=${email}`}
              alt=""
              className="h-full w-full bg-canvas object-cover"
            />
          </button>
        ))}
      </div>
    </div>
  );
}

export { AVATAR_STYLES };
