# 이믿음 · Full-stack Portfolio

Next.js App Router, TypeScript, React, Lucide 기반 반응형 포트폴리오입니다. 정적 내보내기로 Sites 또는 Vercel에서 호스팅할 수 있습니다.

## 실행

```sh
npm install
npm run dev
npm run typecheck
npm run build
```

Windows PowerShell에서 npm.ps1 실행 정책 오류가 나면 `npm.cmd`를 사용하세요. 개발 주소는 http://127.0.0.1:3000 입니다. 빌드 결과는 `out/`입니다.

## 수정할 곳

- `src/data/portfolio.ts`: 이름, 이메일, GitHub, 이력서 경로, 프로젝트 설명·역할·기간·인원·링크와 기술 설명
- `src/app/page.tsx`: 소개 문구, 교육 이력, 문제 해결 사례
- `src/components/ProjectVisual.tsx`: 프로젝트 콘셉트 일러스트. 실제 실행 화면으로 교체하려면 이 컴포넌트에서 이미지 경로를 사용하세요.
- `src/app/globals.css`: 반응형 레이아웃과 다크·라이트 테마
- `src/app/layout.tsx`: SEO 메타데이터 및 사이트 주소

## 실제 자료 연결

1. 이력서 PDF를 `public/resume.pdf`에 넣고 `profile.resume`을 `/resume.pdf`로 설정하면 다운로드 링크가 활성화됩니다.
2. 각 프로젝트의 `github`, `demo`, `period`, `members`를 실제 정보로 수정하세요.
3. 현재 프로젝트 화면은 코드로 제작한 콘셉트이며 실제 서비스 화면이 아닙니다.
4. 문제 해결 예시는 실제 성과와 구분되어 있습니다. 실제 재현 조건, 원인, 해결 과정, 검증 결과로 교체하세요.
5. 시스템 구성도는 제공된 기술 스택에 기반한 개념도입니다. API 명세와 ERD는 실제 구현 자료를 추가해야 합니다.

## 배포

- Vercel: 이 폴더를 프로젝트 루트로 가져오고 Next.js 프리셋을 선택합니다. 별도 서버·DB 없이 정적 배포됩니다.
- Sites: `.openai/hosting.json`의 기존 프로젝트 ID와 `static.directory: out`을 유지합니다.

외부 Google Fonts를 로드하지 못하면 시스템 한글 폰트로 표시됩니다. 연락처 전송 서버는 없으며 이메일은 mailto, 복사는 브라우저 Clipboard API를 사용합니다.
