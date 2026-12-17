import { useRef, useState, type FormEvent } from "react";
import { Check, KeyRound, Mail, X } from "lucide-react";
import { Button } from "../components/button";
import { Checkbox, OtpField, PasswordField, TextField } from "../components/form";
import { ErrorSummary, type FormError } from "../components/error-summary";
import { Alert } from "../components/feedback";
import { Sheet, toast } from "../components/overlay";
import { SegmentedControl } from "../components/navigation";
import { BrandCube, Divider } from "../components/display";
import { cn } from "../lib/cn";

/**
 * 상황별 구성: 로그인 · 회원가입 · 비밀번호 재설정
 * 규칙(research/11-situational-patterns.md 근거)
 * - autocomplete: 아이디 "username webauthn", 로그인 비밀번호 "current-password", 가입·재설정 "new-password"
 * - 붙여넣기 허용, 비밀번호 보기 토글, 아이디/비밀번호 중 무엇이 틀렸는지 말하지 않는다
 * - 제출 시 검증 → 오류 요약(초점 이동) + 칸별 오류. 입력값은 지우지 않는다
 * - OTP 는 한 칸 입력(one-time-code)으로 붙여넣기·자동 채움 허용
 */
type Mode = "login" | "signup";

const DEMO_PASSWORD = "block5812";
const MAX_TRIES = 5;
const emailOk = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim());

export function AuthScreen({ onDone }: { onDone?: (mode: Mode) => void }) {
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [agree, setAgree] = useState(false);
  const [errors, setErrors] = useState<FormError[]>([]);
  // 서버가 거절한 경우(이메일·비밀번호 불일치). 어느 쪽이 틀렸는지는 말하지 않는다
  const [rejected, setRejected] = useState(0);
  const rejectRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(false);
  const [resetOpen, setResetOpen] = useState(false);

  const rules = [
    { ok: password.length >= 8, text: "8자 이상" },
    { ok: /[A-Za-z]/.test(password) && /\d/.test(password), text: "영문과 숫자 함께" },
    { ok: password.length > 0 && !password.includes(email.split("@")[0] || "\u0000"), text: "이메일 아이디와 다르게" },
  ];

  const err = (f: string) => errors.find((e) => e.field === f)?.message;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const next: FormError[] = [];
    if (mode === "signup" && !name.trim()) next.push({ field: "name", message: "이름을 입력해 주세요" });
    if (!emailOk(email)) next.push({ field: "email", message: "이메일 주소를 example@domain.com 형식으로 입력해 주세요" });
    if (!password) next.push({ field: "password", message: "비밀번호를 입력해 주세요" });
    else if (mode === "signup" && rules.some((r) => !r.ok)) next.push({ field: "password", message: "비밀번호 조건을 모두 맞춰 주세요" });
    if (mode === "signup" && !agree) next.push({ field: "agree", message: "이용약관과 개인정보 처리방침에 동의해 주세요" });
    setErrors(next);
    if (next.length) return;
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      // 예시 계정의 비밀번호는 block5812. 다른 값이면 서버가 거절했다고 본다
      if (mode === "login" && password !== DEMO_PASSWORD) {
        setRejected((n) => n + 1);
        setPassword("");
        requestAnimationFrame(() => rejectRef.current?.focus());
        return;
      }
      setRejected(0);
      toast(mode === "login" ? "로그인했어요" : "가입했어요", { tone: "success" });
      onDone?.(mode);
    }, 1200);
  };

  return (
    <div className="mx-auto flex w-full max-w-sm flex-col gap-6">
      <header className="flex flex-col items-start gap-4">
        <BrandCube size={36} />
        <div>
          <h2 className="text-headline-md">{mode === "login" ? "다시 오셨네요" : "계정 만들기"}</h2>
          <p className="mt-1 text-body-sm text-fg-muted">{mode === "login" ? "이메일이나 패스키로 로그인해요." : "이메일로 1분이면 끝나요."}</p>
        </div>
      </header>

      <SegmentedControl
        label="로그인 또는 가입"
        value={mode}
        onChange={(m) => {
          setMode(m);
          setErrors([]);
          setRejected(0);
        }}
        options={[
          { value: "login", label: "로그인" },
          { value: "signup", label: "회원가입" },
        ]}
        className="w-full"
      />

      <form noValidate onSubmit={submit} className="flex flex-col gap-4">
        <ErrorSummary errors={errors} />
        {mode === "login" && rejected > 0 && errors.length === 0 && (
          <div ref={rejectRef} tabIndex={-1} className="rounded-lg" data-testid="login-rejected">
            <Alert
              tone="danger"
              title="이메일이나 비밀번호가 맞지 않아요"
              action={
                <Button type="button" size="sm" variant="secondary" onClick={() => setResetOpen(true)}>
                  비밀번호 재설정
                </Button>
              }
            >
              {MAX_TRIES - rejected > 0
                ? `다시 입력해 주세요. ${MAX_TRIES - rejected}번 더 틀리면 10분 동안 로그인할 수 없어요.`
                : "10분 뒤에 다시 시도하거나 비밀번호를 재설정해 주세요."}
            </Alert>
          </div>
        )}
        {mode === "signup" && (
          <TextField label="이름" name="name" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} error={err("name")} />
        )}
        <TextField
          label="이메일"
          name="email"
          type="email"
          inputMode="email"
          autoComplete={mode === "login" ? "username webauthn" : "email"}
          autoCapitalize="none"
          spellCheck={false}
          enterKeyHint="next"
          placeholder="name@example.com"
          leading={<Mail className="size-5" aria-hidden="true" />}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          error={err("email")}
        />
        <PasswordField
          label="비밀번호"
          name="password"
          autoComplete={mode === "login" ? "current-password" : "new-password"}
          enterKeyHint="go"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          error={err("password")}
          hint={mode === "login" ? undefined : "아래 조건을 맞춰 주세요"}
        />
        {mode === "signup" && (
          <ul aria-label="비밀번호 조건" className="-mt-2 flex flex-col gap-1">
            {rules.map((r) => (
              <li key={r.text} className={cn("flex items-center gap-2 text-body-sm transition-colors duration-fast", r.ok ? "text-success-text" : "text-fg-muted")}>
                {r.ok ? <Check aria-hidden="true" className="size-4" /> : <X aria-hidden="true" className="size-4 opacity-60" />}
                {r.text}
                <span className="sr-only">{r.ok ? "충족" : "미충족"}</span>
              </li>
            ))}
          </ul>
        )}
        {mode === "login" ? (
          <button type="button" onClick={() => setResetOpen(true)} className="hit-area -mt-1 self-end rounded-sm py-1 text-label-md text-link underline underline-offset-4">
            비밀번호 재설정
          </button>
        ) : (
          <div className="flex flex-col gap-1">
            <Checkbox
              id="agree"
              name="agree"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              aria-invalid={Boolean(err("agree")) || undefined}
              label="이용약관과 개인정보 처리방침에 동의해요"
              description="꼭 필요한 동의예요. 광고 소식 받기는 설정에서 따로 고를 수 있어요."
            />
            {err("agree") && <p className="pl-8 text-body-sm text-danger-text">{err("agree")}</p>}
          </div>
        )}
        <Button type="submit" size="lg" block disabled={mode === "login" && rejected >= MAX_TRIES} loading={loading} loadingLabel={mode === "login" ? "로그인하는 중" : "가입하는 중"} loadingText={mode === "login" ? "로그인하는 중" : "가입하는 중"}>
          {mode === "login" ? "로그인" : "가입하기"}
        </Button>
      </form>

      <Divider label="또는" />
      <Button variant="secondary" size="lg" block leading={<KeyRound className="size-5" aria-hidden="true" />} onClick={() => toast("여기서 기기의 패스키 창이 열려요(예시)", { tone: "info" })}>
        패스키로 계속하기
      </Button>

      <PasswordReset open={resetOpen} onClose={() => setResetOpen(false)} initialEmail={email} />
    </div>
  );
}

/** 비밀번호 재설정: 이메일 → 인증번호 → 새 비밀번호. 한 시트 안에서 단계가 바뀐다 */
function PasswordReset({ open, onClose, initialEmail }: { open: boolean; onClose: () => void; initialEmail: string }) {
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [email, setEmail] = useState(initialEmail);
  const [code, setCode] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState<string>();
  const [loading, setLoading] = useState(false);

  const close = () => {
    onClose();
    window.setTimeout(() => {
      setStep(0);
      setCode("");
      setPw("");
      setError(undefined);
    }, 300);
  };
  const next = (e: FormEvent) => {
    e.preventDefault();
    setError(undefined);
    if (step === 0 && !emailOk(email)) return setError("이메일 주소를 확인해 주세요");
    if (step === 1 && code.length !== 6) return setError("6자리 인증번호를 입력해 주세요");
    if (step === 2 && pw.length < 8) return setError("8자 이상으로 입력해 주세요");
    setLoading(true);
    window.setTimeout(() => {
      setLoading(false);
      if (step < 2) setStep((s) => (s + 1) as 1 | 2);
      else {
        toast("비밀번호를 바꿨어요", { tone: "success", description: "새 비밀번호로 로그인해 주세요." });
        close();
      }
    }, 700);
  };
  const titles = ["비밀번호 재설정", "인증번호 입력", "새 비밀번호"];
  return (
    <Sheet open={open} onClose={close} title={titles[step]}>
      <form noValidate onSubmit={next} className="flex flex-col gap-4 pt-2">
        <p className="text-body-sm text-fg-muted" aria-live="polite">
          {step === 0 && "가입한 이메일로 6자리 인증번호를 보내 드려요."}
          {step === 1 && `${email} 주소로 보낸 번호를 입력해 주세요. 메일 앱에서 자동으로 채워질 수도 있어요.`}
          {step === 2 && "이전에 쓰지 않은 비밀번호로 정해 주세요."}
        </p>
        {step === 0 && (
          <TextField label="이메일" name="reset-email" type="email" autoComplete="email" inputMode="email" value={email} onChange={(e) => setEmail(e.target.value)} error={error} />
        )}
        {step === 1 && <OtpField label="인증번호" value={code} onChange={setCode} error={error} hint="번호는 10분 동안 쓸 수 있어요." />}
        {step === 2 && <PasswordField label="새 비밀번호" name="new-password" autoComplete="new-password" value={pw} onChange={(e) => setPw(e.target.value)} error={error} />}
        <Button type="submit" size="lg" block loading={loading}>
          {step === 0 ? "인증번호 받기" : step === 1 ? "확인" : "비밀번호 바꾸기"}
        </Button>
        {step === 1 && (
          <Button variant="ghost" onClick={() => toast("인증번호를 다시 보냈어요")}>
            번호 다시 받기
          </Button>
        )}
      </form>
    </Sheet>
  );
}
