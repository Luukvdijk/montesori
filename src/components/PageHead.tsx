export function PageHead({ title, intro }: { title: string; intro?: string }) {
  return (
    <div className="border-b border-line bg-mist">
      <div className="wrap py-16">
        <h1 className="h-display max-w-[20ch] text-navy">{title}</h1>
        {intro && <p className="mt-4 max-w-[56ch] text-lg text-muted">{intro}</p>}
      </div>
    </div>
  );
}
