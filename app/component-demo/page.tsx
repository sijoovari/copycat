import { BlogCard, BlogCarousel, EmailCta, Hero, Header, Footer } from "@/components";

export default function ComponentDemo() {
  const sampleBlogPosts = [
    {
      title: "Next.js 15와 React 19로 시작하는 모던 웹 개발",
      summary: "최신 Next.js 15와 React 19의 새로운 기능들을 살펴보고, 실제 프로젝트에서 어떻게 활용할 수 있는지 알아봅니다. 서버 컴포넌트, 스트리밍, 그리고 새로운 훅들까지 상세히 다룹니다.",
      thumbnailUrl: "/asset/2.avif",
      thumbnailAlt: "Next.js 15와 React 19",
      tags: ["Next.js", "React", "웹개발", "프론트엔드"],
      publishDate: "2024.11.27",
      readTime: 8,
      href: "https://nextjs.org/blog/next-15"
    },
    {
      title: "TypeScript 5.0의 새로운 기능과 마이그레이션 가이드",
      summary: "TypeScript 5.0에서 추가된 데코레이터, const assertion, 그리고 성능 개선사항들을 살펴봅니다. 기존 프로젝트를 안전하게 마이그레이션하는 방법도 함께 다룹니다.",
      thumbnailUrl: "/asset/3.avif",
      thumbnailAlt: "TypeScript 5.0",
      tags: ["TypeScript", "JavaScript", "마이그레이션"],
      publishDate: "2024.11.25",
      readTime: 12,
      href: "https://www.typescriptlang.org/docs/"
    },
    {
      title: "Tailwind CSS로 만드는 반응형 디자인 시스템",
      summary: "Tailwind CSS를 활용해 일관성 있는 디자인 시스템을 구축하는 방법을 알아봅니다. 커스텀 컴포넌트 작성부터 다크 모드 구현까지 실무에서 바로 사용할 수 있는 팁들을 제공합니다.",
      thumbnailUrl: "/asset/4.avif",
      thumbnailAlt: "Tailwind CSS 디자인 시스템",
      tags: ["Tailwind CSS", "디자인 시스템", "CSS", "UI/UX"],
      publishDate: "2024.11.20",
      readTime: 15,
      href: "https://tailwindcss.com/docs"
    },
    {
      title: "Shadcn UI로 빠르게 구축하는 모던 컴포넌트 라이브러리",
      summary: "Shadcn UI의 철학과 사용법을 알아보고, 실제 프로젝트에 적용하는 방법을 단계별로 설명합니다. 커스터마이징과 테마 설정까지 실전 팁을 제공합니다.",
      thumbnailUrl: "/asset/5.avif",
      thumbnailAlt: "Shadcn UI 컴포넌트",
      tags: ["Shadcn UI", "컴포넌트", "UI 라이브러리"],
      publishDate: "2024.11.18",
      readTime: 10,
      href: "https://ui.shadcn.com"
    },
    {
      title: "React Server Components의 이해와 활용",
      summary: "React Server Components가 무엇인지, 왜 중요한지, 그리고 실제 프로젝트에서 어떻게 활용할 수 있는지 깊이 있게 다룹니다. 성능 최적화와 사용자 경험 개선에 중점을 둡니다.",
      thumbnailUrl: "/asset/6.avif",
      thumbnailAlt: "React Server Components",
      tags: ["React", "Server Components", "성능 최적화"],
      publishDate: "2024.11.15",
      readTime: 18,
      href: "https://react.dev"
    },
    {
      title: "웹 접근성(A11y)을 고려한 컴포넌트 설계",
      summary: "모든 사용자가 접근 가능한 웹 애플리케이션을 만들기 위한 컴포넌트 설계 원칙과 실전 팁을 공유합니다. ARIA 속성, 키보드 네비게이션, 스크린 리더 지원 등을 다룹니다.",
      thumbnailUrl: "/asset/7.avif",
      thumbnailAlt: "웹 접근성",
      tags: ["접근성", "A11y", "웹 표준", "UX"],
      publishDate: "2024.11.10",
      readTime: 14,
      href: "https://www.w3.org/WAI"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Header 컴포넌트 */}
      <Header />

      {/* Hero 섹션 */}
      <Hero
        title="컴포넌트 데모 페이지"
        subtitle="Shadcn UI를 사용하여 구현한 다양한 컴포넌트의 예시를 확인해보세요"
        backgroundImageUrl="/asset/1.avif"
        backgroundImageAlt="컴포넌트 데모 배경"
        ctaText="시작하기"
        ctaHref="#demo"
      />

      <main id="demo" className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground">
            컴포넌트 데모
          </h1>
          <p className="text-lg text-muted-foreground">
            Shadcn UI를 사용하여 구현한 다양한 컴포넌트의 예시를 확인해보세요
          </p>
        </div>

        {/* Header 컴포넌트 데모 섹션 */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            Header 컴포넌트
          </h2>
          <div className="mb-4 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">
              페이지 상단에 표시되는 Header 컴포넌트입니다. 제목은 왼쪽, 네비게이션은 가운데, 로그인 버튼은 오른쪽에 정렬됩니다.
            </p>
          </div>
          <div className="border rounded-lg overflow-hidden">
            <Header />
          </div>
        </section>

        {/* 그리드 레이아웃 */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            그리드 레이아웃 (반응형)
          </h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {sampleBlogPosts.map((post, index) => (
              <BlogCard
                key={index}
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
        </section>

        {/* 캐러셀 레이아웃 */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            캐러셀 레이아웃
          </h2>
          <div className="mb-4 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">
              데스크톱 사이즈에서 한 페이지에 3개의 카드가 표시되는 캐러셀입니다. 이전/다음 버튼과 페이지 인디케이터로 네비게이션할 수 있습니다.
            </p>
          </div>
          <BlogCarousel posts={sampleBlogPosts} />
        </section>

        {/* 단일 카드 예시 */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            단일 카드 예시
          </h2>
          <div className="flex justify-center">
            <div className="w-full max-w-md">
              <BlogCard
                title={sampleBlogPosts[0].title}
                summary={sampleBlogPosts[0].summary}
                thumbnailUrl={sampleBlogPosts[0].thumbnailUrl}
                thumbnailAlt={sampleBlogPosts[0].thumbnailAlt}
                tags={sampleBlogPosts[0].tags}
                publishDate={sampleBlogPosts[0].publishDate}
                readTime={sampleBlogPosts[0].readTime}
                href={sampleBlogPosts[0].href}
              />
            </div>
          </div>
        </section>

        {/* 2열 레이아웃 */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            2열 레이아웃
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {sampleBlogPosts.slice(0, 4).map((post, index) => (
              <BlogCard
                key={index}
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
        </section>

        {/* CTA 섹션 */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            Newsletter CTA
          </h2>
          <EmailCta />
        </section>

        {/* Footer 컴포넌트 데모 섹션 */}
        <section className="mb-16">
          <h2 className="mb-6 text-2xl font-semibold text-foreground">
            Footer 컴포넌트
          </h2>
          <div className="mb-4 p-4 bg-muted rounded-lg">
            <p className="text-sm text-muted-foreground mb-2">
              페이지 하단에 표시되는 Footer 컴포넌트입니다. 코드팩토리 브랜딩, 빠른 네비게이션, 이메일 구독, 연락처 정보, 소셜 미디어 링크를 포함합니다.
            </p>
          </div>
          <div className="border rounded-lg overflow-hidden">
            <Footer />
          </div>
        </section>
      </main>

      {/* 실제 Footer */}
      <Footer />
    </div>
  );
}
