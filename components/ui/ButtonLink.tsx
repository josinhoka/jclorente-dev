import Link from "next/link";

interface ButtonLinkProps {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  target?: string;
  rel?: string;
}

const styles = {
  primary: "bg-accent text-bg font-medium hover:opacity-90 hover:text-bg",
  secondary: "border border-line-2 text-body hover:border-accent",
};

export default function ButtonLink({ href, children, variant = "primary", target, rel }: ButtonLinkProps) {
  const classes = `px-6 py-3 rounded-lg transition inline-block ${styles[variant]}`;

  if (href.startsWith("http")) {
    return (
      <a href={href} target={target} rel={rel} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
