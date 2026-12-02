import { buttonVariants } from "@/components/ui/button";

// shadcn's Button look on a real link. The Button component itself always
// says role="button", which hides that it's a link, so shadcn recommends
// its classes on an <a> instead. For links that leave the site (mailto:,
// https:); a link to another page of the site would use next/link
type ButtonLinkProps = {
  href: string;
  // Primary is filled; secondary is outlined, for a second action
  variant?: "primary" | "secondary";
  // Shown before the text, or alone when there is no text
  icon?: React.ReactNode;
  // Accessible name for an icon-only button
  label?: string;
  newTab?: boolean;
  children?: React.ReactNode;
};

const variants = {
  primary: "default",
  secondary: "outline",
} as const;

export default function ButtonLink({
  href,
  variant = "primary",
  icon,
  label,
  newTab = false,
  children,
}: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonVariants({
        variant: variants[variant],
        size: children ? "lg" : "icon-lg",
      })}
      aria-label={label}
      {...(newTab && { target: "_blank", rel: "noopener noreferrer" })}
    >
      {/* data-icon gives the icon side its tighter padding */}
      {icon && (
        <span data-icon="inline-start" className="contents">
          {icon}
        </span>
      )}
      {children}
    </a>
  );
}
