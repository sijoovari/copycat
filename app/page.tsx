import { BlogCard, EmailCta } from "@/components";

export default function Home() {
  const sampleBlogPosts = [
    {
      title: "Next.js 15와 React 19로 시작하는 모던 웹 개발",
      summary: "최신 Next.js 15와 React 19의 새로운 기능들을 살펴보고, 실제 프로젝트에서 어떻게 활용할 수 있는지 알아봅니다. 서버 컴포넌트, 스트리밍, 그리고 새로운 훅들까지 상세히 다룹니다.",
      thumbnailUrl: "/next.svg",
      thumbnailAlt: "Next.js 로고",
      tags: ["Next.js", "React", "웹개발", "프론트엔드"],
      publishDate: "2024.11.27",
      readTime: 8,
      href: "https://nextjs.org/blog/next-15"
    },
    {
      title: "TypeScript 5.0의 새로운 기능과 마이그레이션 가이드",
      summary: "TypeScript 5.0에서 추가된 데코레이터, const assertion, 그리고 성능 개선사항들을 살펴봅니다. 기존 프로젝트를 안전하게 마이그레이션하는 방법도 함께 다룹니다.",
      thumbnailUrl: "/file.svg",
      thumbnailAlt: "TypeScript 파일 아이콘",
      tags: ["TypeScript", "JavaScript", "마이그레이션"],
      publishDate: "2024.11.25",
      readTime: 12,
      href: "https://www.typescriptlang.org/docs/"
    },
    {
      title: "Tailwind CSS로 만드는 반응형 디자인 시스템",
      summary: "Tailwind CSS를 활용해 일관성 있는 디자인 시스템을 구축하는 방법을 알아봅니다. 커스텀 컴포넌트 작성부터 다크 모드 구현까지 실무에서 바로 사용할 수 있는 팁들을 제공합니다.",
      thumbnailUrl: "/globe.svg",
      thumbnailAlt: "글로브 아이콘",
      tags: ["Tailwind CSS", "디자인 시스템", "CSS", "UI/UX"],
      publishDate: "2024.11.20",
      readTime: 15,
      href: "https://tailwindcss.com/docs"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-12">
        <div className="mb-12 text-center">
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground">
            블로그 포스트
          </h1>
          <p className="text-lg text-muted-foreground">
            최신 웹 개발 트렌드와 기술에 대한 인사이트를 공유합니다
          </p>
        </div>
        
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

        <div className="mt-16">
          <EmailCta />
        </div>
      </main>
    </div>
  );
}
