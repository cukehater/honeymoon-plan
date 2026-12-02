# Progress

## 완료

- 2026-11-25 단일 운영자 전환: 로그인은 비밀번호만, `app_user`·`paid_by`·`created_by`·`checked_by` 제거(마이그레이션 0002, Neon 적용), 결제자·1인당 표시 제거. 브라우저로 로그인·체크리스트·지출 CRUD·CSV 확인.
- 2026-11-25 세션 쿠키 `secure`를 production에서만 켜도록 변경(`src/shared/lib/session/session.ts`). dev를 테일스케일 IP(HTTP)로 띄우면 로그인이 유지되지 않던 문제 해결.
- 2026-11-25 dev 서버를 LAN IP(192.168.x.x)로 접속하면 JS 청크가 cross-origin으로 차단돼 체크 등 클릭이 동작하지 않던 문제: `next.config.ts`에 `allowedDevOrigins` 추가.
- 2026-11-26 수기 준비물 메모를 체크리스트 그룹 5개(필수 · 상비, 전자기기, 세면 · 화장품, 옷, 기내 소지품, 항목 38개)로 추가. `seed-data.json`에 반영하고 Neon DB에는 일회성 INSERT(기존 데이터 변경 없음). 브라우저로 표시 확인.
- 2026-11-26 항공 예약 내역 5구간을 시드와 대조: 편명·시각·터미널·환승·타임존 모두 일치. 12/7 공항 이동 설명의 "14시간 비행"을 "12시간 비행"(CDG→ICN 12h20)으로 `seed-data.json`만 수정.
- 2026-11-26 예약 탭 항공권 KE901·KE902 설명에 좌석(38A·38B, 47A·47B) 추가. `seed-data.json` 수정, Neon DB `booking.detail` 2행 일회성 UPDATE.
- 2026-11-26 도루 밸리 투어 예약 설명에 집합·해산, 12/1 그룹 톡 장소 확정, 미니버스 시 08:00 볼사 궁전 안내로 정리(비용 문구 제외). `seed-data.json` 수정, Neon DB `booking.detail` 1행 일회성 UPDATE.
- 2026-11-26 결제 완료 예약 4건(항공 2,685,370원, 포르투 에어비앤비 478,062원, 도루 투어 395,000원, 카사 푸스터 982,119원), 여행자 보험 13,970원, 부엘링 수하물 123,100원, 사그라다 파밀리아 €52(환율 1,500 → 78,000원), 테일러스 74,525원, 렐루 서점 €31.90(47,850원)을 Neon DB `expense`에 일회성 INSERT(카드·원화, 날짜는 이용일). 시드에는 지출 데이터가 없어 반영 안 함.
- 2026-11-26 환율 설정 폼·`updateSetting` 액션·`getSettings` 제거. 유로 환율은 `FX_EUR_KRW = 1500` 상수(`src/entities/expense/model/budget.ts`)로 고정. DB `setting` 테이블과 시드 `settings.fx_eur_krw`는 남아 있으나 앱에서 읽지 않음. `pnpm check` 통과, `/expenses` 브라우저 확인(환율 카드 없음, 에러 0).
- 2026-11-26 `expense.prepaid` 컬럼 추가(마이그레이션 0003, Neon 적용). 사전 결제(항공·수하물·숙소·보험 5건)는 총 지출·항목별에는 포함, 일자별 내역·홈 '오늘 지출'·일정 탭 '이날 지출'(`day-view.tsx`)에서는 제외하고 경비 탭 '사전 결제' 카드로 따로 표시. 입력 폼에는 사전 결제 토글 없음(DB에서만 지정). dev 서버 재시작 후 `/expenses` 브라우저 확인(에러 0).
- 2026-11-26 일정 설명 51개를 줄 단위 불릿으로 재작성(`seed-data.json`, 사실 정보 유지). `src/shared/ui/bullet-list`(`BulletList`, `toBullets` + 테스트) 추가, 일정 타임라인·홈 '지금' 카드에서 점 목록으로 렌더. `pnpm check` 통과. Neon DB `itinerary_item.description` 51행 일회성 UPDATE(12/7 공항 이동의 "14시간 비행"도 새 문구로 교체).
- 2026-11-26 앱 아이콘·파비콘을 "포도송이 하트"(도루 포도알이 모여 하트, 버건디 `#6B1D38` 바탕에 크림 `#FBF3E8`)로 교체: `app/icon.svg`(작은 크기용 12알 버전), `app/favicon.ico`(16·32·48), `app/apple-icon.png`(180), `public/icons/` PWA 4종(any·maskable·monochrome). 화면 안 lucide 아이콘은 그대로. dev 서버(3001)에서 모든 아이콘 경로 200 확인.
- 2026-11-26 체크리스트 정리: '여행자 보험 가입'·'귀국 환승 65분 확인' 체크, '에어비앤비 무료 취소 기한'(기한 지남)·'멀티 어댑터는 필요 없음'(안내성)·'귀국편은 무게 여유 있게'·'카사 푸스터: 특별 요청 남기기'·'7~8착장'·기내 소지품 중복('간단 세안도구', '기초 제품')·'태블릿' 삭제, '여권 · 항공' 그룹(5개) 통째 삭제, '블랙 셔츠'·'블랙 드레스'를 '스냅 의상' 1개로 교체, 렐루·테일러스·도루 설명의 "완료(금액)" 문구 제거. Neon DB 일회성 UPDATE·DELETE(항목 54개). `seed-data.json` 체크리스트를 DB 체크 상태와 일치시킴(스크립트로 대조). `/checklist` 브라우저 확인(에러 0).
- 2026-11-26 일정 구멍 점검(리뷰 서브에이전트 검토) 결과 반영. 식당은 즉흥으로 가기로 해 식당 일정 7개(카자 게데스·타베르나·카페 산티아구·예트먼·카탈라나/타파스 24·세트 포르테스·보케리아 점심)와 포즈 일정 3개(1번 트램·마토지뉴스·포즈 해안)를 숨김(DB `hidden=true`, 시드에서는 삭제, 2026-12-02 이후 DB에서만 되살릴 수 있음). 12/3을 브런치 09:30 → 크루즈 10:30 → 휴식·단장 13:30 → 커플 스냅 16:00(세하 두 필라르 일몰, 작가 미예약) → 짐 싸기 18:00으로 재구성. 12/1 플로레스 출발 14:30, 12/6 16:45 바르셀로네타 해변 일몰 산책 추가, 12/7 보케리아 월요일 휴무 점포 안내, 12/5 메모의 사그라다 15:15 → 14:45 수정. 체크리스트에 '스냅 작가 · 12/3 16:00' 추가, 유로 현금 €400 이상으로 수정. Neon DB 일회성 UPDATE·INSERT 23건, `seed-data.json` 동기화. `pnpm check` 통과, `/itinerary/2026-12-03`·`2026-12-06` 브라우저 확인(에러 0). 예산(예트먼·세트 포르테스 항목 남음, 스냅·몬세라트 투어 없음)은 손대지 않음.
- 2026-11-27 e2e 전수검사(e2e-regression all) 후속 수정: 홈 D-day를 첫날 tz(리스본) 대신 한국 날짜로 계산(`daysUntil`, `src/shared/lib/trip-time`, 테스트 추가). 한국 0~9시에 하루 밀려 보이던 문제(11/27 00시에 D-4). `next.config.ts`에 `devIndicators: false`: 폰 폭에서 Next.js 개발 표시기가 홈 로그아웃 버튼을 덮음(dev 전용, 에러 오버레이는 유지). `pnpm check` 통과, 브라우저로 D-3·`?now=` 11/29 23:30 KST D-1·11/30 08:00 KST D-0, 로그아웃 실제 클릭 확인(에러 0).
- 2026-11-27 앱 이름을 "허니문 플래너"에서 "Honeymoon Plan"으로 통일: 기본 `<title>`(`root-layout.tsx`), PWA manifest `name`·`short_name`, 로그인 h1, e2e `home.spec.ts`. `pnpm check`·`pnpm test:e2e` 통과, `/login` h1·manifest 응답 확인.
- 2026-11-27 next-preset migrate 재적용: FSD 레이어 `src/_app`·`src/_pages`를 표준 이름 `src/app`·`src/pages`로 변경(`git mv`, 라우트 재수출 `@/app`·`@/pages`), 루트 `pages/README.md` 추가, steiger `typo-in-layer-name` 예외 제거. ESLint(`no-html-link-for-pages`를 루트 `pages/`로 한정)·commitlint·lint-staged(typecheck·steiger·knip을 lint-staged 안에서 커밋될 내용으로 검사)·husky pre-commit을 프리셋으로 교체. knip의 `public/sw.js` 예외는 유지(URL 문자열 등록이라 오탐). lucide-react·vitest·agent-browser·@types/react(-dom) 최신으로. verify.sh 전체 통과, `pnpm test:e2e` 통과, 주요 5개 라우트 브라우저 확인(에러 0).
- 2026-11-27 체크리스트 정리: '여권' 설명("가장 중요") 제거, '여권 사본'·'비상 현금' 삭제, '기내 소지품' 그룹 삭제 후 항목 이동(세면 · 화장품: 수건·마스크팩·립밤·머리끈 / 필수 · 상비: 물티슈·목베개·안대 / 옷: 모자). Neon DB 일회성 트랜잭션(UPDATE·DELETE), `seed-data.json` 동일하게 반영. 브라우저 확인은 안 함.
- 2026-11-27 경비 CSV 내보내기 제거: 경비 탭 헤더 CSV 버튼, `app/api/expenses.csv` 라우트, `src/app/api-routes`, `src/shared/lib/csv`(테스트 포함) 삭제.
- 2026-11-28 체크리스트 '멀티탭'(전자기기) 삭제. Neon DB 일회성 DELETE(id 42), `seed-data.json` 동일하게 반영.
- 2026-11-28 12/4 카사 바트요 일정 제외: 16:30 항목을 '그라시아 지구 골목 산책'(예약 불필요)으로 교체, 18:30 그라시아 거리 산책 설명에 바트요 외관 추가, 체크리스트 '카사 바트요 · 12/4 16:30' 삭제, 예산 '카사 바트요·카사 밀라' €150 → '카사 밀라' €70(추정). `seed-data.json` 수정, Neon DB 일회성 트랜잭션(itinerary_item 29·30 UPDATE, checklist_item 17 DELETE, budget_item 15 UPDATE).
- 2026-11-28 일정 전체 점검(서브에이전트) 결과를 `seed-data.json`에 반영: 12/2 비 대체안(환불 불가와 충돌) 제거, 12/3 스냅 비 대안을 같은 시간 실내 축소로, 12/1 테일러스 16:25 퇴장 메모, 12/6 몬세라트 합창 시각(11:00 미사 또는 12:00) 확인 메모, 12/4 루프탑 대안, 12/7 CDG 65분 환승 요령, 체크리스트 디너용 옷·관광세(에어비앤비 영수증 확인) 문구. 예산: 예트먼·세트 포르테스 삭제, 트램·산 파우 제외(구엘 €36), 도루 395,000원·보험 13,970원·렐루 €31.90 paid, 클레리구스 €20, 도루 현장 €130·몬세라트 €140·스냅 €400 추정 추가, 수하물 메모 정정, sortOrder 재번호. Neon DB 미반영. `pnpm check` 통과.
- 2026-11-28 구엘 공원 12/5 09:30 예약 완료: 일정 booking `done`, 체크리스트 체크. `seed-data.json`과 Neon DB(itinerary_item 33, checklist_item 18) 반영. 예산은 결제 금액을 몰라 추정 €36 그대로. 이후 €36 결제 확인: 예약 탭에 구엘 공원 추가(booking 12, 예약번호 ZBIH3109·입장 안내는 확인 메일 기준으로 추가), 예산 '구엘 공원·산 파우' → '구엘 공원' €36 paid(budget_item 16). 시드·DB 모두 반영, expense INSERT는 안 함.
- 2026-11-28 12/3 스냅 예약 반영: 13:30 준비 → 11:30 '가벼운 점심 · 숙소에서 스냅 준비'(13:40 출발), 16:00 스냅 → 14:00 '커플 스냅: 히베이라 광장 → 모루 정원'(1시간, 예약 완료), 체크리스트 '스냅 작가 · 12/3 14:00' 체크, 예약 탭 '커플 스냅 (포르투)' 추가(booking 13), 예산 스냅 €400 추정 → 예약금 100,000원 paid + 잔금 €170 추정(budget_item 22·23). 시드·Neon DB 반영(itinerary_item 52·53, checklist_item 69). 시간은 작가 최종 확정 대기.
- 2026-11-28 12/6 몬세라트를 에스파냐역 08:00 집합 투어로 수정: 조식 07:00(07:30 출발), 투어 08:00 + 관람권 1-1(1인 €13 당일 현금, 일요일이라 합창단 1-2 불가), 12:00 합창단 일정 제거(DB hidden, itinerary_item 42), 날 제목 '몬세라트 수도원과 검은 성모상', 체크리스트 투어·현금 설명, 예산 투어 €140 추정·관람권 €26 추가(DB에는 투어 추정도 새로 INSERT). 시드·Neon DB 반영. 투어 업체·가격·종료 시각 미정, 아직 미예약.
- 2026-11-28 12/6을 인디고트래블 몬세라트·시체스 하루 투어로 재구성: 07:00 조식(07:20 출발), 07:50 투어(에스파냐 광장 베네치안 탑 왼쪽, 몬세라트 10:00~13:00 자유), 14:50 시체스 자유시간 추가(DB itinerary_item 58), 14:30 휴식 → 18:00 에스파냐 광장 해산 → 호텔, 16:45 바르셀로네타 일몰 제거(DB hidden, 55), 날 제목·메모, 체크리스트·예산 이름 변경. 시드·Neon DB 반영. 투어 가격 미정(예산 €140 추정 유지), 아직 미예약.
- 2026-11-28 착장 정보가 없던 일정 7개(12/1 18:00, 12/2 17:00, 12/3 11:30·18:00, 12/6 07:00·18:00, 12/7 11:30)에 '착장:' 줄 추가. 시드·Neon DB(itinerary_item 14·17·52·54·40·43·47, 기존 설명 뒤에 덧붙임) 반영.
- 2026-11-28 12/7 카사 밀라 제외(마지막 날 여유): 10:00 일정 제거(DB hidden, itinerary_item 46), 09:30 '느긋한 조식 · 체크아웃 후 짐 맡기기'로 바꾸고 밀라·바트요 외관 구경 메모(itinerary_item 45, map_query null), 날 제목 '느긋한 마지막 아침, 그리고 귀국', 체크리스트 '카사 밀라 · 12/7 10:00'(checklist_item 21)·예산 '카사 밀라'(budget_item 15) 삭제. 시드·Neon DB 반영.
- 2026-11-28 몬세라트·시체스 투어 예약 완료(188,824원): 일정 booking `done`(itinerary_item 41), 체크리스트 체크(checklist_item 20), 예산 paid KRW 188,824(budget_item 24), 예약 탭 추가(booking 14, 예약번호 없음). 시드·Neon DB 반영.
- 2026-11-28 결제 완료 예약 3건 Neon DB `expense` 일회성 INSERT(카드, 이용일 기준, 예산 항목 연결): 구엘 공원 €36(환율 1,500 → 54,000원, id 15), 커플 스냅 예약금 100,000원(id 16), 몬세라트·시체스 투어 188,824원(id 17). 결제 수단은 카드로 가정. 시드에는 지출 데이터가 없어 반영 안 함.
- 2026-11-28 예약 탭 도루 밸리(booking 10, 기존 상품 페이지 링크 교체)·몬세라트·시체스(booking 14) `url`을 마이리얼트립 예약 내역(https://www.myrealtrip.com/reservations/list)으로. 시드·Neon DB 반영.
- 2026-11-29 12/6 몬세라트·시체스 투어 취소, 비 예보로 실내 일정 교체: 09:30 느긋한 조식 → 11:00 피카소 미술관(첫째 주 일요일 무료·사전 예약, 보른 점심 즉흥) → 15:30 AIRE 고대 목욕탕 커플 스파(Couples Escape 90분 2인 €158) → 18:00 택시로 호텔 → 20:00 그라시아 저녁(유지). itinerary_item 40·41·58·43 UPDATE(41·58 booking `required`), 날 제목·메모 변경. 예약 탭 booking 14, 지출 expense 17(188,824원), 예산 budget_item 24·25 DELETE, 예산 '커플 스파 (AIRE)' €158 추정 INSERT. 체크리스트 checklist_item 20 → '피카소 미술관 · 12/6 11:00'(미체크), '커플 스파 AIRE · 12/6 15:30' INSERT, 유로 현금 설명에서 몬세라트 €26 제거. 시드·Neon DB 반영 후 대조 일치. `pnpm check` 통과, `/itinerary/2026-12-06`·`/bookings`·`/checklist`·`/expenses` 브라우저 확인(에러 0).
- 2026-11-30 인천→파리→포르투 위탁 수하물 €125 결제: Neon DB `expense` INSERT(id 18, 11/30, air, 환율 1,500 → 187,500원, 카드 가정, prepaid, budget_item 2 연결), 체크리스트 '인천 → 파리 → 포르투'(checklist_item 1) 체크, 예산 '위탁 수하물 추가 (전 구간)' 메모에 결제 내역 추가(추정 €350 유지). 시드에는 체크·메모만 반영.
- 2026-11-30 인천공항 공항버스 32,000원(transport)·푸드코트 27,500원(food) Neon DB `expense` INSERT(11/30, 포르투, 카드 가정, prepaid 아님, 예산 연결 없음).
- 2026-11-30 인천공항 크리스피크림 9,200원(food) Neon DB `expense` INSERT(id 21, 같은 기준).
- 2026-11-30 인천공항 편의점 칫솔세트 7,500원(shopping) Neon DB `expense` INSERT(id 22, 같은 기준).
- 2026-11-30 포르투 공항 → 숙소 이동 €13.98(transport) Neon DB `expense` INSERT(환율 1,500 → 20,970원, 카드 가정, 예산 '포르투 공항 왕복·우버' budget_item 17 연결).
- 2026-12-01 지출 → 일정 연결(`expense.itinerary_item_id`) 누락 13건 Neon DB UPDATE: 도루(6→16), 사그라다(10→36), 테일러스(11→12), 렐루(12→6), 구엘(15→33), 스냅 예약금(16→53), 부엘링 수하물(9→26), 위탁 수하물·인천공항 버스·푸드코트·크리스피크림·칫솔(18~22→1 인천 출발편), 포르투 공항→숙소(24→4). 항공권 5구간·에어비앤비 4박·카사 푸스터 3박·보험(4·5·7·8)도 이어서 연결: 항공권·보험 → 1(인천 출발편), 에어비앤비 → 5(11/30 체크인), 카사 푸스터 → 27(12/4 공항 → 카사 푸스터). 연결 안 된 지출 0건.
- 2026-12-01 12/1 식당 추가(사용자 맛집 목록에서 동선 기준): 12:30 점심 카페 산티아구(프란세지냐, 숨김이던 itinerary_item 9 재사용), 16:30 갈로 그리지오 화덕피자 포장 → 모루 정원(62 INSERT), 20:00 저녁 메이아 나우 본점·예약 권장 `required`, 대안 타임아웃 마켓 지점(숨김이던 15 재사용). 모루(13)·휴식(14) sortOrder +1. map_query는 원어 상호+주소로 지정. 시드·Neon DB 반영. 볼량 시장은 공휴일 휴무라 제외, 세 곳 모두 공휴일 영업 미확인.
- 2026-12-01 오전 커피·크루아상·에그타르트 €6.25(food) Neon DB `expense` INSERT(id 25, 환율 1,500 → 9,375원, 카드 가정, itinerary_item 8 만테이가리아 연결). 이후 실제 장소가 나타 리스보아(R. das Flores 291)로 확인돼 12/1 08:30 '아침: 나타 리스보아' INSERT(itinerary_item 63, 12/1 나머지 sortOrder +1), expense 25 제목 변경·63으로 재연결. 시드·Neon DB 반영.
- 2026-12-01 클레리구스 탑 미방문(유료), 성당만 관람: itinerary_item 7 제목·설명·map_query 변경, 시드는 예산 '클레리구스 탑' €20 추정 DELETE, Neon DB는 예산 '렐루 서점·클레리구스 탑' €40 추정(budget_item 13)을 '렐루 서점' €31.90 paid로 UPDATE(expense 12가 이미 연결). 확인 결과 DB 예산은 2026-11-28 시드 일괄 정리(예트먼·세트 포르테스 삭제, 도루 395,000원 paid, 보험 13,970원 paid 등)가 아직 미반영 → 시드와 불일치.
- 2026-12-01 11:00 노르말(Normal) 쇼핑 €18.60: 일정 INSERT(itinerary_item 64, 이후 sortOrder +1), 지출 INSERT(expense 26, shopping, 환율 1,500 → 27,900원, 카드 가정, 64 연결). 시드에는 일정만 반영.
- 2026-12-01 만테이가리아 €7.30: 일정 시각 11:00 → 11:10(itinerary_item 8, 시드·DB), 지출 INSERT(food, 10,950원, 카드 가정, 8 연결).
- 2026-12-01 오후 동선 변경: 13:45 상벤투역·대성당 → 13:30 '숙소에서 휴식 (가는 길에 상벤투역 아줄레주)'(itinerary_item 10, rest, map_query null, 대성당 제외), 14:30 강변 산책 → 14:35 '숙소 → 플로레스 거리 → 히베이라 강변 → 다리 하층으로 테일러스 (도보)'(11, map_query 테일러스 주소). 시드·Neon DB 반영.
- 2026-12-01 카페 산티아구 점심 €18.80 지출 INSERT(food, 28,200원, 카드 가정, itinerary_item 9 연결).
- 2026-12-01 마시모두띠 가죽자켓 €269.70 지출 INSERT(shopping, 404,550원, 카드 가정, itinerary_item 10 숙소 휴식(가는 길) 연결). 택스프리 서류 받음 → expense 29 tax_free_status `form`, tax_free_minor 3500(추정), memo 기록. 앱 UI는 아직 택스프리 필드를 안 씀.
- 2026-12-01 12/1 16:30 갈로 그리지오 피자 포장 일정 제외: 시드에서 삭제, Neon DB hidden(itinerary_item 62), 이후 sortOrder -1.
- 2026-12-02 테일러스 이어폰 €2.50 지출 INSERT(12/1, tour, 3,750원, 카드 가정, itinerary_item 12 연결).
- 2026-12-01 메이아 나우 12/2로 예약 완료(사용자): itinerary_item 15를 12/2 19:00·booking `done`으로 이동, 예약 탭 booking 16 INSERT(예약번호 없음). 결제 없어 예산·지출 없음. 12/1 20:00 대체 저녁 '임파르 플로레스' INSERT(65, 대안 포엔트 바이 발라두를 설명에). 시드·Neon DB 반영.
- 2026-12-01 임파르 플로레스 저녁 €47 지출 INSERT(food, 70,500원, 카드 가정, itinerary_item 65 연결).
- 2026-12-01 슈퍼마켓 생수 €2 지출 INSERT(food, 3,000원, 카드 가정, 저녁 후라 itinerary_item 65 연결).
- 2026-12-01 ATM 인출 수수료 €4.95 지출 INSERT(etc, 7,425원, itinerary_item 16 도루 투어 연결). 인출한 현금 자체는 지출 아님, 12/2 현장 결제 때 cash로 기록.
- 2026-12-01 도루 투어 현장 시음·점심 €130 지출 INSERT(12/2, tour, cash, 195,000원, itinerary_item 16 연결, 예산 연결 없음: DB 예산에 해당 항목 없음). 시드 예산 '도루 투어 현장 시음·점심' paid.
- 2026-12-01 12/2 투어 종료 후 일정: 17:00 항목 제목 '포르투 대성당에서 투어 종료'(itinerary_item 17), 17:15 'ATM 인출(스냅 잔금 €150) · 노르말 뒤꿈치 패드 → 숙소에서 휴식' INSERT, 메이아 나우 sortOrder 4. 시드·Neon DB 반영. 예산 스냅 잔금은 €170 추정이라 €150과 차이.
- 2026-12-02 12/1 실제 동선 반영: 알마스 성당까지만(산타 카타리나 거리 생략, itinerary_item 8 제목·map_query 'Capela das Almas Porto'), 상벤투역 아줄레주 생략(9·10), 모루 정원 일몰 → 히베이라 강변 일몰(13 제목·설명·map_query 'Cais da Ribeira Porto'), 테일러스(12)·숙소 휴식(14) 설명에서 모루 정원·다리 상층 문구 제거. 시드·Neon DB 반영. 12/2 17:15 ATM을 노보 방쿠로(66, map_query 'Novo Banco Porto').
- 2026-12-02 12/1 13:00 '산타 카타리나 거리 구경·쇼핑 (마시모 두띠)' INSERT(itinerary_item 67, map_query 'Rua de Santa Catarina Porto', 이후 sortOrder +1), expense 29 연결을 10 → 67로 변경, 8번 설명 '점심 후 들름'. 시드·Neon DB 반영. 매장 위치가 산타 카타리나 거리라는 건 추정.
- 2026-12-02 12/1 알마스 성당도 안 감: itinerary_item 8 제목 '만테이가리아 에그타르트', 설명·map_query 'Manteigaria Porto', 9번 설명에서 알마스 성당 문구 제거. 시드·Neon DB 반영.
- 2026-12-02 일정 설명에서 실제 지출 금액·'안 감/생략/대체' 문구 제거, 사전 안내 정보로 교체(itinerary_item 63, 7, 64, 8, 67, 13, 65). 시드·Neon DB 반영.
- 2026-12-02 일정 설명 규칙 문서 `docs/itinerary-description-rules.md` 작성, AGENTS.md '데이터 규칙'에 링크.
- 2026-12-02 일정에서 뺀 곳·식당을 `docs/todo-skipped.md`로 정리(시드 git 이력·DB hidden 항목 기준).
- 2026-12-02 `docs/todo-skipped.md`에서 유료 볼거리 8개 삭제(클레리구스 탑, 1번 트램, 카사 바트요, 카사 밀라, 산 파우, 몬세라트, 시체스 투어, AIRE 스파). 식당은 유지.
- 2026-12-02 `docs/todo-skipped.md`에 카사 바트요·카사 밀라·산 파우 복원.
- 2026-12-02 AGENTS.md '데이터 규칙'에 빈 시간 추천 우선순위(현 위치 접근성 → todo-skipped → 자유)와 확정 시 todo-skipped 항목 삭제 규칙 추가.
- 2026-12-01 12/5 FC 바르셀로나 vs 셀타 비고(라리가, 21:00 킥오프, Spotify Camp Nou) 예매 349,373원 반영: 일정 20:00 항목 INSERT(itinerary_item 59, booking `done`, map_query 'Spotify Camp Nou Barcelona'), 18:30 크리스마스 마켓에 19:30 출발 메모(38), 날 제목·메모 변경, 체크리스트 '바르사 vs 셀타 비고 · 12/5 21:00' 체크(checklist_item 71), 예산 paid KRW(budget_item 27), 예약 탭(booking 15, 예약번호 없음), 지출(expense 23, tour, 카드 가정). 시드·Neon DB 반영. 킥오프 시각은 웹 기사 기준(일부 사이트는 12/6로 표기) → 구단 앱 확인 필요.
- 2026-12-01 12/5 저녁 → 12/6 재배치, 커플 스파 취소: 12/5 연못 17:15 → 17:00(37), 17:30 택시로 호텔 휴식 INSERT(60), 경기 설명을 호텔 19:30 출발·경기장 주변 저녁으로(59). 크리스마스 마켓을 12/6 14:30으로 이동(38). 12/6 16:00 엘 코르테 잉글레스·그라시아 거리 쇼핑 INSERT(61, map_query 'El Corte Inglés Plaça de Catalunya Barcelona'), AIRE 스파 hidden(58), 호텔 휴식(43)·저녁(44) 순서 조정, 피카소 점심 문구. 체크리스트 AIRE(checklist_item 70)·예산 AIRE(budget_item 26) DELETE. 12/6 알림(day_alert 3)·날 제목·메모를 "상점 영업 허용일(가게마다 선택), 보케리아 휴무"로 정정. 시드·Neon DB 반영. 산타 루시아 마켓 2026 일정은 공식 발표 전(작년 기준 매일 10:00~21:00).
- 2026-12-02 지출 설명(memo)에서 결제수단 문구 제거: expense 6 '현장 현금 €130 별도' → '현장 €130 별도'(Neon DB UPDATE). 앞으로 지출 memo·제목에 카드·현금 등 결제수단을 적지 않음(`method` 컬럼에만).
- 2026-12-02 경비 탭 지출 내역을 날짜 오름차순으로(같은 날은 입력 순): `expenses-page.tsx` orderBy asc, 날짜 그룹 `.reverse()` 제거. 사전 결제 카드도 같은 순서. `pnpm check` 통과, `/expenses` 브라우저 확인(11/30 → 12/5, 에러 0).
- 2026-12-02 경비 탭 날짜별 지출을 타임라인 순으로: 같은 날 일정에 연결된 지출은 일정 `startTime`·`sortOrder` 순, 연결 안 됐거나 다른 날 일정에 연결된 지출(예: 12/1 ATM 수수료 → 12/2 도루)은 그 뒤 입력 순. 목록 행 부제의 결제수단(카드·현금) 표시 제거, memo만 표시. `pnpm check` 통과, `/expenses` 브라우저 확인(에러 0).
- 2026-12-02 지출 memo에서 예약번호 제거(Neon DB UPDATE, expense 4·5·7·10·11·12·15). 예약번호는 예약 탭(`booking.refCode`)에만 둠.
- 2026-12-02 일정 탭의 등록·수정 기능 제거(사용자가 직접 편집하지 않음): `src/pages/itinerary/api/actions.ts`(updateItineraryItem·setItineraryItemHidden·createItineraryItem), `ui/item-editor.tsx`(항목 편집·일정 추가 폼·숨김 버튼) 삭제, 하루 화면의 "숨긴 항목" 카드 제거(숨긴 항목은 계속 안 보임). 이로 인해 안 쓰이게 된 export(`tripDay` db 재수출, `secondaryButton`, `FormStateType` 재수출) 정리. 일정 데이터는 시드·DB로만 관리, 숨긴 항목(`hidden=true`)도 DB에서만 복원. `pnpm check` 통과, `/itinerary`·`/itinerary/2026-12-01` 브라우저 확인(폼 0, 에러 0).

## 진행 중

- 12/7 마시모두띠 택스프리(expense 29) 세관 확인: EU 마지막 출국지(CDG 추정, 환승 65분)에서 가능한지 출국 전 확인(사용자).
- 12/6 피카소 미술관 무료 예약 대기(사용자). 예약하면 booking `done`·예약 탭 반영. 투어 환불 여부는 확인 안 함.

## 막힌 것 / 결정 필요

- 로그인(비밀번호만) e2e 테스트 추가 여부 미정.

- e2e 전수검사(2026-11-25)에서 확인 필요 1건: 없는 지출·날짜 경로가 not-found 화면이지만 HTTP 200을 반환함. 2026-11-27 확인: `cacheComponents` 사용 시 요청 시점 DB 조회 후 `notFound()`는 셸 전송 뒤라 200 유지가 Next.js 16 동작(`node_modules/next/dist/docs/01-app/03-api-reference/03-file-conventions/loading.md` Status codes). `noindex`는 자동 삽입. 고치려면 proxy에서 DB 조회 후 404 또는 cacheComponents 해제 필요 → 보류.
- 지출 추가 도시 기본값이 일정 항목이 아니라 그날 도시를 따름(11/30 CDG 환승도 포르투). 항목별 도시 정보가 없어 보류.
- 2026-12-02 일정 설명 섹션화: 안내(머리줄 없음) → `[예약]`·`[팁]`·`[착장]`·`[준비물]` 형식을 `docs/itinerary-description-rules.md`에 규칙으로 등록. `src/shared/ui/bullet-list`에 `toSections`(+테스트)·`SectionList` 추가, 일정 타임라인은 섹션별 제목+점 목록, 홈 '지금' 카드는 첫 섹션(보통 안내)만. 일정 52개 설명을 형식대로 재작성(사실 유지, 렐루·테일러스·도루 결제 금액, 스냅 예약금 금액 문구 제거, 현장에서 낼 금액(도루 €65·스냅 잔금 €170)은 사전 정보라 유지). `seed-data.json` 수정, Neon DB `itinerary_item.description` 49행 일회성 UPDATE(나머지 3행은 내용 동일), 시드와 대조 일치.
- 2026-12-02 dev 서버를 테일스케일 IP(`http://100.64.18.100:3030`)로 접속할 수 있게 `next.config.ts` `allowedDevOrigins`에 `100.64.18.100` 추가(LAN과 같은 cross-origin 청크 차단 방지). 브라우저로 `/login` 접속, 콘솔 에러 0.
- 2026-12-02 일정 설명에서 이동 정보 제거(사용자 요청): `[이동]` 섹션 28개 삭제, 섹션 목록·규칙 문서에서 이동 제외하고 '넣지 않는 것'에 추가. 항공 도착 시각·환승 터미널·투어 집합 장소는 일정 내용이라 유지. 시드·Neon DB 반영.
- 2026-12-02 메이아 나우 예약자명 Marco Kim: 일정 설명 [예약](itinerary_item 15)·예약 탭 detail(booking 16)에 추가. 시드·Neon DB 반영.
- 2026-12-02 사용자 맛집 목록을 `docs/restaurants.md`로 정리: 포르투 8곳(다녀온 Manteigaria·Cafe Santiago·Impar Flores 제외, 메이아 나우는 예약됨 표시)·바르셀로나 12곳에 주소·OSM 좌표·영업시간·휴무·출처 신뢰도, 숙소·주요 지점 기준 거리표. Pimienta Rosa·Perromedio는 그라나다 식당으로 확인돼 추천 제외. 추천 규칙(영업 중·거리순, 다녀온 곳 즉시 삭제)을 AGENTS.md 데이터 규칙·문서 머리말·메모리에 등록. 영업시간은 리스팅 기준이라 공휴일 변동 미확인.
- 2026-12-02 12/2 ATM·노르말 일정을 메이아 나우 가는 길로: 17:15 → 18:15, 제목 '메이아 나우 가는 길: ATM 인출(스냅 잔금 €150) · 노르말 뒤꿈치 패드', 설명의 숙소 휴식 문구 교체(itinerary_item 66). 시드·Neon DB 반영.
- 2026-12-02 12/3 11:30 가벼운 점심을 맥도날드 임페리얼(McDonald's Imperial, 리베르다드 광장)로: 제목·설명 변경, map_query 추가(itinerary_item 52). 영업 11:00–23:00은 Visit Porto 기준(일부 요일만 확인). 시드·Neon DB 반영.
- 2026-12-02 12/3 10:30 6개 다리 크루즈 제외(사용자): 시드에서 삭제·DB hidden(itinerary_item 20), 12/3 sortOrder 재번호(52·53·54), 날 제목 '느긋한 아침과 커플 스냅', 예산 크루즈 항목 삭제(시드 '6개 다리 크루즈' €48 추정, DB budget_item 14 '6개 다리 크루즈·1번 트램'), `docs/todo-skipped.md`에 추가. 시드·Neon DB 반영.
- 2026-12-02 12/3 오전 재구성: 09:30 '느긋한 브런치' → '브런치: 마제스틱 카페'(itinerary_item 19, map_query 추가), 10:20 알마스 성당(68)·10:40 볼량 시장(69)·11:05 상벤투역 아줄레주(70) INSERT, 이후 sortOrder +3. `docs/todo-skipped.md`에서 알마스·상벤투·마제스틱 삭제(볼량 시장은 `docs/restaurants.md` 규칙대로 방문 후 삭제). 시드·Neon DB 반영.
- 2026-12-02 도루 투어 중 아마란트 레스토랑 아침(커피·토스트) €8.50 지출 INSERT(food, 12,750원, 카드 가정, itinerary_item 16 연결). 기존 투어 일정에 연결해 일정 추가 없음, 예약 무관.
- 2026-12-02 메이아 나우 저녁 예약 취소: 일정 15 숨김, 예약 16 삭제(DB), 시드에서 일정·예약 제거. docs/restaurants.md는 '예약 취소(방문 안 함)'로 바꿔 다시 추천 후보로 둠. 일정 66(ATM·노르말)은 안 한 것으로 보여 남겨 둠, 사용자 확인 필요.
