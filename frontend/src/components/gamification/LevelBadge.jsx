export default function LevelBadge({ level = 1, size = 'md', className = '' }) {
  const sizes = {
    sm: 'h-6 w-6 text-[10px]',
    md: 'h-7 w-7 text-xs',
    lg: 'h-8 w-8 text-sm',
  };

  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-gradient-primary font-bold text-white shadow-md ${sizes[size]} ${className}`}
    >
      {level}
    </span>
  );
}
