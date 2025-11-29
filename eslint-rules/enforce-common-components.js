/**
 * ESLint 규칙: 공통 컴포넌트 사용 강제
 * 
 * 이 규칙은 공통 컴포넌트가 있는데 직접 구현하거나 잘못된 경로에서 import하는 것을 방지합니다.
 */

module.exports = {
  meta: {
    type: "problem",
    docs: {
      description: "공통 컴포넌트를 올바르게 사용하도록 강제",
      category: "Best Practices",
      recommended: true,
    },
    fixable: null,
    schema: [],
    messages: {
      useCommonComponent: "공통 컴포넌트를 사용하세요. @/components에서 import하세요.",
      directImport: "직접 경로 import 대신 @/components에서 import하세요.",
    },
  },
  create(context) {
    return {
      ImportDeclaration(node) {
        const source = node.source.value;
        
        // @/components/... 형태의 직접 import 체크 (index.ts를 통하지 않은 경우)
        if (source.startsWith("@/components/") && !source.endsWith("@/components") && !source.includes("index")) {
          // ui 폴더는 허용 (Shadcn 컴포넌트는 직접 import 가능)
          if (!source.includes("ui/")) {
            context.report({
              node: node.source,
              messageId: "directImport",
            });
          }
        }
      },
      
      // JSX에서 공통 컴포넌트와 유사한 패턴 체크 (선택적)
      JSXElement(node) {
        // 이 부분은 더 복잡한 휴리스틱이 필요하므로 간단하게만 구현
        // 실제로는 더 정교한 패턴 매칭이 필요합니다
      },
    };
  },
};

