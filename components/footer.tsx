"use client"

import Link from "next/link"
import { FormEvent, useState } from "react"
import { Instagram, Facebook, Youtube, Github } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

interface FooterProps {
  className?: string
  onEmailSubmit?: (email: string) => void | Promise<void>
}

/**
 * Footer 컴포넌트
 *
 * 프롬프트 요구사항:
 * - 카피캣
 * - 이메일 구독
 * - 빠른 네비게이션
 * - copycat@mail.com
 * - 010.1111.1111
 * - IG, FB, YT, Github 링크 (lucide icon)
 */
export function Footer({ className, onEmailSubmit }: FooterProps) {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const handleEmailSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email) return

    try {
      setIsSubmitting(true)
      setStatusMessage(null)
      await onEmailSubmit?.(email)
      setStatusMessage("구독 신청이 완료되었어요!")
      setEmail("")
    } catch (error) {
      console.error(error)
      setStatusMessage("잠시 후 다시 시도해주세요.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <footer className={cn("border-t bg-background", className)}>
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* 카피캣 브랜딩 */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-foreground">카피캣</h3>
            <p className="text-sm text-muted-foreground">
              실무형 개발 콘텐츠와 인사이트를 제공합니다.
            </p>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p>
                <a
                  href="mailto:copycat@mail.com"
                  className="hover:text-foreground transition-colors"
                >
                  copycat@mail.com
                </a>
              </p>
              <p>
                <a
                  href="tel:01011111111"
                  className="hover:text-foreground transition-colors"
                >
                  010.1111.1111
                </a>
              </p>
            </div>
          </div>

          {/* 빠른 네비게이션 */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              빠른 네비게이션
            </h3>
            <nav className="flex flex-col space-y-2">
              <Link
                href="/"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                홈
              </Link>
              <Link
                href="/blog"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                블로그
              </Link>
              <Link
                href="/component-demo"
                className="text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                컴포넌트 데모
              </Link>
            </nav>
          </div>

          {/* 이메일 구독 */}
          <div className="space-y-4 md:col-span-2 lg:col-span-1">
            <h3 className="text-lg font-semibold text-foreground">
              이메일 구독
            </h3>
            <form onSubmit={handleEmailSubmit} className="space-y-3">
              <label className="sr-only" htmlFor="footer-email-input">
                이메일 주소
              </label>
              <input
                id="footer-email-input"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="name@example.com"
                className="w-full rounded-lg border border-input bg-background px-4 py-2 text-sm text-foreground shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              />
              <Button
                type="submit"
                size="sm"
                className="w-full"
                disabled={isSubmitting}
              >
                {isSubmitting ? "처리 중..." : "구독하기"}
              </Button>
              {statusMessage && (
                <p className="text-xs text-muted-foreground">
                  {statusMessage}
                </p>
              )}
            </form>
          </div>

          {/* 소셜 미디어 링크 */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground">
              소셜 미디어
            </h3>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="GitHub"
              >
                <Github className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>

        {/* 저작권 정보 */}
        <div className="mt-8 border-t pt-8 text-center text-sm text-muted-foreground">
          <p>© {new Date().getFullYear()} 카피캣. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

