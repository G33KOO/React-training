import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  title: string;
};

export default function Card({ children, title }: Props) {
  return (
    <div className="p-4 rounded-xl bg-zinc-900 shadow-md flex flex-col gap-4">
      <h2 className="text-2xl font-semibold text-left">{title}</h2>
      <div className="text-left">{children}</div>
    </div>
  );
}
