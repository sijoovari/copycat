import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

interface HeroProps {
  title: string
  subtitle: string
  backgroundImageUrl: string
  backgroundImageAlt: string
  ctaText?: string
  ctaHref?: string
}

export function Hero({
  title,
  subtitle,
  backgroundImageUrl,
  backgroundImageAlt,
  ctaText = "바로가기",
  ctaHref = "#",
}: HeroProps) {
  return (
    <section className="relative min-h-[500px] flex items-center justify-center overflow-hidden">
      {/* 배경 이미지 */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImageUrl}
          alt={backgroundImageAlt}
          fill
          className="object-cover"
          priority
          sizes="100vw"
        />
        {/* 오버레이 (텍스트 가독성을 위해) */}
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* 콘텐츠 */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="mb-4 text-4xl font-bold tracking-tight text-background sm:text-5xl md:text-6xl lg:text-7xl">
          {title}
        </h1>
        <p className="mb-8 text-lg text-background/90 sm:text-xl md:text-2xl max-w-2xl mx-auto">
          {subtitle}
        </p>
        {ctaHref && (
          <Button asChild size="lg" className="text-base px-8 py-6">
            <Link href={ctaHref}>
              {ctaText}
            </Link>
          </Button>
        )}
      </div>
    </section>
  )
}

