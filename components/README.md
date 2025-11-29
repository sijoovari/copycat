# 공통 컴포넌트 가이드

이 폴더에는 프로젝트 전체에서 재사용 가능한 공통 컴포넌트들이 있습니다.

## 📋 사용 규칙

### ✅ 올바른 사용법

페이지나 다른 컴포넌트를 만들 때는 **반드시** `@/components`에서 import하여 사용하세요:

```tsx
// ✅ 올바른 방법
import { BlogCard, Button, Badge } from "@/components"

export default function MyPage() {
  return (
    <div>
      <BlogCard {...props} />
      <Button>클릭</Button>
    </div>
  )
}
```

### ❌ 잘못된 사용법

공통 컴포넌트를 직접 구현하거나 다른 경로에서 import하지 마세요:

```tsx
// ❌ 잘못된 방법 - 직접 구현
export default function MyPage() {
  return (
    <div className="border rounded-lg p-4">
      {/* 직접 스타일링 - 공통 컴포넌트를 사용해야 함 */}
    </div>
  )
}

// ❌ 잘못된 방법 - 직접 경로 import
import { BlogCard } from "@/components/blog-card"
```

## 📦 사용 가능한 컴포넌트

### 공통 컴포넌트

#### `BlogCard`
블로그 포스트 카드 컴포넌트

```tsx
import { BlogCard } from "@/components"

<BlogCard
  title="제목"
  summary="요약"
  thumbnailUrl="/image.jpg"
  thumbnailAlt="이미지 설명"
  tags={["태그1", "태그2"]}
  publishDate="2024.11.27"
  readTime={5}
  href="https://example.com"
/>
```

### UI 컴포넌트 (Shadcn)

#### `Card`, `CardHeader`, `CardContent`, `CardFooter`
카드 컨테이너 컴포넌트

#### `Button`
버튼 컴포넌트

#### `Badge`
뱃지 컴포넌트

## 🎨 테마 사용

모든 컴포넌트는 공통 테마 변수를 사용합니다. 하드코딩된 색상을 사용하지 마세요:

```tsx
// ✅ 올바른 방법 - 테마 변수 사용
<div className="bg-card text-card-foreground border-border">
  <p className="text-muted-foreground">보조 텍스트</p>
</div>

// ❌ 잘못된 방법 - 하드코딩된 색상
<div className="bg-white text-black border-gray-200">
  <p className="text-gray-500">보조 텍스트</p>
</div>
```

## 📝 새 컴포넌트 추가하기

새로운 공통 컴포넌트를 추가할 때:

1. `components/` 폴더에 컴포넌트 파일 생성
2. `components/index.ts`에 export 추가
3. `/component-demo` 페이지에 데모 추가
4. 이 README에 문서 추가

## 🔍 컴포넌트 체크

프로젝트에서 공통 컴포넌트 사용 여부를 확인하려면:

```bash
npm run check:components
```

