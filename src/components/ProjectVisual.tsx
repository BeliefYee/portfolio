export default function ProjectVisual({ kind }: { kind: string }) {
  if (kind === 'lms') return <div className="project-visual lms-visual project-screenshot"><img src="/images/lms/student/student__main.png" alt="LMS 학생 마이페이지: 학점, 비교과 활동과 이번 학기 시간표" loading="lazy" /><span className="concept-label">LMS 실행 화면 · 예시 데이터</span></div>;
  return <div className="project-visual map-visual project-screenshot"><img src="/images/factorypick/map.png" alt="FactoryPick 전국 공장 지도: 지역·업종 필터와 공장 분포" loading="lazy" /><span className="concept-label">FactoryPick 실행 화면</span></div>;
}
