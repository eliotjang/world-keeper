// 공유 결과 페이지: 주소에 실린 네 비율(?s=46-55-38-35, 왼쪽 값)과 덧붙임(&n=12)을 화면에 채운다.
// 값이 없거나 유형과 맞지 않으면 비율 없이 유형 글만 보인다. 주소의 글자를 화면에 그대로 쓰지 않는다
import { autoOut, IN_APP, openOut } from "./open.js";

autoOut();

const q = new URLSearchParams(location.search);
const s = (q.get("s") ?? "").split("-");
const bars = [...document.querySelectorAll(".abar")];
const ok = s.length === bars.length && s.every((v, i) => /^\d{1,3}$/.test(v) && v <= 100 && (v == 50 || v > 50 === (bars[i].dataset.side === "l")));
if (ok) {
  bars.forEach((b, i) => {
    const l = Number(s[i]);
    b.classList.toggle("hi-l", l > 50);
    b.classList.toggle("hi-r", l < 50);
    b.querySelector(".l b").textContent = `${l}%`;
    b.querySelector(".r b").textContent = `${100 - l}%`;
  });
  bars[0].parentElement.hidden = false;
  bars[0].offsetWidth; // 처음 폭(50%)을 한 번 그려 두어야 움직인다
  bars.forEach((b, i) => (b.querySelector("i").style.width = `${Number(s[i])}%`));
}
for (const p of document.querySelectorAll(".note")) p.hidden = !(q.get("n") ?? "").includes(p.dataset.n);

// [나도 해 보기]: 메신저 앱 안이면 기본 브라우저로 열어 보고, 안 열리면 원래대로 여기서 연다
if (IN_APP) {
  const game = new URL("../", location.origin + location.pathname).href;
  document.querySelector(".play").addEventListener("click", (e) => {
    e.preventDefault();
    openOut(game, () => (location.href = game));
  });
}
