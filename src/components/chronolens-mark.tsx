export function ChronoLensMark({
  className,
  priority = false,
}: {
  className: string;
  priority?: boolean;
}) {
  return (
    <img
      src="/icon"
      alt=""
      aria-hidden="true"
      width={64}
      height={64}
      draggable={false}
      fetchPriority={priority ? 'high' : 'auto'}
      className={className}
    />
  );
}
