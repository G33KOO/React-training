type Props = {
  className?: string;
};

export default function Skeleton({ className = "" }: Props) {
  return (
    <div
      aria-hidden="true"
      className={`rounded bg-current motion-safe:animate-pulse ${className}`}
    />
  );
}
