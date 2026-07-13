"use client";
import { CheckCircle, CircleHalf, CircleNotch, type Icon, MoonStars, Question, Sun } from "@phosphor-icons/react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { useTheme } from "next-themes";
import { useEffect, useMemo, useState } from "react";

enum ThemeMode {
  Light = "light",
  Dark = "dark",
  System = "system",
}
type ButtonData = {
  iconElm: Icon;
  label: string;
  className?: string;
};
type DropdownData = {
  mode: ThemeMode;
  iconElm: Icon;
  label: string;
};
const dropdownItemEntries = [ThemeMode.Light, ThemeMode.Dark, ThemeMode.System];

const ICONSIZE = 24;

export const ThemeSettingButton = () => {
  const [mounted, setMounted] = useState(false);
  const [systemTheme, setSystemTheme] = useState<ThemeMode>(ThemeMode.Light);
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    setMounted(true);
    setSystemTheme(window.matchMedia("(prefers-color-scheme: dark)").matches ? ThemeMode.Dark : ThemeMode.Light);
  }, []);

  const buttonData: ButtonData = useMemo(() => {
    if (!mounted) {
      return {
        iconElm: CircleNotch,
        label: "Loading...",
        className: "animate-spin opacity-20",
      };
    }
    switch (theme) {
      case ThemeMode.Light:
        return {
          iconElm: Sun,
          label: "ライト",
        };
      case ThemeMode.Dark:
        return {
          iconElm: MoonStars,
          label: "ダーク",
        };
      case ThemeMode.System: {
        const iconElm = systemTheme === ThemeMode.Dark ? MoonStars : Sun;
        return {
          iconElm: iconElm,
          label: "システム",
        };
      }
      default:
        return {
          iconElm: Question,
          label: "Unknown",
        };
    }
  }, [theme, mounted, systemTheme]);

  /* ドロップダウンメニュー */
  const dropdownData: DropdownData[] = dropdownItemEntries.map((item) => {
    switch (item) {
      case ThemeMode.Light:
        return {
          mode: ThemeMode.Light,
          iconElm: Sun,
          label: "ライト",
        };
      case ThemeMode.Dark:
        return {
          mode: ThemeMode.Dark,
          iconElm: MoonStars,
          label: "ダーク",
        };
      case ThemeMode.System:
        return {
          mode: ThemeMode.System,
          iconElm: CircleHalf,
          label: "システム",
        };
      default:
        return {
          mode: ThemeMode.System,
          iconElm: Question,
          label: "Unknown",
        };
    }
  });

  return (
    <DropdownMenu.Root>
      <DropdownMenu.Trigger asChild>
        <button
          className="grid size-10 place-items-center rounded-full border border-border-strong/70 text-foreground-muted transition-colors hover:border-primary/40 hover:bg-primary-soft hover:text-primary select-none"
          aria-label="画面テーマを変更"
          type="button"
        >
          {<buttonData.iconElm size={ICONSIZE} className={buttonData.className} />}
        </button>
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          className="z-header-popup mx-2 w-44 rounded-xl border border-border bg-surface-raised shadow-overlay p-1.5"
          sideOffset={2}
        >
          <DropdownMenu.Label className="px-3 pb-2 pt-1.5 text-xs font-medium text-foreground-subtle select-none">
            テーマ設定
          </DropdownMenu.Label>
          <DropdownMenu.RadioGroup value={theme} onValueChange={setTheme} className="flex flex-col gap-1.5">
            {dropdownData.map((data) => (
              <DropdownMenu.RadioItem
                value={data.mode}
                key={data.mode}
                className="flex min-h-9 w-full items-center justify-start radix-state-checked:bg-primary-soft px-3 text-sm font-medium text-foreground rounded-lg cursor-pointer focus:outline-none focus-visible:outline-none hover:bg-primary-soft focus:bg-primary-soft"
              >
                {<data.iconElm size={20} className="mr-2" />} {data.label}
                <DropdownMenu.ItemIndicator className="ml-auto">
                  <CheckCircle size={20} />
                </DropdownMenu.ItemIndicator>
              </DropdownMenu.RadioItem>
            ))}
          </DropdownMenu.RadioGroup>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
