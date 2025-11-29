"use client"

import { FormEvent, useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

interface EmailCtaProps {
  title?: string
  description?: string
  helperText?: string
  placeholder?: string
  buttonLabel?: string
  className?: string
  onSubmit?: (email: string) => void | Promise<void>
}

/**
 * 이메일 구독 CTA 컴포넌트
 *
 * 프롬프트 요구사항:
 * - "카피캣을 구독하세요" 카피
 * - 이메일 입력 필드
 * - [구독하기] 버튼
 */
export function EmailCta({
  title = "카피캣을 구독하세요",
  description = "실무형 아티클과 팁을 매주 가장 먼저 받아보세요.",
  helperText = "스팸은 절대 보내지 않아요. 언제든 구독을 취소할 수 있습니다.",
  placeholder = "name@example.com",
  buttonLabel = "구독하기",
  className,
  onSubmit,
}: EmailCtaProps) {
  const [email, setEmail] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState<string | null>(null)

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!email) return

    try {
      setIsSubmitting(true)
      setStatusMessage(null)
      await onSubmit?.(email)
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
    <section
      className={cn(
        "rounded-3xl border bg-card/80 px-8 py-12 text-center shadow-sm backdrop-blur",
        className,
      )}
    >
      <div className="mx-auto flex max-w-2xl flex-col gap-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-widest text-primary">
            Newsletter
          </p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-base text-muted-foreground">
            {description}
          </p>
        </div>

        <form
          className="flex flex-col gap-4 sm:flex-row"
          onSubmit={handleSubmit}
          noValidate
        >
          <label className="sr-only" htmlFor="email-cta-input">
            이메일 주소
          </label>
          <input
            id="email-cta-input"
            type="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={placeholder}
            className="w-full rounded-full border border-input bg-background px-6 py-3 text-base text-foreground shadow-sm transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          />
          <Button
            type="submit"
            size="lg"
            className="rounded-full px-8 py-6 text-base font-semibold"
            disabled={isSubmitting}
          >
            {isSubmitting ? "처리 중..." : buttonLabel}
          </Button>
        </form>

        <div className="text-sm text-muted-foreground">
          {statusMessage ?? helperText}
        </div>
      </div>
    </section>
  )
}

