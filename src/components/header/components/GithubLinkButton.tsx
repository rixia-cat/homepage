import { GithubLogo } from "@phosphor-icons/react/dist/ssr";
import { githubLink } from "@/features/profile/consts/profile";

const ICONSIZE = "24px";

export default function GitHubLinkButton() {
  return (
    <a
      href={githubLink}
      aria-label="GitHub"
      className="grid size-10 place-items-center rounded-full border border-border-strong/70 text-foreground-muted transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary select-none"
      target="_blank"
      rel="noopener noreferrer"
    >
      <GithubLogo size={ICONSIZE} aria-hidden="true" />
    </a>
  );
}
