import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  Atom,
  Check,
  Clock3,
  Expand,
  Grid2X2,
  Leaf,
  Maximize2,
  Minimize2,
  Orbit,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";

import matterImage from "@/assets/matter-motion-editorial.jpg";
import leninImage from "@/assets/lenin-editorial.jpg";
import motionImage from "@/assets/motion-editorial.jpg";
import spacetimeImage from "@/assets/spacetime-editorial.jpg";
import growthImage from "@/assets/growth-editorial.jpg";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Vật chất và hình thức tồn tại | Nhóm 1" },
      {
        name: "description",
        content:
          "Bài trình bày Triết học Mác – Lênin về vật chất, vận động, không gian và thời gian.",
      },
      { property: "og:title", content: "Vật chất và hình thức tồn tại | Nhóm 1" },
      {
        property: "og:description",
        content: "Bài trình bày 14 slide về vật chất, vận động, không gian và thời gian.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Presentation,
});

type SlideProps = { compact?: boolean };

const motionForms = [
  ["01", "CƠ HỌC", "Chuyển động vị trí", "↗"],
  ["02", "VẬT LÝ", "Điện · nhiệt · ánh sáng", "≈"],
  ["03", "HÓA HỌC", "Phản ứng · liên kết", "⌬"],
  ["04", "SINH HỌC", "Trao đổi · sinh trưởng", "✣"],
  ["05", "XÃ HỘI", "Biến đổi xã hội", "◎"],
] as const;

const quizItems = [
  {
    question: "Thuộc tính quan trọng nhất của vật chất là gì?",
    answers: ["Có khối lượng", "Có kích thước", "Tồn tại khách quan", "Có thể nhìn thấy"],
    correct: 2,
  },
  {
    question: "Vận động có phải phương thức tồn tại của vật chất không?",
    answers: ["Không", "Chỉ trong tự nhiên", "Có", "Chỉ trong xã hội"],
    correct: 2,
  },
  {
    question: "Đứng im có đặc điểm nào?",
    answers: ["Tuyệt đối", "Tương đối, tạm thời", "Không tồn tại", "Tách rời vận động"],
    correct: 1,
  },
] as const;

function SlideFrame({
  section,
  title,
  index,
  children,
  className = "",
}: {
  section: string;
  title: string;
  index: number;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section className={`slide-content ${className}`} aria-label={`Slide ${index}: ${title}`}>
      <div className="slide-rule" />
      <div className="slide-header">
        <span className="slide-kicker">{section}</span>
        <span className="slide-page">{String(index).padStart(2, "0")} / 14</span>
      </div>
      {children}
      <div className="slide-footer">
        <span>TRIẾT HỌC MÁC – LÊNIN</span>
        <span>NHÓM 1</span>
      </div>
    </section>
  );
}

function CoverSlide(_: SlideProps) {
  return (
    <section className="slide-content cover-slide" aria-label="Slide 1: Tiêu đề">
      <img src={matterImage} width={1920} height={1088} alt="Minh họa vật chất, chuyển động và vũ trụ" className="cover-image" />
      <div className="cover-wash" />
      <div className="cover-index">01</div>
      <div className="cover-copy">
        <p className="slide-kicker">NHÓM 1 · TRIẾT HỌC MÁC – LÊNIN</p>
        <h1 className="cover-title">VẬT CHẤT<span>PHƯƠNG THỨC &amp; HÌNH THỨC TỒN TẠI</span></h1>

        <div className="cover-info-card">
          <div className="cover-info-item">
            <span className="info-tag">MÔN HỌC</span>
            <span className="info-text">Triết học Mác – Lênin</span>
          </div>

          <div className="cover-info-item">
            <span className="info-tag">GIẢNG VIÊN HƯỚNG DẪN</span>
            <span className="info-text teacher-name">Đoàn Thị Duyên</span>
          </div>

          <div className="cover-info-item cover-members-item">
            <span className="info-tag">THÀNH VIÊN NHÓM 1</span>
            <div className="members-list">
              <div className="member-name-tag"><span className="dot" />Nguyễn Thị Tú An</div>
              <div className="member-name-tag"><span className="dot" />Nguyễn Trần Tiến Anh</div>
              <div className="member-name-tag"><span className="dot" />Trần Thị Vân Anh</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function AgendaSlide(_: SlideProps) {
  return (
    <SlideFrame section="MỞ ĐẦU — LỘ TRÌNH" title="Nội dung trình bày" index={2}>
      <div className="agenda-layout">
        <div>
          <h2 className="slide-title">Hai phần.<br/><em>Một hệ thống.</em></h2>
          <p className="slide-body slide-lead">Từ bản chất khách quan đến cách vật chất tồn tại trong vận động, không gian và thời gian.</p>
        </div>
        <div className="agenda-track">
          <article><span>01</span><div><b>VẬT CHẤT</b><p>Định nghĩa · Nội dung · Ý nghĩa</p></div></article>
          <article><span>02</span><div><b>HÌNH THỨC TỒN TẠI</b><p>Vận động · Không gian · Thời gian</p></div></article>
          <article className="agenda-qa"><span>→</span><div><b>HỎI – ĐÁP</b><p>3 câu hỏi tương tác</p></div></article>
        </div>
      </div>
    </SlideFrame>
  );
}

function DefinitionSlide(_: SlideProps) {
  return (
    <SlideFrame section="PHẦN 01 — VẬT CHẤT" title="Định nghĩa của V.I. Lênin" index={3} className="definition-slide">
      <div className="definition-grid">
        <div className="quote-panel">
          <span className="quote-mark">“</span>
          <blockquote className="slide-body-lg">Vật chất là một phạm trù triết học dùng để chỉ <strong>thực tại khách quan</strong> được đem lại cho con người trong cảm giác, được cảm giác của chúng ta chép lại, chụp lại, phản ánh, và <strong>tồn tại không lệ thuộc vào cảm giác.</strong></blockquote>
          <cite>V.I. LÊNIN</cite>
        </div>
        <img src={leninImage} loading="lazy" width={1024} height={1280} alt="Chân dung V.I. Lênin cùng sơ đồ vật chất" className="lenin-image" />
      </div>
    </SlideFrame>
  );
}

function AnalysisSlide(_: SlideProps) {
  const points = [
    ["01", "PHẠM TRÙ TRIẾT HỌC", "Không đồng nhất vật chất với một vật thể cụ thể.", "Nguyên tử · điện tử · đá · cây"],
    ["02", "THỰC TẠI KHÁCH QUAN", "Tồn tại độc lập với ý thức con người.", "Thuộc tính cơ bản nhất"],
    ["03", "KHẢ NĂNG NHẬN THỨC", "Tác động vào giác quan và tạo ra cảm giác.", "Thế giới có thể nhận thức"],
  ];
  return (
    <SlideFrame section="PHẦN 01 — GIẢI PHẪU KHÁI NIỆM" title="Phân tích định nghĩa" index={4}>
      <h2 className="slide-title">Ba lớp nghĩa<br/>của <em>vật chất</em></h2>
      <div className="analysis-list">
        {points.map(([n, title, body, note]) => <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{body}</p></div><small>{note}</small></article>)}
      </div>
    </SlideFrame>
  );
}

function MeaningSlide(_: SlideProps) {
  const items = ["Giải quyết đúng vấn đề cơ bản của triết học", "Bác bỏ chủ nghĩa duy tâm & thuyết bất khả tri", "Khắc phục giới hạn của chủ nghĩa duy vật cũ", "Đặt nền móng duy vật cho xã hội & lịch sử"];
  return (
    <SlideFrame section="PHẦN 01 — Ý NGHĨA" title="Ý nghĩa định nghĩa vật chất" index={5}>
      <div className="meaning-grid">
        <div><p className="big-number">04</p><h2 className="slide-title">Đột phá<br/>lý luận</h2></div>
        <div className="meaning-list">{items.map((item, i) => <div key={item}><span>0{i + 1}</span><p>{item}</p><Check /></div>)}</div>
      </div>
      <div className="keyword-band"><span>KHÁCH QUAN</span><i>—</i><span>ĐỘC LẬP VỚI Ý THỨC</span><i>—</i><span>CÓ THỂ NHẬN THỨC</span></div>
    </SlideFrame>
  );
}

function MotionSlide(_: SlideProps) {
  return (
    <SlideFrame section="PHẦN 02 — PHƯƠNG THỨC TỒN TẠI" title="Vận động" index={6}>
      <div className="motion-hero">
        <div className="motion-title-wrap">
          <h2 className="slide-title-lg motion-title">VẬN <em>ĐỘNG</em></h2>
          <p className="slide-body-lg">Mọi sự thay đổi và mọi quá trình diễn ra trong vũ trụ.</p>
        </div>
        <figure className="motion-visual"><img src={motionImage} loading="lazy" width={1536} height={1024} alt="Trái Đất và quỹ đạo chuyển động trong không gian" /><figcaption><Orbit /><span>Vật chất luôn tồn tại trong vận động</span></figcaption></figure>
      </div>
      <div className="motion-facts"><span>KHÔNG TÁCH RỜI VẬT CHẤT</span><span>VĨNH VIỄN</span><span>TỰ THÂN VẬN ĐỘNG</span></div>
    </SlideFrame>
  );
}

function FormsSlide(_: SlideProps) {
  return (
    <SlideFrame section="PHẦN 02 — VẬN ĐỘNG" title="Năm hình thức vận động" index={7}>
      <h2 className="slide-title">Năm hình thức <em>vận động</em> cơ bản</h2>
      <p className="slide-body slide-lead">Liên hệ với nhau, nhưng không thể quy giản hình thức cao về hình thức thấp.</p>
      <div className="forms-grid">{motionForms.map(([n, title, desc, mark]) => <article key={n}><div><span>{n}</span><b>{mark}</b></div><h3>{title}</h3><p>{desc}</p></article>)}</div>
      <div className="level-line"><span>THẤP</span><i/><span>CAO</span></div>
    </SlideFrame>
  );
}

function RestSlide(_: SlideProps) {
  return (
    <SlideFrame section="PHẦN 02 — BIỆN CHỨNG" title="Vận động và đứng im" index={8}>
      <div className="contrast-grid">
        <article className="contrast-dark"><Play/><small>VẬN ĐỘNG</small><h2>TUYỆT ĐỐI</h2><p>Luôn diễn ra · Phương thức tồn tại của vật chất</p></article>
        <div className="contrast-arrow"><ArrowDown/></div>
        <article><Pause/><small>ĐỨNG IM</small><h2>TƯƠNG ĐỐI</h2><p>Tạm thời · Chỉ trong một quan hệ nhất định</p></article>
      </div>
      <p className="example-strip">Một người ngồi yên trên ghế, nhưng bên trong cơ thể vẫn diễn ra vô số quá trình sinh học. <strong>Đứng im không phủ nhận vận động.</strong></p>
    </SlideFrame>
  );
}

function SpaceTimeSlide(_: SlideProps) {
  return (
    <SlideFrame section="PHẦN 02 — HÌNH THỨC TỒN TẠI" title="Không gian và thời gian" index={9}>
      <div className="spacetime-layout">
        <figure><img src={spacetimeImage} loading="lazy" width={1536} height={1024} alt="Lưới không gian ba chiều giao với trục thời gian" /><figcaption>Không gian và thời gian là hình thức tồn tại của vật chất</figcaption></figure>
        <div className="spacetime-cards"><article><small>KHÔNG GIAN</small><h2>03 <em>chiều</em></h2><p>Vị trí · kích thước · mối quan hệ giữa các sự vật</p></article><article><small>THỜI GIAN</small><h2>01 <em>chiều</em></h2><p>Độ dài · trình tự · nhịp độ của quá trình</p></article></div>
      </div>
    </SlideFrame>
  );
}

function PropertiesSlide(_: SlideProps) {
  const props = [["01", "KHÁCH QUAN", "Không phụ thuộc vào ý thức con người"], ["02", "VĨNH CỬU & VÔ TẬN", "Không có điểm đầu hoặc kết thúc tuyệt đối"], ["03", "GẮN LIỀN VỚI VẬT CHẤT", "Không tồn tại tách rời vật chất"]];
  return (
    <SlideFrame section="PHẦN 02 — KHÔNG GIAN & THỜI GIAN" title="Tính chất" index={10}>
      <h2 className="slide-title">Ba tính chất<br/><em>không thể tách rời</em></h2>
      <figure className="growth-visual"><img src={growthImage} loading="lazy" width={1536} height={1024} alt="Hạt giống nảy mầm và phát triển thành lá" /><figcaption>Mọi quá trình đều diễn ra trong không gian và thời gian cụ thể.</figcaption></figure>
      <div className="property-stack">{props.map(([n, title, desc]) => <article key={n}><span>{n}</span><div><h3>{title}</h3><p>{desc}</p></div><ArrowRight/></article>)}</div>
      <div className="seed-sequence"><span>HẠT GIỐNG</span><i/><Leaf/><i/><span>NẢY MẦM</span><i/><Sparkles/><i/><span>PHÁT TRIỂN</span></div>
    </SlideFrame>
  );
}

function RelationshipSlide(_: SlideProps) {
  return (
    <SlideFrame section="TỔNG KẾT — HỆ THỐNG" title="Mối quan hệ tổng quát" index={11}>
      <h2 className="slide-title">Một chỉnh thể<br/><em>không tách rời</em></h2>
      <div className="relationship-flow">
        <article><span>01</span><Atom/><h3>VẬT CHẤT</h3><p>Thực tại khách quan</p></article><ArrowRight/>
        <article><span>02</span><Orbit/><h3>VẬN ĐỘNG</h3><p>Phương thức tồn tại</p></article><ArrowRight/>
        <article><span>03</span><Clock3/><h3>KHÔNG GIAN<br/>+ THỜI GIAN</h3><p>Hình thức tồn tại</p></article>
      </div>
      <p className="relationship-note">Vật chất luôn vận động — vận động luôn diễn ra trong không gian và thời gian xác định.</p>
    </SlideFrame>
  );
}

function MethodSlide(_: SlideProps) {
  const methods = ["Nhìn sự vật trong vận động & biến đổi", "Tránh tư duy cứng nhắc, bất biến", "Đặt sự vật vào không gian – thời gian cụ thể", "Tôn trọng thực tế khách quan"];
  return (
    <SlideFrame section="ỨNG DỤNG — PHƯƠNG PHÁP LUẬN" title="Ý nghĩa phương pháp luận" index={12}>
      <div className="method-layout"><div><h2 className="slide-title">Tư duy<br/><em>trong chuyển động</em></h2><p className="slide-body slide-lead">Một nguyên tắc để đọc đúng thế giới đang đổi thay.</p></div><div className="method-list">{methods.map((m, i) => <article key={m}><span>0{i + 1}</span><p>{m}</p></article>)}</div></div>
      <div className="today-band"><b>LIÊN HỆ HIỆN NAY</b><span>CHUYỂN ĐỔI SỐ</span><span>AI</span><span>BIẾN ĐỔI KHÍ HẬU</span><span>BIẾN ĐỔI XÃ HỘI</span></div>
    </SlideFrame>
  );
}

function QuizSlide(_: SlideProps) {
  const [question, setQuestion] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const current = quizItems[question] ?? quizItems[0];
  if (!current) return null;
  const choose = (answer: number) => setSelected(answer);
  const next = () => { setQuestion((question + 1) % quizItems.length); setSelected(null); };
  return (
    <SlideFrame section="TƯƠNG TÁC — KIỂM TRA NHANH" title="Câu hỏi tương tác" index={13}>
      <div className="quiz-layout">
        <div className="quiz-count"><span>{String(question + 1).padStart(2, "0")}</span><small>/ 03</small><p>CHỌN MỘT ĐÁP ÁN</p></div>
        <div className="quiz-main"><h2>{current.question}</h2><div className="quiz-options">{current.answers.map((answer, i) => {
          const state = selected === null ? "" : i === current.correct ? "correct" : i === selected ? "wrong" : "dim";
          return <Button key={answer} variant="outline" className={`quiz-option ${state}`} onClick={() => choose(i)}><span>{String.fromCharCode(65 + i)}</span>{answer}{state === "correct" && <Check/>}{state === "wrong" && <X/>}</Button>;
        })}</div>{selected !== null && <Button className="quiz-next" onClick={next}>Câu tiếp theo <ArrowRight/></Button>}</div>
      </div>
    </SlideFrame>
  );
}

function QASlide(_: SlideProps) {
  return (
    <section className="slide-content qa-slide" aria-label="Slide 14: Kết thúc">
      <img src={matterImage} loading="lazy" width={1920} height={1088} alt="Minh họa trừu tượng về vật chất và vũ trụ" />
      <div className="qa-overlay" />
      <div className="qa-copy">
        <p className="slide-kicker">NHÓM 1 · KẾT THÚC</p>
        <h2 className="thanks-heading">CẢM ƠN THẦY/CÔ VÀ CÁC BẠN ĐÃ LẮNG NGHE</h2>
        
        <div className="end-credits-card">
          <div className="end-credit-item">
            <small className="credit-label">GIẢNG VIÊN HƯỚNG DẪN</small>
            <strong className="credit-value">Đoàn Thị Duyên</strong>
          </div>
          <div className="end-divider" />
          <div className="end-credit-item">
            <small className="credit-label">THÀNH VIÊN NHÓM 1</small>
            <div className="end-members">
              <span>Nguyễn Thị Tú An</span>
              <span className="sep">•</span>
              <span>Nguyễn Trần Tiến Anh</span>
              <span className="sep">•</span>
              <span>Trần Thị Vân Anh</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const slides = [
  { title: "Tiêu đề", component: CoverSlide }, { title: "Nội dung", component: AgendaSlide },
  { title: "Định nghĩa", component: DefinitionSlide }, { title: "Phân tích", component: AnalysisSlide },
  { title: "Ý nghĩa", component: MeaningSlide }, { title: "Vận động", component: MotionSlide },
  { title: "5 hình thức", component: FormsSlide }, { title: "Vận động & đứng im", component: RestSlide },
  { title: "Không gian & thời gian", component: SpaceTimeSlide }, { title: "Tính chất", component: PropertiesSlide },
  { title: "Mối quan hệ", component: RelationshipSlide }, { title: "Phương pháp luận", component: MethodSlide },
  { title: "Câu hỏi", component: QuizSlide }, { title: "Kết thúc", component: QASlide },
];

function Presentation() {
  const [current, setCurrent] = useState(0);
  const [overview, setOverview] = useState(false);
  const [presenting, setPresenting] = useState(false);
  const shellRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.5);
  const currentSlide = slides[current] ?? slides[0];
  if (!currentSlide) return null;
  const CurrentSlide = currentSlide.component;

  useEffect(() => {
    const requested = Number(new URLSearchParams(window.location.search).get("slide") ?? 1) - 1;
    setCurrent(Math.max(0, Math.min(slides.length - 1, requested)));
  }, []);

  const go = useCallback((index: number) => {
    const next = Math.max(0, Math.min(slides.length - 1, index));
    setCurrent(next);
    setOverview(false);
    window.history.replaceState(null, "", `?slide=${next + 1}`);
  }, []);

  useEffect(() => {
    document.title = `${current + 1}/14 — ${currentSlide.title}`;
  }, [current, currentSlide.title]);

  useEffect(() => {
    const resize = () => {
      const el = stageRef.current;
      if (!el) return;
      setScale(Math.min(el.clientWidth / 1920, el.clientHeight / 1080));
    };
    resize();
    const observer = new ResizeObserver(resize);
    if (stageRef.current) observer.observe(stageRef.current);
    return () => observer.disconnect();
  }, [overview, presenting]);

  useEffect(() => {
    const key = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight" || event.key === " ") { event.preventDefault(); go(current + 1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); go(current - 1); }
      if (event.key.toLowerCase() === "g") setOverview((value) => !value);
      if (event.key === "Escape") setPresenting(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [current, go]);

  useEffect(() => {
    const syncFullscreen = () => setPresenting(document.fullscreenElement === shellRef.current);
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  const togglePresent = async () => {
    const shell = shellRef.current;
    if (!shell) return;
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await shell.requestFullscreen();
    } catch {
      setPresenting((value) => !value);
    }
  };

  const progress = useMemo(() => ((current + 1) / slides.length) * 100, [current]);

  return (
    <main ref={shellRef} className={`presentation-shell ${presenting ? "is-presenting" : ""}`}>
      <header className="app-toolbar">
        <div className="brand-lockup"><div>M</div><span><b>TRIẾT HỌC MÁC – LÊNIN</b><small>NHÓM 1</small></span></div>
        <div className="toolbar-actions">
          <Button variant="ghost" size="icon" onClick={() => setOverview(!overview)} title="Xem toàn bộ slide"><Grid2X2/></Button>
          <Button variant="outline" onClick={togglePresent}>{presenting ? <Minimize2/> : <Maximize2/>}<span>{presenting ? "Thoát" : "Trình chiếu"}</span></Button>
        </div>
      </header>

      {overview ? <div className="overview-grid">{slides.map((slide, index) => { const S = slide.component; return <Button variant="ghost" className="overview-item" key={slide.title} onClick={() => go(index)}><div className="overview-canvas"><div className="overview-scale"><S compact/></div></div><span>{String(index + 1).padStart(2, "0")} · {slide.title}</span></Button>; })}</div> : <div className="viewer">
        <aside className="thumbnail-rail">{slides.map((slide, index) => <Button variant="ghost" key={slide.title} onClick={() => go(index)} className={index === current ? "active" : ""}><span>{String(index + 1).padStart(2, "0")}</span><small>{slide.title}</small></Button>)}</aside>
        <div className="stage" ref={stageRef}><div className="slide-wrapper" style={{ "--scale": scale } as React.CSSProperties} key={current}><CurrentSlide/></div></div>
      </div>}

      <footer className="app-footer">
        <div className="nav-buttons"><Button variant="outline" size="icon" onClick={() => go(current - 1)} disabled={current === 0} title="Slide trước"><ArrowLeft/></Button><Button size="icon" onClick={() => go(current + 1)} disabled={current === slides.length - 1} title="Slide sau"><ArrowRight/></Button></div>
        <div className="progress-wrap"><span>{String(current + 1).padStart(2, "0")}</span><div><i style={{ width: `${progress}%` }}/></div><span>14</span></div>
        <Button variant="ghost" size="icon" onClick={() => go(0)} title="Về slide đầu"><RotateCcw/></Button>
      </footer>
    </main>
  );
}