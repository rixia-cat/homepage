import { CheckCircle, CircleHalf, CircleNotch, type Icon, MoonStars, Question, Sun } from "@phosphor-icons/react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useEffect, useState } from "react";

const THEME_STORAGE_KEY = "theme";
const DARK_MEDIA_QUERY = "(prefers-color-scheme: dark)";
const ICON_SIZE = 24;

type ThemeMode = "light" | "dark" | "system";

const dropdownModes: ThemeMode[] = ["light", "dark", "system"];

function readStoredMode(): ThemeMode {
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "light" || stored === "dark" ? stored : "system";
}

function prefersDark() {
  return window.matchMedia(DARK_MEDIA_QUERY).matches;
}

function applyMode(mode: ThemeMode) {
  const isDark = mode === "dark" || (mode === "system" && prefersDark());
  document.documentElement.classList.toggle("dark", isDark);
}

export default function ThemeMenu() {
  const [mode, setMode] = useState<ThemeMode | null>(null);
  const [systemIsDark, setSystemIsDark] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(DARK_MEDIA_QUERY);
    const sync = () => {
      setSystemIsDark(media.matches);
      setMode(readStoredMode());
      applyMode(readStoredMode());
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  const selectMode = (nextMode: ThemeMode) => {
    window.localStorage.setItem(THEME_STORAGE_KEY, nextMode);
    setSystemIsDark(prefersDark());
    setMode(nextMode);
    applyMode(nextMode);
  };

  let triggerIcon: Icon = CircleNotch;
  let triggerClassName = "animate-spin opacity-20";

  if (mode === "light") {
    triggerIcon = Sun;
    triggerClassName = "";
  } else if (mode === "dark") {
    triggerIcon = MoonStars;
    triggerClassName = "";
  } else if (mode === "system") {
    triggerIcon = systemIsDark ? MoonStars : Sun;
    triggerClassName = "";
  } else if (mode !== null) {
    triggerIcon = Question;
    triggerClassName = "";
  }

  const TriggerIcon = triggerIcon;

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <button
          className="border-border-strong/70 text-foreground-muted hover:border-primary/40 hover:bg-primary-soft hover:text-primary grid size-10 place-items-center rounded-full border transition-colors select-none"
          aria-label="画面テーマを変更"
          type="button"
        >
          <TriggerIcon size={ICON_SIZE} className={triggerClassName} />
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-header-popup border-border bg-surface-raised shadow-overlay mx-2 w-44 rounded-xl border p-1.5"
          sideOffset={2}
        >
          <DropdownMenu.Label className="text-foreground-subtle px-3 pt-1.5 pb-2 text-xs font-medium select-none">
            テーマ設定
          </DropdownMenu.Label>
          <DropdownMenu.RadioGroup
            value={mode ?? undefined}
            onValueChange={(value) => selectMode(value as ThemeMode)}
            className="flex flex-col gap-1.5"
          >
            {dropdownModes.map((dropdownMode) => {
              const itemIcon = dropdownMode === "light" ? Sun : dropdownMode === "dark" ? MoonStars : CircleHalf;
              const itemLabel = dropdownMode === "light" ? "ライト" : dropdownMode === "dark" ? "ダーク" : "システム";
              const ItemIcon = itemIcon;
              return (
                <DropdownMenu.RadioItem
                  value={dropdownMode}
                  key={dropdownMode}
                  className="radix-state-checked:bg-primary-soft text-foreground hover:bg-primary-soft focus:bg-primary-soft flex min-h-9 w-full cursor-pointer items-center justify-start rounded-lg px-3 text-sm font-medium focus:outline-none focus-visible:outline-none"
                >
                  <ItemIcon size={20} className="mr-2" /> {itemLabel}
                  <DropdownMenu.ItemIndicator className="ml-auto">
                    <CheckCircle size={20} />
                  </DropdownMenu.ItemIndicator>
                </DropdownMenu.RadioItem>
              );
            })}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
