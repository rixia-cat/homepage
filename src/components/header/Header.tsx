import SiteLogoLink from "../logo/SiteLogoLink";
import GitHubLinkButton from "./components/GithubLinkButton";
import LeadingPageLinks from "./components/LeadingPageLinks";
import { ThemeSettingButton } from "./components/ThemeSettingButton";
import ToggleDrawerButton from "./components/ToggleDrawerButton";

export const Header = () => {
  return (
    <header className="sticky top-0 left-0 z-header flex h-14 w-full border-border border-b bg-header/90 backdrop-blur-sm">
      <div className="mx-auto flex h-full w-full max-w-5xl items-center justify-between px-4">
        <ToggleDrawerButton />
        <SiteLogoLink />
        <nav aria-label="メインナビゲーション" className="ml-12 hidden md:flex">
          <LeadingPageLinks />
        </nav>
        <div className="mx-auto" />
        <div className="flex gap-x-2">
          <GitHubLinkButton />
          <ThemeSettingButton />
        </div>
      </div>
    </header>
  );
};
