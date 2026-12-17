import { useState } from "react";
import { Archive, ArrowRight, Copy, Heart, MoreHorizontal, Pencil, Plus, Search, Settings2, Trash2 } from "lucide-react";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Combobox,
  Dialog,
  DropdownMenu,
  IconButton,
  OtpField,
  PasswordField,
  Popover,
  Progress,
  RadioCards,
  ResponsiveSheet,
  SearchField,
  SegmentedControl,
  Select,
  Sheet,
  Skeleton,
  Spinner,
  Stat,
  Switch,
  Table,
  TabPanel,
  Tabs,
  Tag,
  Textarea,
  TextField,
  TextLink,
  Tooltip,
  toast,
  type Column,
} from "@kit/index";
import { Demo, Section } from "./App";

const banks = ["KB국민은행", "신한은행", "하나은행", "우리은행", "NH농협은행", "IBK기업은행", "카카오뱅크", "토스뱅크", "케이뱅크", "SC제일은행", "부산은행", "대구은행", "광주은행", "제주은행", "전북은행", "경남은행", "새마을금고", "신협", "우체국"];

type Member = { id: string; name: string; role: string; projects: number; joined: string };
const members: Member[] = [
  { id: "m1", name: "김하늘", role: "디자이너", projects: 4, joined: "2026-03-02" },
  { id: "m2", name: "박도윤", role: "개발자", projects: 7, joined: "2025-11-17" },
  { id: "m3", name: "이서연", role: "기획자", projects: 2, joined: "2026-08-21" },
];
const memberCols: Column<Member>[] = [
  { key: "name", header: "이름", sortValue: (r) => r.name },
  { key: "role", header: "역할" },
  { key: "projects", header: "프로젝트", align: "end", sortValue: (r) => r.projects, cell: (r) => `${r.projects}개` },
  { key: "joined", header: "합류일", sortValue: (r) => r.joined, cell: (r) => r.joined.replaceAll("-", ". ") + "." },
];

export function ComponentsSection() {
  const [tab, setTab] = useState<"all" | "open" | "done">("all");
  const [period, setPeriod] = useState<"d" | "w" | "m">("w");
  const [plan, setPlan] = useState("pro");
  const [otp, setOtp] = useState("58");
  const [dialog, setDialog] = useState(false);
  const [sheet, setSheet] = useState(false);
  const [rsheet, setRsheet] = useState(false);
  const [loading, setLoading] = useState(false);
  const [q, setQ] = useState("");
  const [bank, setBank] = useState<string | null>(null);
  const [tags, setTags] = useState<Set<string>>(new Set(["디자인"]));
  const [picked, setPicked] = useState<Set<string>>(new Set());

  const toggleTag = (t: string) =>
    setTags((prev) => {
      const next = new Set(prev);
      if (next.has(t)) next.delete(t);
      else next.add(t);
      return next;
    });

  return (
    <Section id="components" title="컴포넌트" lead="모든 컴포넌트는 키보드로 쓸 수 있고, 누르는 영역이 44px 이상이며, 밝음·어두움과 움직임 등급을 따라요.">
      <div className="gap-14 lg:columns-2 [&>*]:mb-14 [&>*]:break-inside-avoid">
        <Demo title="Button" note="주요 버튼만 블록 높이를 가져요(누르면 면 속으로 들어가요). 한 화면에 주요 버튼은 하나예요" className="lg:[column-span:all]">
          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap items-center gap-3">
              <Button>저장하기</Button>
              <Button variant="secondary">취소</Button>
              <Button variant="soft" leading={<Plus className="size-4" aria-hidden="true" />}>
                항목 추가
              </Button>
              <Button variant="ghost">더 보기</Button>
              <Button variant="danger" leading={<Trash2 className="size-4" aria-hidden="true" />}>
                삭제
              </Button>
              <Button disabled>비활성</Button>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Button variant="secondary" size="sm">작게 sm</Button>
              <Button variant="secondary" size="md">보통 md</Button>
              <Button variant="secondary" size="lg" trailing={<ArrowRight className="size-4" aria-hidden="true" />}>
                크게 lg
              </Button>
              <Button variant="secondary" size="xl">아주 크게 xl</Button>
              <Button
                variant="secondary"
                loading={loading}
                onClick={() => {
                  setLoading(true);
                  window.setTimeout(() => setLoading(false), 1800);
                }}
              >
                {loading ? "보내는 중" : "눌러서 진행 상태 보기"}
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Tooltip label="검색">
                <IconButton label="검색" icon={<Search className="size-5" aria-hidden="true" />} />
              </Tooltip>
              <Tooltip label="좋아요">
                <IconButton label="좋아요" variant="soft" icon={<Heart className="size-5" aria-hidden="true" />} />
              </Tooltip>
              <Tooltip label="설정">
                <IconButton label="설정" variant="secondary" icon={<Settings2 className="size-5" aria-hidden="true" />} />
              </Tooltip>
              <p className="ml-2 text-body-sm text-fg-muted">마우스를 올리거나 Tab으로 가면 이름이 떠요(Tooltip)</p>
            </div>
          </div>
        </Demo>

        <Demo title="TextField · Select" note="이름표는 항상 보여요. 오류는 칸 바로 아래에 원인과 고칠 방법으로 써요">
          <div className="flex flex-col gap-4">
            <TextField label="프로젝트 이름" name="demo-name" placeholder="예: 5812 랜딩" hint="나중에 바꿀 수 있어요." />
            <TextField label="웹사이트" name="demo-url" defaultValue="5812labs" error="https:// 로 시작하는 주소를 입력해 주세요." />
            <PasswordField label="비밀번호" name="demo-pw" autoComplete="new-password" />
            <Select label="지역" name="demo-region" defaultValue="seoul">
              <option value="seoul">서울</option>
              <option value="busan">부산</option>
              <option value="jeju">제주</option>
            </Select>
            <TextField label="비활성" name="demo-disabled" disabled defaultValue="바꿀 수 없음" />
          </div>
        </Demo>

        <Demo title="Textarea · SearchField · Combobox" note="긴 목록은 쳐서 찾아 고르는 Combobox(Base UI). 20개 이하는 Select가 나아요">
          <div className="flex flex-col gap-4">
            <SearchField label="회원 검색" placeholder="이름이나 이메일" value={q} onValueChange={setQ} />
            <Combobox label="입금 은행" name="demo-bank" items={banks} value={bank} onValueChange={setBank} placeholder="은행 이름을 입력해 주세요" />
            <Textarea label="문의 내용" name="demo-msg" maxLength={500} hint="받은 문의는 영업일 하루 안에 답해요." placeholder="어떤 화면에서 무엇을 하다가 생긴 일인지 적어 주세요" />
          </div>
        </Demo>

        <Demo title="선택 컨트롤" note="Checkbox · Switch(즉시 적용) · RadioCards · SegmentedControl · 인증번호">
          <div className="flex flex-col gap-6">
            <Checkbox label="이번 주 소식 받기" description="매주 월요일 한 번" defaultChecked />
            <Switch label="자동 저장" description="입력할 때마다 저장해요" defaultChecked />
            <SegmentedControl
              label="기간"
              value={period}
              onChange={setPeriod}
              options={[
                { value: "d", label: "일" },
                { value: "w", label: "주" },
                { value: "m", label: "월" },
              ]}
            />
            <RadioCards
              legend="요금제"
              name="demo-plan"
              value={plan}
              onChange={setPlan}
              options={[
                { value: "free", label: "무료", description: "프로젝트 1개", aside: <span className="text-label-md nums">0원</span> },
                { value: "pro", label: "프로", description: "프로젝트 무제한 · 팀 5명", aside: <span className="text-label-md nums">월 1만 9천 원</span> },
              ]}
            />
            <OtpField label="인증번호" value={otp} onChange={setOtp} hint="붙여넣기와 문자 자동 채움이 돼요" />
          </div>
        </Demo>

        <Demo title="Tag · TextLink" note="필터는 누르는 Tag, 고른 값은 지우는 Tag. 글 안 링크는 밑줄을 유지해요">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2" role="group" aria-label="분야 필터">
              {["디자인", "개발", "기획", "마케팅"].map((t) => (
                <Tag key={t} selected={tags.has(t)} onToggle={() => toggleTag(t)}>
                  {t}
                </Tag>
              ))}
            </div>
            <div className="flex flex-wrap gap-2">
              {[...tags].map((t) => (
                <Tag key={t} onRemove={() => toggleTag(t)}>
                  {t}
                </Tag>
              ))}
              {tags.size === 0 && <p className="text-body-sm text-fg-muted">고른 분야가 없어요.</p>}
            </div>
            <p className="text-body-md">
              자세한 기준은 <TextLink href="#motion">움직임 규칙</TextLink>과 <TextLink href="https://www.w3.org/TR/WCAG22/" external>WCAG 2.2</TextLink>를 따라요.
            </p>
          </div>
        </Demo>

        <Demo title="Tabs" note="화살표·Home·End로 옮겨 가요. 선택 표시줄이 미끄러져요(움직임 기본 등급)">
          <Tabs
            label="작업"
            value={tab}
            onChange={setTab}
            items={[
              { value: "all", label: "전체", badge: <Badge>12</Badge> },
              { value: "open", label: "진행 중" },
              { value: "done", label: "완료" },
            ]}
          />
          <TabPanel hidden={false} className="pt-4">
            <p className="text-body-md nums">{tab === "all" ? "작업 12건 · 진행 중 5건 · 완료 7건" : tab === "open" ? "진행 중인 작업 5건 · 가장 급한 일은 오늘 마감이에요" : "완료한 작업 7건 · 이번 주에 3건을 끝냈어요"}</p>
          </TabPanel>
        </Demo>

        <Demo title="상태 표시" note="Badge · Alert · Progress · Spinner · Skeleton">
          <div className="flex flex-col gap-4">
            <div className="flex flex-wrap gap-2">
              <Badge>기본</Badge>
              <Badge tone="primary">새 기능</Badge>
              <Badge tone="success" dot>
                운영 중
              </Badge>
              <Badge tone="warning" dot>
                점검 예정
              </Badge>
              <Badge tone="danger" dot>
                중단
              </Badge>
            </div>
            <Alert tone="warning" title="결제 카드가 곧 만료돼요">
              12월 31일이 지나면 자동 결제가 멈춰요.
            </Alert>
            <Alert tone="danger" title="저장하지 못했어요" action={<Button size="sm" variant="secondary">다시 시도</Button>}>
              연결이 끊겼어요. 입력한 내용은 이 기기에 남아 있어요.
            </Alert>
            <div className="flex items-center gap-4">
              <Progress value={64} label="사진 올리는 중" />
              <Spinner label="목록을 불러오는 중" />
            </div>
            <Progress label="파일을 정리하는 중" />
            <div className="flex items-center gap-3" aria-busy="true">
              <Skeleton className="size-10 rounded-full" />
              <div className="flex flex-1 flex-col gap-2">
                <Skeleton className="h-3.5 w-1/3" />
                <Skeleton className="h-3 w-2/3" />
              </div>
            </div>
          </div>
        </Demo>

        <Demo title="Accordion" note="하나만 열려요. 닫힌 내용도 브라우저 찾기(Ctrl+F)로 찾을 수 있어요">
          <Accordion
            items={[
              { id: "a1", title: "결제 영수증은 어디서 받나요?", content: "설정 → 결제 내역에서 건마다 영수증을 내려받을 수 있어요." },
              { id: "a2", title: "팀원을 몇 명까지 초대할 수 있나요?", content: "무료 요금제는 1명, 프로 요금제는 5명까지예요." },
              { id: "a3", title: "탈퇴하면 프로젝트는 어떻게 되나요?", content: "탈퇴하는 즉시 모든 프로젝트와 기록이 지워지고 되돌릴 수 없어요." },
            ]}
          />
        </Demo>

        <Demo title="Card · Avatar · Stat" note="카드 3종: plain(기본) · block(강조, 화면에 1~2개) · sunken(요약)">
          <div className="grid gap-4 sm:grid-cols-3">
            <Card className="p-4">
              <Stat label="이번 주 방문" value="12,480" delta={{ value: "8.2%", up: true }} />
            </Card>
            <Card tone="block" className="p-4">
              <Stat label="전환율" value="3.4%" delta={{ value: "0.3%p", up: false }} />
            </Card>
            <Card tone="sunken" className="flex items-center gap-3 p-4">
              <Avatar name="김하늘" />
              <div>
                <p className="text-title-sm">김하늘</p>
                <p className="text-caption text-fg-muted">디자이너</p>
              </div>
            </Card>
          </div>
        </Demo>

        <Demo title="Table" note="머리글을 눌러 정렬해요. 놓인 자리가 672px보다 좁으면 카드 목록으로 바뀌어요" className="lg:[column-span:all] lg:mt-14">
          <Table caption="팀원" columns={memberCols} rows={members} selectable selected={picked} onSelectedChange={setPicked} />
          <p className="mt-3 text-body-sm text-fg-muted nums" aria-live="polite">
            {picked.size ? `${picked.size}명을 골랐어요` : "고른 사람이 없어요"}
          </p>
        </Demo>

        <Demo title="떠 있는 층" note="Popover · DropdownMenu(Base UI). 확대 기준점은 누른 버튼 쪽이에요" className="lg:[column-span:all]">
          <div className="flex flex-wrap items-center gap-3">
            <Popover
              trigger={<Button variant="secondary">공유 설정</Button>}
              title="링크가 있는 사람"
              description="링크를 받은 사람은 로그인 없이 볼 수 있어요. 고칠 수는 없어요."
            >
              <Switch label="링크 공유 켜기" defaultChecked />
            </Popover>
            <DropdownMenu
              label="프로젝트 메뉴"
              trigger={<IconButton label="프로젝트 메뉴" variant="secondary" icon={<MoreHorizontal className="size-5" aria-hidden="true" />} />}
              items={[
                { label: "이름 바꾸기", icon: <Pencil className="size-4" />, onSelect: () => toast("이름 바꾸기를 골랐어요") },
                { label: "복제", icon: <Copy className="size-4" />, onSelect: () => toast("프로젝트를 복제했어요") },
                { label: "보관", icon: <Archive className="size-4" />, onSelect: () => toast("보관했어요", { action: { label: "실행 취소", onClick: () => toast("되돌렸어요") } }) },
                "separator",
                { label: "삭제", icon: <Trash2 className="size-4" />, danger: true, onSelect: () => setDialog(true) },
              ]}
            />
          </div>
        </Demo>

        <Demo title="Dialog · Sheet · ResponsiveSheet · Toast" note="Dialog·Sheet는 브라우저 기본 dialog를 써요(초점 가둠, Esc, 뒤 화면 비활성). ResponsiveSheet는 넓으면 대화상자, 좁으면 아래 시트예요" className="lg:[column-span:all]">
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => setDialog(true)}>
              대화상자 열기
            </Button>
            <Button variant="secondary" onClick={() => setSheet(true)}>
              아래 시트 열기
            </Button>
            <Button variant="secondary" onClick={() => setRsheet(true)}>
              화면에 맞춰 열기
            </Button>
            <Button variant="secondary" onClick={() => toast("저장했어요", { tone: "success" })}>
              토스트(성공)
            </Button>
            <Button variant="secondary" onClick={() => toast("항목 3개를 보관함으로 옮겼어요", { action: { label: "실행 취소", onClick: () => toast("되돌렸어요") } })}>
              토스트(실행 취소)
            </Button>
          </div>
          <Dialog
            open={dialog}
            onClose={() => setDialog(false)}
            role="alertdialog"
            title="‘5812 랜딩’ 프로젝트를 삭제할까요?"
            description="페이지 12개와 댓글도 함께 삭제되고 되돌릴 수 없어요."
            footer={
              <>
                <Button variant="secondary" onClick={() => setDialog(false)}>
                  취소
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    setDialog(false);
                    toast("프로젝트를 삭제했어요");
                  }}
                >
                  삭제
                </Button>
              </>
            }
          />
          <Sheet open={sheet} onClose={() => setSheet(false)} title="정렬" footer={<Button block size="lg" onClick={() => setSheet(false)}>적용</Button>}>
            <RadioCards
              legend={<span className="sr-only">정렬 기준</span>}
              name="sort"
              value="new"
              onChange={() => {}}
              options={[
                { value: "new", label: "최신순" },
                { value: "pop", label: "인기순" },
                { value: "price", label: "낮은 가격순" },
              ]}
            />
          </Sheet>
          <ResponsiveSheet
            open={rsheet}
            onClose={() => setRsheet(false)}
            title="팀원 초대"
            description="초대받은 사람은 메일의 링크로 들어와요."
            footer={
              <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
                <Button variant="secondary" onClick={() => setRsheet(false)}>
                  취소
                </Button>
                <Button
                  onClick={() => {
                    setRsheet(false);
                    toast("초대 메일을 보냈어요", { tone: "success" });
                  }}
                >
                  초대 메일 보내기
                </Button>
              </div>
            }
          >
            <TextField label="이메일" name="invite" type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" />
          </ResponsiveSheet>
        </Demo>
      </div>
    </Section>
  );
}
