import Image from "next/image"

export function Wordmark({ inverted = false, className = "" }: { inverted?: boolean; className?: string }) {
  return (
    <Image
      src={inverted ? "/images/aw-horizontal-white.png" : "/images/aw-horizontal-navy.png"}
      alt="Atlantic Western"
      width={200}
      height={40}
      className={className}
      priority
    />
  )
}
