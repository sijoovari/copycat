import Image from "next/image"
import Link from "next/link"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Clock, Calendar } from "lucide-react"

interface BlogCardProps {
  title: string
  summary: string
  thumbnailUrl: string
  thumbnailAlt: string
  tags: string[]
  publishDate: string
  readTime: number
  href: string
}

export function BlogCard({
  title,
  summary,
  thumbnailUrl,
  thumbnailAlt,
  tags,
  publishDate,
  readTime,
  href,
}: BlogCardProps) {
  return (
    <Card className="group overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 pt-0">
      {/* 썸네일 이미지 */}
      <div className="relative aspect-video overflow-hidden rounded-t-xl">
        <Image
          src={thumbnailUrl}
          alt={thumbnailAlt}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>

      <CardHeader className="pb-3">
        {/* 제목 */}
        <h3 className="text-lg font-semibold leading-tight text-card-foreground group-hover:text-primary transition-colors line-clamp-2">
          {title}
        </h3>
      </CardHeader>

      <CardContent className="pb-4">
        {/* 3줄 요약 */}
        <p className="text-sm text-muted-foreground leading-relaxed mb-4 line-clamp-3">
          {summary}
        </p>

        {/* 태그 */}
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag, index) => (
            <Badge
              key={index}
              variant="secondary"
              className="text-xs hover:bg-primary hover:text-primary-foreground transition-colors cursor-default"
            >
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="pt-4 border-t border-border flex items-center justify-between">
        {/* 출판 날짜와 읽는 시간 */}
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <div className="flex items-center gap-1">
            <Calendar className="h-3 w-3" />
            <span>{publishDate}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="h-3 w-3" />
            <span>{readTime}분</span>
          </div>
        </div>

        {/* CTA 버튼 */}
        <Button asChild size="sm" className="ml-auto">
          <Link href={href} target="_blank" rel="noopener noreferrer">
            읽으러 가기
          </Link>
        </Button>
      </CardFooter>
    </Card>
  )
}