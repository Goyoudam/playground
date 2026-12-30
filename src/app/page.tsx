import { ArrowDown, ArrowUpRight, BookOpen, MessageCircle, Sparkles } from "lucide-react";
import { FeatureCard } from "@/components/feature-card";

const features = [
  { number: "01 / READ", title: "책장 사이를 어슬렁", description: "읽고 싶은 책을 발견하고, 한 페이지부터 천천히 시작해요. 완독보다 중요한 건 책과 가까워지는 경험이니까요.", mark: "📚" },
  { number: "02 / THINK", title: "질문을 굴려 보기", description: "인물의 선택은 옳았을까요? 작가가 숨겨 둔 질문은 무엇일까요? 나만의 질문으로 생각을 넓혀요.", mark: "💭" },
  { number: "03 / TALK", title: "다른 생각과 마주치기", description: "동의도 반론도 환영! 근거를 나누고 서로의 관점을 존중하며 더 깊은 대화를 만들어 가요.", mark: "🗣️" },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden">
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6 md:px-10">
        <a href="#top" className="text-sm font-black tracking-tight">GOYOUDAM’S <span className="text-[var(--accent)]">PLAYGROUND</span></a>
        <nav className="hidden items-center gap-8 text-sm text-[var(--muted)] md:flex"><a className="hover:text-[var(--ink)]" href="#about">놀이터 소개</a><a className="hover:text-[var(--ink)]" href="#play">이렇게 놀아요</a><a className="hover:text-[var(--ink)]" href="#start">시작하기</a></nav>
        <a href="#start" className="rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[var(--accent)]">놀이터 둘러보기 ↗</a>
      </header>

      <section id="top" className="relative mx-auto grid min-h-[650px] max-w-6xl items-center gap-10 px-6 pb-20 pt-12 md:grid-cols-[1.1fr_.9fr] md:px-10 md:pb-28">
        <div className="relative z-10">
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#ded5c5] bg-white/60 px-4 py-2 text-xs font-semibold text-[var(--muted)]"><Sparkles size={14} className="text-[var(--accent)]"/> 읽고, 생각하고, 마음껏 이야기하는 곳</div>
          <h1 className="text-5xl font-black leading-[1.13] tracking-[-0.065em] md:text-7xl">책이랑 조금<br/>더 <span className="relative inline-block text-[var(--accent)]">친해지는</span><br/>시간.</h1>
          <p className="mt-7 max-w-lg text-base leading-8 text-[var(--muted)] md:text-lg">정답을 찾기보다 질문을 나누고,<br className="hidden md:block"/> 혼자 읽기보다 함께 생각하는<br/>우리들의 책 놀이터.</p>
          <div className="mt-10 flex flex-wrap items-center gap-4"><a href="#play" className="inline-flex items-center gap-3 rounded-full bg-[var(--accent)] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#d96f4e]/20 transition hover:-translate-y-0.5">놀이터 구경하기 <ArrowUpRight size={17}/></a><a href="#about" className="text-sm font-semibold text-[var(--muted)] hover:text-[var(--ink)]">우리는 왜 모였을까?</a></div>
        </div>
        <div className="relative mx-auto w-full max-w-[470px]">
          <div className="absolute -right-5 top-3 h-64 w-64 rounded-full bg-[#e9d9bd] blur-3xl"/>
          <div className="relative rotate-[-4deg] rounded-[2rem] border border-[#e4d9c8] bg-[#eee5d5] p-5 shadow-2xl shadow-[#26382b]/10">
            <div className="rounded-[1.5rem] bg-[#d9e0d1] p-7 md:p-9">
              <div className="flex items-center justify-between text-xs font-bold tracking-widest text-[#586653]"><span>THE READING CLUB</span><BookOpen size={18}/></div>
              <div className="my-10 flex items-center justify-center"><div className="relative h-48 w-40 rotate-[7deg] rounded-r-xl bg-[#f7f1e5] shadow-xl"><div className="absolute inset-y-0 left-0 w-3 bg-[#d7cbb8]"/><div className="absolute left-7 right-5 top-9 h-px bg-[#b9b09e]"/><div className="absolute left-7 right-8 top-14 h-px bg-[#b9b09e]"/><div className="absolute left-7 right-6 top-19 h-px bg-[#b9b09e]"/><div className="absolute bottom-7 left-7 text-xs font-black tracking-widest text-[#53634f]">READ<br/>YOUR<br/>WORLD</div></div></div>
              <div className="flex items-end justify-between"><div><p className="text-xs font-semibold text-[#586653]">오늘의 마음가짐</p><p className="mt-2 text-2xl font-black tracking-tight text-[#334331]">다르게 읽어도<br/>괜찮아!</p></div><span className="text-4xl">✳</span></div>
            </div>
            <div className="mt-4 flex items-center justify-between px-2 text-xs font-semibold text-[#77796d]"><span>OPEN A BOOK, OPEN A MIND</span><span>✦ 2026</span></div>
          </div>
          <div className="absolute -bottom-7 -left-8 rounded-2xl border border-[#e8dfd1] bg-white px-5 py-4 shadow-xl shadow-[#26382b]/10"><div className="flex items-center gap-3"><div className="rounded-full bg-[#f7e6db] p-2 text-[var(--accent)]"><MessageCircle size={18}/></div><div><p className="text-xs text-[var(--muted)]">여기서는</p><p className="text-sm font-bold">모든 질문이 환영받아요.</p></div></div></div>
        </div>
        <a href="#about" aria-label="아래로 이동" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 text-[var(--muted)] md:block"><ArrowDown size={20}/></a>
      </section>

      <section id="about" className="border-y border-[var(--line)] bg-[#eee9df]">
        <div className="mx-auto grid max-w-6xl gap-8 px-6 py-20 md:grid-cols-[.7fr_1.3fr] md:px-10 md:py-28">
          <p className="text-xs font-bold tracking-[0.22em] text-[var(--accent)]">WHY WE PLAY</p>
          <div><h2 className="max-w-3xl text-3xl font-black leading-tight tracking-[-0.045em] md:text-5xl">책 한 권에서 시작된 생각이<br/>세상을 보는 시선을 바꿀 수 있으니까.</h2><p className="mt-7 max-w-2xl text-sm leading-8 text-[var(--muted)] md:text-base">Goyoudam’s playground는 고등학생을 위한 책 기반 대화 공간입니다. 종이책을 펼치는 즐거움을 발견하고, 책 속 인물과 사건을 통해 서로 다른 가치관을 만나며, 자신의 생각을 언어로 표현하는 힘을 기릅니다. 여기서 중요한 건 같은 결론에 도달하는 일이 아니라, 생각의 근거를 나누고 서로의 다름을 이해하는 과정입니다.</p></div>
        </div>
      </section>

      <section id="play" className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-5"><div><p className="mb-4 text-xs font-bold tracking-[0.22em] text-[var(--accent)]">HOW TO PLAY</p><h2 className="text-3xl font-black tracking-[-0.045em] md:text-5xl">책과 노는 세 가지 방법</h2></div><p className="max-w-xs text-sm leading-7 text-[var(--muted)]">잘 읽어야 한다는 부담은 잠시 내려놓고,<br/>마음 가는 방식으로 참여해 봐요.</p></div>
        <div className="grid gap-4 md:grid-cols-3">{features.map((feature) => <FeatureCard key={feature.number} {...feature}/>)}</div>
      </section>

      <section id="start" className="px-6 pb-20 md:px-10 md:pb-28"><div className="mx-auto max-w-6xl overflow-hidden rounded-[2rem] bg-[var(--ink)] px-7 py-14 text-center text-white md:px-16 md:py-20"><p className="mb-5 text-xs font-bold tracking-[0.25em] text-[#e9a58c]">YOUR NEXT PAGE STARTS HERE</p><h2 className="text-3xl font-black leading-tight tracking-[-0.04em] md:text-5xl">책 한 권, 질문 하나.<br/>우리 같이 시작해 볼까요?</h2><p className="mx-auto mt-6 max-w-lg text-sm leading-7 text-white/65">아직은 첫 페이지를 준비하는 중이에요.<br/>곧 이곳에서 책과 생각을 나눠요.</p><a href="mailto:hello@goyoudams-playground.example" className="mt-9 inline-flex items-center gap-2 rounded-full bg-[#f1dfc8] px-7 py-4 text-sm font-bold text-[var(--ink)] transition hover:bg-white">함께 만들기 <ArrowUpRight size={17}/></a></div></section>
      <footer className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-[var(--line)] px-6 py-8 text-xs text-[var(--muted)] md:px-10"><span className="font-black tracking-tight text-[var(--ink)]">GOYOUDAM’S PLAYGROUND</span><span>Read a little. Think a lot. Talk together. © 2026</span></footer>
    </main>
  );
}
