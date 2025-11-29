"use client"

import { useState, useEffect } from "react"
import { BlogCard } from "./blog-card"
import { Button } from "./ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface BlogPost {
  title: string
  summary: string
  thumbnailUrl: string
  thumbnailAlt: string
  tags: string[]
  publishDate: string
  readTime: number
  href: string
}

interface BlogCarouselProps {
  posts: BlogPost[]
  cardsPerPage?: {
    mobile?: number
    tablet?: number
    desktop?: number
  }
}

export function BlogCarousel({ 
  posts, 
  cardsPerPage = { mobile: 1, tablet: 2, desktop: 3 } 
}: BlogCarouselProps) {
  const [currentPage, setCurrentPage] = useState(0)
  
  // 데스크톱에서 3개씩 표시
  const desktopCardsPerPage = cardsPerPage.desktop ?? 3
  const tabletCardsPerPage = cardsPerPage.tablet ?? 2
  const mobileCardsPerPage = cardsPerPage.mobile ?? 1
  
  // 현재 화면 크기에 따라 표시할 카드 수 계산
  const getCardsPerPage = (width?: number) => {
    if (typeof window === "undefined" && !width) return desktopCardsPerPage
    const windowWidth = width ?? window.innerWidth
    if (windowWidth >= 1024) return desktopCardsPerPage
    if (windowWidth >= 768) return tabletCardsPerPage
    return mobileCardsPerPage
  }
  
  const [cardsPerView, setCardsPerView] = useState(() => {
    if (typeof window === "undefined") return desktopCardsPerPage
    return getCardsPerPage()
  })
  
  // 화면 크기 변경 감지
  useEffect(() => {
    const handleResize = () => {
      const newCardsPerView = getCardsPerPage()
      setCardsPerView(newCardsPerView)
      // 페이지 재계산
      const maxPage = Math.ceil(posts.length / newCardsPerView) - 1
      setCurrentPage((prev) => Math.min(prev, maxPage))
    }
    
    // 초기 설정
    handleResize()
    
    window.addEventListener("resize", handleResize)
    
    return () => {
      window.removeEventListener("resize", handleResize)
    }
  }, [posts.length, desktopCardsPerPage, tabletCardsPerPage, mobileCardsPerPage])
  
  const totalPages = Math.ceil(posts.length / cardsPerView)
  const startIndex = currentPage * cardsPerView
  const endIndex = startIndex + cardsPerView
  const currentPosts = posts.slice(startIndex, endIndex)
  
  const goToPrevious = () => {
    setCurrentPage((prev) => Math.max(0, prev - 1))
  }
  
  const goToNext = () => {
    setCurrentPage((prev) => Math.min(totalPages - 1, prev + 1))
  }
  
  const goToPage = (page: number) => {
    setCurrentPage(Math.max(0, Math.min(totalPages - 1, page)))
  }
  
  return (
    <div className="w-full">
      {/* 캐러셀 컨테이너 */}
      <div className="relative">
        {/* 이전 버튼 */}
        <Button
          variant="outline"
          size="icon"
          onClick={goToPrevious}
          disabled={currentPage === 0}
          className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 hidden lg:flex"
          aria-label="이전 페이지"
        >
          <ChevronLeft className="h-4 w-4" />
        </Button>
        
        {/* 카드 그리드 */}
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {currentPosts.map((post, index) => (
            <BlogCard
              key={startIndex + index}
              title={post.title}
              summary={post.summary}
              thumbnailUrl={post.thumbnailUrl}
              thumbnailAlt={post.thumbnailAlt}
              tags={post.tags}
              publishDate={post.publishDate}
              readTime={post.readTime}
              href={post.href}
            />
          ))}
        </div>
        
        {/* 다음 버튼 */}
        <Button
          variant="outline"
          size="icon"
          onClick={goToNext}
          disabled={currentPage === totalPages - 1}
          className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 hidden lg:flex"
          aria-label="다음 페이지"
        >
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
      
      {/* 페이지 인디케이터 및 모바일 네비게이션 */}
      <div className="mt-6 flex items-center justify-center gap-4">
        {/* 모바일 이전 버튼 */}
        <Button
          variant="outline"
          size="sm"
          onClick={goToPrevious}
          disabled={currentPage === 0}
          className="lg:hidden"
          aria-label="이전 페이지"
        >
          <ChevronLeft className="h-4 w-4 mr-1" />
          이전
        </Button>
        
        {/* 페이지 인디케이터 */}
        <div className="flex items-center gap-2">
          {Array.from({ length: totalPages }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToPage(index)}
              className={`h-2 rounded-full transition-all ${
                index === currentPage
                  ? "w-8 bg-primary"
                  : "w-2 bg-muted hover:bg-muted-foreground/50"
              }`}
              aria-label={`${index + 1}페이지로 이동`}
              aria-current={index === currentPage ? "page" : undefined}
            />
          ))}
        </div>
        
        {/* 모바일 다음 버튼 */}
        <Button
          variant="outline"
          size="sm"
          onClick={goToNext}
          disabled={currentPage === totalPages - 1}
          className="lg:hidden"
          aria-label="다음 페이지"
        >
          다음
          <ChevronRight className="h-4 w-4 ml-1" />
        </Button>
      </div>
      
      {/* 페이지 정보 */}
      <div className="mt-4 text-center text-sm text-muted-foreground">
        {currentPage + 1} / {totalPages} 페이지
      </div>
    </div>
  )
}

