export type ProjectScreen = { file: string; title: string; description: string };
export type ScreenGroup = { id: string; title: string; description: string; screen: ProjectScreen; modals: ProjectScreen[] };

export const factorypickScreenGroups: ScreenGroup[] = [
  {
    id: 'map', title: '지도에서 공장 탐색',
    description: '지역·업종 필터와 지도 위의 공장 묶음으로 전국 공장을 탐색합니다. 같은 위치에 모인 공장은 목록에서 확인할 수 있습니다.',
    screen: { file: 'map.png', title: '전국 공장 지도', description: '공장 위치, 카테고리별 공장 수와 지역별 분포를 함께 확인하는 메인 화면입니다.' },
    modals: [{ file: 'nearby.png', title: '같은 위치 주변의 공장', description: '같은 주소 또는 가까운 위치의 공장을 검색하고, 페이지를 넘기며 원하는 공장을 선택합니다.' }],
  },
  {
    id: 'directory', title: '공장 목록',
    description: '공장명·기업명, 주소와 업종을 표로 확인하고 지도 보기로 위치를 탐색합니다.',
    screen: { file: 'directory.png', title: '공장 목록과 선택 정보', description: '필터와 페이지 이동으로 조회 결과를 탐색하는 목록 화면입니다.' }, modals: [],
  },
  {
    id: 'statistics', title: '통계 분석',
    description: '등록된 공장의 카테고리별 구성과 지역별 분포를 차트와 순위로 확인합니다.',
    screen: { file: 'statistics.png', title: '공장 통계', description: '등록 공장 수, 카테고리별 공장과 지역별 분포를 한눈에 보여줍니다.' }, modals: [],
  },
  {
    id: 'management', title: '관리자 로그인과 공장 관리',
    description: '관리자 계정으로 로그인한 뒤 공장을 검색하고 등록·수정·삭제하는 흐름입니다.',
    screen: { file: 'management.png', title: '공장 데이터 관리', description: '공장 목록에서 등록 버튼 또는 각 행의 수정·삭제 버튼으로 관리 작업을 시작합니다.' },
    modals: [
      { file: 'login.png', title: '관리자 로그인', description: '상단의 관리자 로그인에서 아이디와 비밀번호를 입력해 데이터 관리에 진입합니다.' },
      { file: 'create.png', title: '공장 등록', description: '공장명과 기업명, 주소, 업종, 연락처, 좌표 등 공장 정보를 입력합니다.' },
      { file: 'edit.png', title: '공장 수정', description: '선택한 공장의 기존 정보가 입력된 양식에서 내용을 수정하고 저장합니다.' },
      { file: 'delete.png', title: '데이터 삭제 확인', description: '삭제할 공장명을 확인한 뒤 취소하거나 삭제를 진행합니다.' },
    ],
  },
  {
    id: 'csv', title: 'CSV 업로드',
    description: '데이터 관리의 CSV 업로드 탭에서 공장 데이터를 가져오고 처리 이력을 확인합니다.',
    screen: { file: 'csv.png', title: 'CSV 등록과 업로드 이력', description: '파일별 등록일, 신규·갱신 건수, 실패 건수와 처리 상태를 확인합니다.' }, modals: [],
  },
];
