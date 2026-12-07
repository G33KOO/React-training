import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  title: string;
};

export default function Card({ children, title }: Props) {
  return (
    <div className="flex h-full min-h-0 flex-col gap-2 overflow-hidden rounded-xl bg-zinc-900 p-3 text-center shadow-md">
      <h2 className="truncate text-xl font-semibold">{title}</h2>
      <div className="min-h-0 flex-1 overflow-hidden">{children}</div>
    </div>
  );
}
