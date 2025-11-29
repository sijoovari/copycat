/**
 * 공통 컴포넌트 인덱스
 * 
 * 이 파일은 모든 공통 컴포넌트를 export합니다.
 * 페이지를 만들 때는 반드시 이 파일에서 import하여 사용하세요.
 * 
 * 사용 예시:
 * ```tsx
 * import { BlogCard } from "@/components"
 * ```
 */

// 공통 컴포넌트
export * from "./blog-card"
export * from "./blog-carousel"
export * from "./hero"
export * from "./cta"
export * from "./header"
export * from "./footer"

// UI 컴포넌트 (Shadcn)
export {
  Card,
  CardHeader,
  CardFooter,
  CardTitle,
  CardAction,
  CardDescription,
  CardContent,
} from "./ui/card"

export { Badge, badgeVariants } from "./ui/badge"

export { Button, buttonVariants } from "./ui/button"

