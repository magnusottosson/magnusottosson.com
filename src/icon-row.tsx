import { Tooltip, TooltipContent, TooltipTrigger } from "@ui-sdk/react/tooltip";
import type { ReactNode } from "react";
import { EMAIL, RESUME_PATH } from "./content";
import {
  EmailIcon,
  GitHubIcon,
  LinkedInIcon,
  ResumeIcon,
  XIcon,
} from "./icons";

interface ContactLink {
  label: string;
  href: string;
  icon: ReactNode;
  isDownload?: boolean;
}

const CONTACT_LINKS: ContactLink[] = [
  { label: "Email", href: `mailto:${EMAIL}`, icon: <EmailIcon /> },
  {
    label: "Résumé, PDF",
    href: RESUME_PATH,
    icon: <ResumeIcon />,
    isDownload: true,
  },
  {
    label: "GitHub",
    href: "https://github.com/magnusottosson",
    icon: <GitHubIcon />,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/magnusottosson/",
    icon: <LinkedInIcon />,
  },
  { label: "X", href: "https://x.com/permagnus", icon: <XIcon /> },
];

function ContactIcon({ label, href, icon, isDownload }: ContactLink) {
  const link = (
    <a
      className="mo-icon"
      href={href}
      aria-label={label}
      download={isDownload ? "magnus-ottosson.pdf" : undefined}
    />
  );
  return (
    <Tooltip type="label" delay={300}>
      <TooltipTrigger render={link}>{icon}</TooltipTrigger>
      <TooltipContent sideOffset={8}>{label}</TooltipContent>
    </Tooltip>
  );
}

export function IconRow() {
  return (
    <div className="mo-icons">
      {CONTACT_LINKS.map((link) => (
        <ContactIcon key={link.href} {...link} />
      ))}
    </div>
  );
}
