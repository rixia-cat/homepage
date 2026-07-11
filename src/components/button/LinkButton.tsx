import Link from "next/link";
import { cloneElement, type JSX } from "react";

interface LinkButtonProps {
  href: string;
  label: string;
  icon?: JSX.Element;
  iconPosition?: "left" | "right";
}

export default function LinkButton(props: LinkButtonProps) {
  const iconPosition = props.iconPosition ? props.iconPosition : "left";
  const iconHorizontalMargin = iconPosition === "left" ? "mr-2" : "ml-2";
  const clonedClassAddedIcon = props.icon
    ? cloneElement(props.icon, { size: "1.5rem", className: `  ${iconHorizontalMargin}` })
    : null;
  return (
    <Link
      href={props.href}
      className="inline-flex min-h-11 items-center justify-center rounded-md border border-primary px-4 font-medium text-primary hover:bg-primary-soft"
    >
      {iconPosition === "left" && clonedClassAddedIcon}
      <span>{props.label}</span>
      {iconPosition === "right" && clonedClassAddedIcon}
    </Link>
  );
}
