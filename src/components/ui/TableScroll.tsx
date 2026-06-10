import { cn } from "@/lib/utils";

export function TableScroll({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("-mx-4 overflow-x-auto px-4 sm:-mx-5 sm:px-5", className)}>
      {children}
    </div>
  );
}
