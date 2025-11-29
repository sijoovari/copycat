import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ThemeToggle } from "@/components/theme-toggle"

interface HeaderProps {
  title?: string
  homeHref?: string
  blogHref?: string
  loginHref?: string
  loginText?: string
}

export function Header({
  title = "카피캣",
  homeHref = "/",
  blogHref = "/blog",
  loginHref = "/login",
  loginText = "로그인",
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          {/* 제목 - 왼쪽 정렬 */}
          <div className="flex items-center flex-shrink-0">
            <Link href={homeHref} className="text-lg sm:text-xl font-bold text-foreground hover:text-primary transition-colors">
              {title}
            </Link>
          </div>

          {/* 네비게이션 - 가운데 정렬 (데스크톱) */}
          <nav className="hidden md:flex items-center gap-6 flex-1 justify-center">
            <Link
              href={homeHref}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              홈
            </Link>
            <Link
              href={blogHref}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              블로그
            </Link>
          </nav>

          {/* 모바일 네비게이션 - 가운데 정렬 (모바일) */}
          <nav className="flex md:hidden items-center gap-4 flex-1 justify-center">
            <Link
              href={homeHref}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              홈
            </Link>
            <Link
              href={blogHref}
              className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
            >
              블로그
            </Link>
          </nav>

          {/* 테마 토글 및 로그인 버튼 - 오른쪽 정렬 */}
          <div className="flex items-center gap-2 flex-shrink-0">
            <ThemeToggle />
            <Button asChild variant="outline" size="sm">
              <Link href={loginHref}>
                {loginText}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </header>
  )
}

