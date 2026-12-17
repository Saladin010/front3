import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { EditorialLink } from '@/components/ui';
import { FRAMER_SPRING_SNAPPY, HOVER_DELTAS } from '@/motion';

const NAV_LINKS = [
  { label: 'Programs', href: '#programs' },
  { label: 'About', href: '#our-impact' },
  { label: 'Events', href: '#events' },
  { label: 'Contact', href: '#contact' },
] as const;

/**
 * Exact Feminist wordmark SVG extracted from _reference/structure.json navigation.
 */
function FeministLogoSvg({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 116 24"
      preserveAspectRatio="xMidYMid meet"
      className={className}
      aria-label="Feminist"
      role="img"
    >
      <path
        d="M0.679941 21.6957C0.278158 21.6957 0 21.5436 0 21.2697V21.1784C0 20.509 1.17444 20.3568 1.17444 19.1701V2.61687C1.17444 1.39972 0 1.27801 0 0.608577V0.51729C0 0.243431 0.247251 0.0912869 0.618128 0.0912869H14.1242C14.6805 0.0912869 14.8969 0.365146 14.9896 0.882436L15.7314 4.16874C15.8241 4.62517 15.5768 4.8686 15.206 4.8686H15.0823C13.8461 4.8686 12.9498 1.64315 11.1572 1.64315H5.99584C5.37772 1.64315 4.94503 1.94744 4.94503 2.76902V10.8022H9.79733C10.9718 10.8022 11.2808 8.79391 11.9917 8.79391H12.208C12.4862 8.79391 12.6716 9.00692 12.6716 9.37206V13.6929C12.6716 14.0277 12.4862 14.2711 12.208 14.2711H11.9917C11.2808 14.2711 10.9718 12.3541 9.79733 12.3541H4.94503V19.1701C4.94503 20.3568 6.21219 20.509 6.21219 21.1784V21.2697C6.21219 21.5436 5.93403 21.6957 5.53225 21.6957H0.679941Z"
        fill="#760533"
      />
      <path
        d="M27.6726 17.2227C28.0126 16.7967 28.7234 16.9184 28.6616 17.527C28.3834 19.3223 26.4981 22 22.6348 22C18.0916 22 14.9391 18.8963 14.9391 14.2711C14.9391 9.82849 18.1843 6.81604 22.4185 6.78562C25.6637 6.75519 28.1053 8.21577 28.1053 10.9239C28.1053 13.1757 26.0036 14.758 23.1293 15.3665C21.4604 15.7317 19.946 15.6404 18.6479 15.5187C19.4206 17.8921 21.1822 19.444 23.5929 19.444C25.6637 19.444 27.0545 18.4398 27.6726 17.2227ZM21.8931 8.00277C19.6987 8.00277 18.2461 10.0719 18.2461 12.7192C18.2461 13.2365 18.277 13.7234 18.3389 14.1798C19.5751 14.2711 21.2132 14.2407 22.4494 13.9972C23.7166 13.7234 24.6747 13.0235 24.6438 10.9239C24.6129 9.34163 23.5311 8.00277 21.8931 8.00277Z"
        fill="#760533"
      />
      <path
        d="M55.088 19.1397C55.1498 20.3568 56.2007 20.509 56.2007 21.1784V21.3001C56.2007 21.574 55.9225 21.7261 55.5516 21.7261H51.0084C50.6066 21.7261 50.3593 21.574 50.3593 21.3001V21.1784C50.3593 20.509 51.5029 20.3568 51.4411 19.1701L51.132 13.4191C50.9466 9.64592 49.803 8.2462 47.8559 8.2462C46.1561 8.2462 44.858 9.76764 44.7653 11.8368C44.858 12.2932 44.8889 12.7801 44.8889 13.2974V19.1701C44.8889 20.3568 45.9706 20.509 45.9706 21.1784V21.3001C45.9706 21.574 45.7234 21.7261 45.3216 21.7261H40.8402C40.4384 21.7261 40.1602 21.574 40.1602 21.3001V21.1784C40.1602 20.509 41.242 20.3568 41.242 19.1701V13.0844C41.242 9.98064 39.8512 8.2462 37.9968 8.2462C36.0806 8.2462 34.8443 9.82849 34.7516 11.8672L34.7825 19.1701C34.7825 20.3568 36.0188 20.509 36.0188 21.1784V21.3001C36.0188 21.574 35.7715 21.7261 35.3697 21.7261H30.5792C30.1775 21.7261 29.8993 21.574 29.8993 21.3001V21.1784C29.8993 20.509 31.1356 20.3568 31.1356 19.1701V11.0152C31.1356 9.73721 29.7757 9.64592 29.7757 8.97649V8.8852C29.7757 8.64177 29.992 8.48963 30.332 8.33748L33.4844 6.90733C34.1335 6.57262 34.4735 6.93776 34.4735 7.45505V9.25035C35.3697 7.75934 36.9769 6.78562 38.8931 6.78562C41.1183 6.78562 43.0654 7.85062 44.1163 9.79806C44.9198 7.88105 46.7742 6.78562 48.9377 6.78562C51.9047 6.78562 54.3772 8.52006 54.7172 13.5104L55.088 19.1397Z"
        fill="#760533"
      />
      <path
        d="M60.3182 4.56432C58.7729 4.56432 57.753 3.62102 57.753 2.28216C57.753 0.973721 58.7729 0 60.3182 0C61.8326 0 62.8216 0.973721 62.8216 2.28216C62.8216 3.62102 61.8326 4.56432 60.3182 4.56432ZM58.0311 21.6957C57.6294 21.6957 57.3821 21.5131 57.3821 21.2393V21.1176C57.3821 20.4481 58.5256 20.3264 58.5256 19.1397V11.1674C58.5256 9.91978 57.3821 9.61549 57.3821 9.06777V8.97649C57.3821 8.73306 57.5984 8.61134 57.9384 8.42877L61.0291 6.90733C61.7399 6.57262 62.1417 6.93776 62.1417 7.42462V19.1397C62.1417 20.3264 63.4089 20.4481 63.4089 21.1176V21.2393C63.4089 21.5131 63.1307 21.6957 62.7289 21.6957H58.0311Z"
        fill="#760533"
      />
      <path
        d="M80.2111 19.1397C80.2729 20.3568 81.3237 20.4786 81.3237 21.148V21.2697C81.3237 21.5436 81.0456 21.7261 80.6438 21.7261H76.1314C75.6987 21.7261 75.4515 21.5436 75.4515 21.2697V21.148C75.4515 20.4786 76.6259 20.3568 76.5641 19.1397L76.2551 13.2669C76.1005 9.79806 74.8952 8.2462 73.0099 8.2462C71.0319 8.2462 69.7647 9.82849 69.7647 12.0194V19.1701C69.7647 20.3568 71.0319 20.4786 71.0319 21.148V21.2697C71.0319 21.5436 70.7846 21.7261 70.3519 21.7261H65.5614C65.1597 21.7261 64.9124 21.5436 64.9124 21.2697V21.148C64.9124 20.4786 66.1487 20.3568 66.1487 19.1701V11.0152C66.1487 9.67635 64.7579 9.64592 64.7579 8.97649V8.8852C64.7579 8.64177 64.9742 8.48963 65.3142 8.33748L68.3121 6.90733C68.9612 6.57262 69.2702 6.93776 69.2702 7.45505V9.43292C70.1356 7.78977 71.8354 6.78562 73.968 6.78562C76.8732 6.78562 79.5311 8.61134 79.8402 13.3887L80.2111 19.1397Z"
        fill="#760533"
      />
      <path
        d="M85.4309 4.56432C83.8856 4.56432 82.8657 3.62102 82.8657 2.28216C82.8657 0.973721 83.8856 0 85.4309 0C86.9453 0 87.9343 0.973721 87.9343 2.28216C87.9343 3.62102 86.9453 4.56432 85.4309 4.56432ZM83.1438 21.6957C82.742 21.6957 82.4948 21.5131 82.4948 21.2393V21.1176C82.4948 20.4481 83.6383 20.3264 83.6383 19.1397V11.1674C83.6383 9.91978 82.4948 9.61549 82.4948 9.06777V8.97649C82.4948 8.73306 82.7111 8.61134 83.0511 8.42877L86.1417 6.90733C86.8526 6.57262 87.2544 6.93776 87.2544 7.42462V19.1397C87.2544 20.3264 88.5215 20.4481 88.5215 21.1176V21.2393C88.5215 21.5131 88.2434 21.6957 87.8416 21.6957H83.1438Z"
        fill="#760533"
      />
      <path
        d="M96.2064 21.9696C92.1576 21.9696 89.7469 20.1438 89.7469 18.4703C89.7469 17.527 90.396 17.0705 91.2922 17.0705C93.6102 17.0705 92.5903 20.935 96.2064 20.935C97.8444 20.935 99.0498 20.1438 99.0498 18.592C99.0498 14.4841 90.056 17.1923 90.056 11.1065C90.056 8.64177 92.5594 6.78562 96.1136 6.78562C99.9769 6.78562 102.295 8.64177 102.295 10.4066C102.295 11.1674 101.677 11.7151 100.873 11.7151C98.7098 11.7151 99.5443 7.88105 96.2991 7.88105C94.7847 7.88105 93.7029 8.91563 93.7029 10.2241C93.7029 14.3624 102.697 11.7151 102.697 17.74C102.697 20.1134 100.193 21.9696 96.2064 21.9696Z"
        fill="#760533"
      />
      <path
        d="M109.642 22C107.046 22 105.315 20.3568 105.315 17.0705V8.58091H103.554C103.245 8.58091 103.028 8.36791 103.028 8.06362V7.63762C103.028 7.30291 103.214 7.0899 103.554 7.0899H104.512C106.119 7.0899 107.077 5.90318 107.324 4.13831C107.386 3.71231 107.633 3.46888 107.942 3.46888H108.406C108.808 3.46888 108.993 3.71231 108.993 4.13831L109.024 7.0899H112.918C113.227 7.0899 113.475 7.33333 113.475 7.63762V8.06362C113.475 8.36791 113.227 8.58091 112.918 8.58091H109.024V17.101C109.024 18.5615 109.766 19.3527 110.786 19.3527C112.084 19.3527 112.795 18.6528 112.98 17.7704C113.258 17.2835 114 17.3748 114 17.9225C114 19.9613 112.424 22 109.642 22Z"
        fill="#760533"
      />
    </svg>
  );
}

/**
 * 4-square / 4-diamond menu toggle glyph matching Desktop/Closed and Mobile/Closed
 * with Framer's -45deg hover rotation delta.
 */
function FourDiamondMenuIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="currentColor" aria-hidden="true">
      <path d="M1 1H8V5.5L5.5 8H1V1Z" />
      <path d="M10 1H17V8H12.5L10 5.5V1Z" />
      <path d="M1 10H5.5L8 12.5V17H1V10Z" />
      <path d="M12.5 10H17V17H10V12.5L12.5 10Z" />
    </svg>
  );
}

/**
 * Fixed top-centered navigation bar matching _reference/structure.json (398x60 desktop, 285x49 mobile)
 * with expandable dropdown menu and -45deg icon rotation hover delta from _reference/motion.json.
 */
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const navRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    }

    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const targetRotation =
    isOpen || isHovered ? HOVER_DELTAS.navMenuIconRotateDeg : 0;

  return (
    <header
      ref={navRef}
      className="fixed left-1/2 top-0 z-50 w-[285px] -translate-x-1/2 bg-cream-warm md:w-[398px]"
    >
      <div className="flex h-[49px] w-full items-center justify-between px-4 md:h-[60px] md:px-5">
        <a
          href="#top"
          className="inline-flex items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
          aria-label="Feminist home"
          onClick={() => setIsOpen(false)}
        >
          <FeministLogoSvg className="h-[19px] w-[96px] md:h-[24px] md:w-[116px]" />
        </a>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          aria-expanded={isOpen}
          aria-controls="primary-nav-drawer"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-8 w-8 items-center justify-center text-maroon focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-maroon"
        >
          <motion.span
            className="inline-flex items-center justify-center"
            initial={false}
            animate={{ rotate: targetRotation }}
            transition={FRAMER_SPRING_SNAPPY}
          >
            <span className="inline-flex rotate-45 items-center justify-center md:rotate-0">
              <FourDiamondMenuIcon />
            </span>
          </motion.span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.nav
            id="primary-nav-drawer"
            aria-label="Primary navigation"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={FRAMER_SPRING_SNAPPY}
            className="overflow-hidden border-t border-maroon/15 bg-cream-warm"
          >
            <ul className="flex flex-col gap-3 px-5 py-5">
              {NAV_LINKS.map((item) => (
                <li key={item.label}>
                  <EditorialLink
                    href={item.href}
                    variant="nav"
                    className="block py-1"
                    onClick={() => setIsOpen(false)}
                  >
                    {item.label}
                  </EditorialLink>
                </li>
              ))}
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
