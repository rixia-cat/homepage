import SiteLogoLink from "../logo/SiteLogoLink";

export default function Footer() {
  return (
    <footer id="footer" className="mt-16 flex w-full border-border/70 border-t bg-footer">
      <div className="mx-auto flex h-16 w-full max-w-5xl items-center justify-between px-4 md:px-6">
        <SiteLogoLink />
        <p className="text-end text-foreground-muted text-xs">© rixia. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
