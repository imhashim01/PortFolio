export default function Loader() {
  return (
    <div className="flex h-[50vh] w-full items-center justify-center">
      <div className="flex items-center gap-2 font-mono text-xs text-gold-500/80">
        <span className="h-1.5 w-1.5 animate-ping rounded-full bg-gold-500" />
        loading
      </div>
    </div>
  );
}
