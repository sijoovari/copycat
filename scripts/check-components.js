#!/usr/bin/env node

/**
 * 공통 컴포넌트 사용 체크 스크립트
 * 
 * 이 스크립트는 app 폴더의 페이지들이 공통 컴포넌트를 올바르게 사용하는지 확인합니다.
 */

const fs = require('fs');
const path = require('path');

const COMPONENTS_DIR = path.join(__dirname, '../components');
const APP_DIR = path.join(__dirname, '../app');
const COMPONENTS_INDEX = path.join(COMPONENTS_DIR, 'index.ts');

// 공통 컴포넌트 목록 (index.ts에서 자동으로 읽어올 수 있지만, 간단하게 하드코딩)
const COMMON_COMPONENTS = [
  'BlogCard',
  'Card',
  'CardHeader',
  'CardContent',
  'CardFooter',
  'Button',
  'Badge',
];

// 체크할 파일 확장자
const FILE_EXTENSIONS = ['.tsx', '.ts', '.jsx', '.js'];

// 발견된 문제들
const issues = [];

/**
 * 디렉토리에서 모든 파일을 재귀적으로 찾기
 */
function getAllFiles(dirPath, arrayOfFiles = []) {
  const files = fs.readdirSync(dirPath);

  files.forEach((file) => {
    const filePath = path.join(dirPath, file);
    if (fs.statSync(filePath).isDirectory()) {
      // node_modules, .next 등은 제외
      if (!file.startsWith('.') && file !== 'node_modules') {
        arrayOfFiles = getAllFiles(filePath, arrayOfFiles);
      }
    } else {
      const ext = path.extname(file);
      if (FILE_EXTENSIONS.includes(ext)) {
        arrayOfFiles.push(filePath);
      }
    }
  });

  return arrayOfFiles;
}

/**
 * 파일 내용에서 직접 경로 import 체크
 */
function checkDirectImports(filePath, content) {
  const relativePath = path.relative(process.cwd(), filePath);
  
  // @/components/... 형태의 직접 import 체크 (index.ts를 통하지 않은 경우)
  const directImportRegex = /from\s+["']@\/components\/(?!index|$)([^"']+)["']/g;
  let match;
  
  while ((match = directImportRegex.exec(content)) !== null) {
    const importedPath = match[1];
    // ui 폴더는 허용 (Shadcn 컴포넌트는 직접 import 가능)
    if (!importedPath.startsWith('ui/')) {
      issues.push({
        file: relativePath,
        line: content.substring(0, match.index).split('\n').length,
        type: 'direct-import',
        message: `직접 경로 import 발견: @/components/${importedPath}. @/components에서 import하세요.`,
      });
    }
  }
}

/**
 * 공통 컴포넌트와 유사한 직접 구현 체크 (간단한 휴리스틱)
 */
function checkDirectImplementation(filePath, content) {
  const relativePath = path.relative(process.cwd(), filePath);
  
  // BlogCard와 유사한 패턴 체크
  if (content.includes('thumbnail') && content.includes('publishDate') && 
      !content.includes('BlogCard') && !content.includes('from "@/components"')) {
    issues.push({
      file: relativePath,
      type: 'direct-implementation',
      message: 'BlogCard와 유사한 컴포넌트를 직접 구현한 것으로 보입니다. 공통 BlogCard 컴포넌트를 사용하세요.',
    });
  }
}

/**
 * 메인 체크 함수
 */
function checkComponents() {
  console.log('🔍 공통 컴포넌트 사용 체크 중...\n');

  // components/index.ts 존재 확인
  if (!fs.existsSync(COMPONENTS_INDEX)) {
    console.error('❌ components/index.ts 파일이 없습니다!');
    process.exit(1);
  }

  // app 폴더의 모든 파일 체크
  if (!fs.existsSync(APP_DIR)) {
    console.log('⚠️  app 폴더가 없습니다.');
    return;
  }

  const files = getAllFiles(APP_DIR);
  console.log(`📁 ${files.length}개의 파일을 검사합니다...\n`);

  files.forEach((filePath) => {
    const content = fs.readFileSync(filePath, 'utf-8');
    checkDirectImports(filePath, content);
    checkDirectImplementation(filePath, content);
  });

  // 결과 출력
  if (issues.length === 0) {
    console.log('✅ 모든 파일이 공통 컴포넌트를 올바르게 사용하고 있습니다!\n');
    process.exit(0);
  } else {
    console.log(`❌ ${issues.length}개의 문제를 발견했습니다:\n`);
    issues.forEach((issue, index) => {
      console.log(`${index + 1}. ${issue.file}`);
      if (issue.line) {
        console.log(`   라인 ${issue.line}: ${issue.message}`);
      } else {
        console.log(`   ${issue.message}`);
      }
      console.log('');
    });
    console.log('💡 components/README.md를 참고하여 올바른 사용법을 확인하세요.\n');
    process.exit(1);
  }
}

// 스크립트 실행
checkComponents();

