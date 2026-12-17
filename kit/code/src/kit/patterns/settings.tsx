import { useState, useRef } from "react";
import { Bell, ChevronLeft, Globe, LogOut, Moon, Shield, Sparkles, User, UserX } from "lucide-react";
import { Button, IconButton } from "../components/button";
import { Switch } from "../components/form";
import { Dialog, toast } from "../components/overlay";
import { ListGroup, ListItem, SegmentedControl, TopBar } from "../components/navigation";
import { Avatar } from "../components/display";
import { useMotionTier, type MotionTier } from "../lib/motion";
import { useTheme, type Theme } from "../lib/theme";

/**
 * 상황별 구성: 설정(모바일 앱 화면)
 * - 스위치는 누르는 즉시 적용(저장 버튼 없음). 적용 결과는 화면 자체가 보여 준다
 * - 되돌릴 수 없는 일(탈퇴)은 맨 아래 따로, 확인 대화상자(alertdialog)
 * - 화면 테마와 움직임 등급은 KIT 의 실제 전역 상태를 바꾼다
 */
export function SettingsScreen() {
  const [theme, setTheme] = useTheme();
  const { preference, setPreference, tier } = useMotionTier();
  const [push, setPush] = useState(true);
  const [marketing, setMarketing] = useState(false);
  const [saveErr, setSaveErr] = useState<boolean | null>(null);
  const failedOnce = useRef(false);
  const [confirm, setConfirm] = useState(false);

  return (
    <div className="flex flex-col bg-canvas">
      <TopBar title="설정" leading={<IconButton label="뒤로" icon={<ChevronLeft className="size-6" aria-hidden="true" />} />} />
      <div className="flex flex-col gap-6 px-4 py-5">
        <div className="flex items-center gap-4 rounded-lg border border-border bg-surface p-4">
          <Avatar name="오공" size={52} />
          <div className="min-w-0 flex-1">
            <p className="text-title-md">오공팔이</p>
            <p className="truncate text-body-sm text-fg-muted">hello@example.com</p>
          </div>
          <Button size="sm" variant="secondary">
            편집
          </Button>
        </div>

        <ListGroup title="화면">
          <ListItem
            icon={<Moon className="size-5" aria-hidden="true" />}
            title="테마"
            description="기기 설정을 따르거나 직접 골라요"
          />
          <li className="px-4 pb-4">
            <SegmentedControl<Theme>
              label="테마"
              value={theme}
              onChange={setTheme}
              className="w-full"
              options={[
                { value: "system", label: "시스템" },
                { value: "light", label: "밝게" },
                { value: "dark", label: "어둡게" },
              ]}
            />
          </li>
          <ListItem icon={<Sparkles className="size-5" aria-hidden="true" />} title="움직임" description={`지금 적용: ${tierLabel[tier]}`} />
          <li className="px-4 pb-4">
            <SegmentedControl<MotionTier | "auto">
              label="움직임"
              value={preference}
              onChange={setPreference}
              className="w-full"
              options={[
                { value: "auto", label: "자동" },
                { value: "full", label: "기본" },
                { value: "lite", label: "줄임" },
                { value: "off", label: "끔" },
              ]}
            />
          </li>
        </ListGroup>

        <ListGroup title="알림">
          <li className="px-4 py-3">
            <Switch
              label="푸시 알림"
              description="주문·배송 소식"
              checked={push}
              onChange={(e) => {
                setPush(e.target.checked);
                toast(e.target.checked ? "푸시 알림을 켰어요" : "푸시 알림을 껐어요");
              }}
            />
          </li>
          <li className="px-4 py-3">
            <Switch
              label="혜택 소식"
              description="마케팅 정보 수신(선택)"
              checked={marketing}
              onChange={(e) => {
                // 서버에 저장하는 설정: 예시로 첫 시도는 실패한다. 실패하면 스위치를 되돌리고 그 자리에 알린다
                const want = e.target.checked;
                setSaveErr(null);
                if (!failedOnce.current) {
                  failedOnce.current = true;
                  setSaveErr(want);
                  return;
                }
                setMarketing(want);
              }}
            />
            {saveErr !== null && (
              <div role="alert" className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-body-sm text-danger-text" data-testid="save-failed">
                <span>연결이 끊겨 저장하지 못했어요. 설정은 그대로예요.</span>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => {
                    setMarketing(saveErr);
                    setSaveErr(null);
                  }}
                >
                  다시 시도
                </Button>
              </div>
            )}
          </li>
        </ListGroup>

        <ListGroup title="계정">
          <ListItem icon={<User className="size-5" aria-hidden="true" />} title="개인 정보" chevron onClick={() => {}} />
          <ListItem icon={<Shield className="size-5" aria-hidden="true" />} title="보안과 패스키" description="패스키 1개 등록됨" chevron onClick={() => {}} />
          <ListItem icon={<Globe className="size-5" aria-hidden="true" />} title="언어" trailing={<span className="text-body-sm text-fg-muted">한국어</span>} chevron onClick={() => {}} />
          <ListItem icon={<Bell className="size-5" aria-hidden="true" />} title="알림 기록" chevron onClick={() => {}} />
        </ListGroup>

        <div className="flex flex-col gap-2">
          <Button variant="secondary" size="lg" block leading={<LogOut className="size-5" aria-hidden="true" />}>
            로그아웃
          </Button>
          <Button variant="ghost" size="lg" block className="text-danger-text" leading={<UserX className="size-5" aria-hidden="true" />} onClick={() => setConfirm(true)}>
            회원 탈퇴
          </Button>
        </div>
      </div>

      <Dialog
        open={confirm}
        onClose={() => setConfirm(false)}
        role="alertdialog"
        title="정말 탈퇴할까요?"
        description="주문 내역, 적립금, 저장한 배송지가 모두 지워지고 되돌릴 수 없어요."
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirm(false)} autoFocus>
              취소
            </Button>
            <Button
              variant="danger"
              onClick={() => {
                setConfirm(false);
                toast("예시라서 실제로 지우지는 않았어요", { tone: "info" });
              }}
            >
              탈퇴하기
            </Button>
          </>
        }
      />
    </div>
  );
}

const tierLabel: Record<MotionTier, string> = { full: "모든 효과", lite: "가벼운 효과", off: "효과 끔" };
