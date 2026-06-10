import { useLocation, Link } from 'react-router-dom';
import { Bell, MoreHorizontal, Menu } from 'lucide-react';
import { getPageTitle } from '../../config/navConfig';

export default function MobileHeader({ inviteCount = 0, onOpenMore, onOpenSidebar }) {
  const { pathname } = useLocation();
  const title = getPageTitle(pathname, 'mobile');

  return (
    <header className="mobile-header flex flex-shrink-0 items-center justify-between gap-2 px-3 md:hidden">
      <div className="flex min-w-0 items-center gap-2">
        <button
          type="button"
          onClick={onOpenSidebar}
          aria-label="Open navigation menu"
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-canvas hover:text-ink touch-manipulation"
        >
          <Menu size={22} />
        </button>
        <h1 className="truncate text-base font-semibold text-ink">{title}</h1>
      </div>

      <div className="flex flex-shrink-0 items-center gap-0.5">
        <Link
          to="/invites"
          aria-label={`Invitations${inviteCount ? `, ${inviteCount} pending` : ''}`}
          className="relative flex h-11 w-11 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-canvas hover:text-ink touch-manipulation"
        >
          <Bell size={20} />
          {inviteCount > 0 && (
            <span className="absolute right-2 top-2 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-danger px-1 text-[10px] font-bold text-white">
              {inviteCount > 9 ? '9+' : inviteCount}
            </span>
          )}
        </Link>
        <button
          type="button"
          onClick={onOpenMore}
          aria-label="More options"
          className="flex h-11 w-11 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-canvas hover:text-ink touch-manipulation"
        >
          <MoreHorizontal size={20} />
        </button>
      </div>
    </header>
  );
}
