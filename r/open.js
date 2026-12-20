// 메신저 앱 안 브라우저에서 열었을 때, 누르면 휴대폰의 기본 브라우저로 같은 주소를 연다(사용자 12/20 "각 브라우저로 연결 가능한지").
// 공식 문서에서 확인한 방법이 아니라 안 될 수 있다. 그래서 1.5초 뒤에도 이 화면이 그대로면 stayed를 부른다. 저절로 넘기지 않는다
export const IN_APP = /KAKAOTALK/i.test(navigator.userAgent) && window.parent === window; // 다른 사이트 안에 끼워진 화면은 그대로 둔다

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
