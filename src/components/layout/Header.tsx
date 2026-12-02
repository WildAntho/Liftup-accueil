import { ctaLabels } from "@/content/site";
import { LOGIN_URL, SIGNUP_URL } from "@/lib/urls";
import { ButtonLink } from "../ui/ButtonLink";
import { GlowButtonLink } from "../ui/GlowButtonLink";
import { DesktopNav } from "./DesktopNav";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { HeaderShell } from "./HeaderShell";
import { NavGlass } from "./NavGlass";

/** Barre de navigation flottante, en forme de pilule. */
export function Header() {
  return (
    <HeaderShell>
      <div className="relative mx-auto flex h-20 w-full max-w-7xl items-center justify-between gap-4 rounded-full px-5 transition-[max-width,padding] duration-500 ease-out sm:pl-9 group-data-[scrolled=true]/nav:max-w-6xl sm:group-data-[scrolled=true]/nav:pl-7">
        {/* Fond « liquid glass » : invisible en haut de page, il apparaît au défilement. */}
        <NavGlass />
        <Logo />
        <nav aria-label="Navigation principale" className="hidden lg:block">
          <DesktopNav />
        </nav>
        <div className="flex items-center gap-1">
          <div className="hidden items-center gap-3 transition-[gap] duration-500 ease-out sm:flex group-data-[scrolled=true]/nav:gap-1">
            <ButtonLink href={LOGIN_URL} variant="subtle" size="md" className="lg:min-h-13 lg:px-6">
              {ctaLabels.login}
            </ButtonLink>
            <GlowButtonLink href={SIGNUP_URL} className="lg:min-h-13 lg:px-6">
              {ctaLabels.signup}
            </GlowButtonLink>
          </div>
          <MobileMenu />
        </div>
      </div>
    </HeaderShell>
  );
}
