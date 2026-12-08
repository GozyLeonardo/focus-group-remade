import { ArrowRight } from "lucide-react";
import { TextLink } from "./Buttons";

type CardProps = { children: React.ReactNode; className?: string };

export function StandardCard({ children, className = "" }: CardProps) {
  return <div className={`card ${className}`}>{children}</div>;
}

export function DarkFeatureCard({ children, className = "" }: CardProps) {
  return <div className={`card-dark ${className}`}>{children}</div>;
}

export function CapabilityCard({
  category,
  title,
  description,
  href = "#",
  icon,
}: {
  category: string;
  title: string;
  description: string;
  href?: string;
  icon?: React.ReactNode;
}) {
  return (
    <div className="card flex flex-col gap-3">
      {icon && <div className="text-navy">{icon}</div>}
      <span className="t-eyebrow text-teal">{category}</span>
      <h3 className="t-h5 text-navy">{title}</h3>
      <p className="t-body-sm text-slate">{description}</p>
      <div className="mt-auto pt-3">
        <TextLink href={href}>Learn more</TextLink>
      </div>
    </div>
  );
}
