import { useLocation } from "wouter";

interface ProfileLinkProps {
  profileId: string;
  children: React.ReactNode;
  className?: string;
}

export function ProfileLink({ profileId, children, className }: ProfileLinkProps) {
  const [, navigate] = useLocation();

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    navigate(`/profile/${profileId}`);
  };

  return (
    <span
      className={`cursor-pointer ${className ?? ""}`}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && navigate(`/profile/${profileId}`)}
    >
      {children}
    </span>
  );
}
