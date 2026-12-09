import Image from "next/image";

export function Photo({ src, alt, sizes, className = "", inline = false, eager = false }: { src: string; alt: string; sizes: string; className?: string; inline?: boolean; eager?: boolean }) {
  const Frame = inline ? "span" : "figure";
  return (
    <Frame className={`studio-photo ${className}`} data-mask={!eager || undefined}>
      <span className="studio-zoom"><Image src={src} alt={alt} fill sizes={sizes} loading={eager ? "eager" : undefined} fetchPriority={eager ? "high" : undefined} /></span>
    </Frame>
  );
}

export function DecorIcon({ name, size }: { name: string; size: number }) {
  return <Image src={`/studio-decor/${name}.svg`} width={size} height={size} alt="" unoptimized />;
}

