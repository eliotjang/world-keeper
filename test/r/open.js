// 메신저 앱 안 브라우저에서 열었을 때 휴대폰의 기본 브라우저로 같은 주소를 연다(사용자 12/20 "각 브라우저로 연결 가능한지", "바로 브라우저로 열게").
// 공식 문서에서 확인한 방법이 아니라 안 될 수 있다. 그래서 1.5초 뒤에도 이 화면이 그대로면 stayed를 부르고, 화면에는 누르는 단추도 남겨 둔다
export const IN_APP = /KAKAOTALK/i.test(navigator.userAgent) && window.parent === window; // 다른 사이트 안에 끼워진 화면은 그대로 둔다

/**
 * 링크를 눌러 들어온 그 순간 한 번만 저절로 연다. 안 열렸거나 되돌아왔을 때 또 넘기면 갇히므로 창마다 한 번.
 * 이 화면을 계속 써야 할 때(안 열림, 나중에 돌아옴, 보통 브라우저) 끝난다
 */
export async function autoOut() {
  if (!IN_APP) return;
  try {
    if (sessionStorage.getItem("openOut")) return;
    sessionStorage.setItem("openOut", "1");
  } catch {
    return; // 기억할 수 없으면 단추로만 연다
  }
  // 화면을 받는 도중에 넘기면 나머지가 끊긴다. 다 받은 뒤(늦어도 3초)에 연다
  if (document.readyState !== "complete") await Promise.race([new Promise((r) => addEventListener("load", r, { once: true })), new Promise((r) => setTimeout(r, 3000))]);
  await new Promise((res) => {
    document.addEventListener("visibilitychange", () => document.hidden || res());
    addEventListener("pageshow", (e) => e.persisted && res()); // 처음 뜰 때의 pageshow는 세지 않는다
    openOut(location.href, res);
  });
}

/** url: 부르는 쪽이 location에서 만든 우리 주소만 넣는다 */
export function openOut(url, stayed) {
  const timer = setTimeout(() => {
    off();
    if (!document.hidden) stayed();
  }, 1500);
  const left = () => document.hidden && off(); // 바깥이 열렸으면, 나중에 돌아왔을 때 또 움직이지 않는다
  const off = () => {
    clearTimeout(timer);
    document.removeEventListener("visibilitychange", left);
    removeEventListener("pagehide", off);
  };
  document.addEventListener("visibilitychange", left);
  addEventListener("pagehide", off);
  location.href = `kakaotalk://web/openExternal?url=${encodeURIComponent(url)}`;
}
