import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.a25om-3ex {
  fill: var(--svg-color--be202e, #be202e);
  d: path("m17.8 16.62l.02-.02z");
}

.a32gobb2i {
  fill: var(--svg-color--be202e, #be202e);
  d: path("M25.25 18.05h.19z");
}

.awkmsisjz {
  d: path("M28.33 13.34q-.34.38-.74.87l-.04.05l-.75.95l-.71.97l-.68.96l2.1.08a2.5 2.5 0 0 0 1.25-.72l.25-.29a12 12 0 0 0 .76-.96a11 11 0 0 0 .6-.94l.26-.52q.1-.2.15-.4a24 24 0 0 1-2.45-.05");
}

.b1ei5g4wl {
  d: path("M29.6 10.7a8 8 0 0 0-1.82 1.37l.45 1.27a15 15 0 0 1 1.58-1.47l.06-.05l-.06.05a14 14 0 0 0-1.5 1.51a24 24 0 0 0 2.47.05a2.6 2.6 0 0 0 .05-1.98s-.46-1.06-1.22-.74z");
}

.bizp99fho {
  d: path("m17 17.1l.03.15l.08.43l.1.48l.04.25l.17.79q.1.5.23 1.02l.25 1.04l.27 1.04l.27.98l.01.05l.29 1.01v.03l.44-.4l-.03.01a4 4 0 0 0 1.05-2.33a6 6 0 0 0-.01-1.3a9 9 0 0 0-.21-1.12a15 15 0 0 0-.32-1.09a2 2 0 0 1-.33.48l-.07.08l-.08.08a2.5 2.5 0 0 0 .3-1.88a2 2 0 0 1-.42.74l-.1.1l-.03.03a3 3 0 0 0 .28-.61l.03-.13l.04-.2l.01-.13v-.4l-.03-.14a6 6 0 0 0-.17-.74l-.02-.07l-.06-.18l-.08-.19l-.03.09a3 3 0 0 1-.5.7l.4-.36l-.4.36l-.06.07l.01-.01l-1.36 1.25q.02.02.01.03");
}

.buip-u6eb {
  d: path("m25.4 17.16l-.09.13l-.28.41l-.3.47l-.17.24l-1.11 1.78l-.63 1.03l-.6 1.06l-.57 1l-.03.05l-.57 1.04l-.01.03l.66.02l-.04-.02a4.7 4.7 0 0 0 2.71-1.04a6 6 0 0 0 1.02-1.06a10 10 0 0 0 .72-1.06q.3-.52.6-1.14a3 3 0 0 1-.64.13h-.25a3 3 0 0 0 1.74-1.26a3 3 0 0 1-.93.25l-.16.01h-.04a3 3 0 0 0 .7-.27l.13-.08l.19-.13l.11-.09l.25-.25l.07-.09l.09-.12a7 7 0 0 0 .44-.73l.04-.07l.1-.2l.08-.21l-.1.04a3 3 0 0 1-.94.18l.61.02l-.61-.02h-.11h.01l-2.09-.08z");
}

.by3olxbhe {
  stop-color: var(--svg-color--c92037, #c92037);
}

.ca7b9bwrx {
  fill: var(--svg-color--be202e, #be202e);
  d: path("m18.12 17.55l-.08.08z");
}

.cn4ynabaa {
  stop-color: var(--svg-color--f69923, #f69923);
}

.di0-2lb_b {
  fill: var(--svg-color--be202e, #be202e);
  d: path("M24.95 19.05h-.25z");
}

.dl9makbgl {
  d: path("M26.4 19.2h.04z");
}

.ebbg0xbtb {
  stop-color: var(--svg-color--e97826, #e97826);
}

.ej-egm_6n {
  fill: var(--svg-color--7f7add, #7f7add);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.ejyjusdzt {
  d: path("m19.27 18.7l-.08.08z");
}

.fxdiu_9wg {
  d: path("M20.28 22.51a13 13 0 0 0-.44 1.51l-.01.05a3 3 0 0 0-.82-.94a4.6 4.6 0 0 1 .6 2.23a2 2 0 0 1-1-.32a2 2 0 0 0 .8.66a2.6 2.6 0 0 0-1.3.43a2.6 2.6 0 0 1 1.48-.05Q18.4 28.34 17.16 31a.5.5 0 0 0 .38-.27c.14-.32 1.13-2.42 2.59-5.16l.12-.23l.04-.07l.48-.88l.11-.2l-.58-1.73z");
}

.gftxrr2el {
  d: path("m18.8 24.52l.25.82v.01l.03.12l.23.74a1.5 1.5 0 0 1 .82.2a1.2 1.2 0 0 0-.78-.43a2.5 2.5 0 0 0 1.37-2.23l-.03-.24a1 1 0 0 1-.58.86a3 3 0 0 0 .46-1.78l-.05-.46a2.3 2.3 0 0 1-1.33 1.84l-.44.4z");
}

.guykg-btn {
  d: path("M16.48 12.88q.02.45.07 1.01l.01.06a37 37 0 0 0 .27 2.11l.17 1.02l1.37-1.25a2 2 0 0 0 .34-1.23l-.02-.34a11 11 0 0 0-.12-1.07a9 9 0 0 0-.2-.97l-.15-.49l-.15-.34a22 22 0 0 1-1.6 1.5");
}

.h6gzyhbya {
  d: path("m21.47 23.13l.6-1.05l.6-1.01l.62-1.02l.65-1.03q.32-.51.66-1.01l.24-.36l.42-.61l.02-.04l-.56-1.71l-.05.06q-.36.41-.7.86l-.7.91q-.3.4-.57.8l-.12.16a24 24 0 0 0-1.22 2.01l-.33.63l-.24.52q-.27.6-.5 1.22l.58 1.73l.46-.83z");
}

.i1fz0cz8v {
  d: path("m16.68 16.07l-.13-1.05l-.1-1.06v-.06q-.04-.5-.05-1l-1.07-.5v.2l-.03.8v1.02l.05 1l.06.9v.03l1.43.72z");
}

.ia_e7ab1l {
  stop-color: var(--svg-color--9e2064, #9e2064);
}

.k0jpwu2hx {
  opacity: var(--svg-opacity--0-35, 0.35);
}

.k2vs_lbar {
  stop-color: var(--svg-color--f79a23, #f79a23);
}

.k4gcv-f9q {
  d: path("m18.24 23.3l-.27-1.03l-.26-1.01l-.24-1.03a52 52 0 0 1-.45-2.1l-.07-.37q-.06-.32-.1-.65q0-.02-.02-.03l-1.42-.73v.07l.1.98a36 36 0 0 0 .27 1.86l.03.17a20 20 0 0 0 .66 2.63l.17.47q.2.55.45 1.08l1.43.73l-.22-.8z");
}

.ke3vstf6j {
  stop-color: var(--svg-color--cd2335, #cd2335);
}

.nq6oscvsb {
  d: path("m20.95 24.55l-.46.86l-.07.13l-.4.78a1.6 1.6 0 0 1 .5.8a1.3 1.3 0 0 0-.29-.95a2.8 2.8 0 0 0 2.88-.71q.09-.1.17-.23a1.1 1.1 0 0 1-1.15.24a3.2 3.2 0 0 0 1.78-1.07l.33-.42a2.6 2.6 0 0 1-2.54.43l-.67-.02Z");
}

.o0qf27rqa {
  d: path("M17.11 23.66a11 11 0 0 0 .66 1.22l.03.04a3 3 0 0 0-1.1-.09a4 4 0 0 1 1.76 1.03a2 2 0 0 1-.83.42a2 2 0 0 0 .91-.08a2.3 2.3 0 0 0-.56 1.08a2.3 2.3 0 0 1 .9-.96q.66 2.16 1.53 4.6a.4.4 0 0 0 .07-.4a99 99 0 0 1-1.57-4.85l-.07-.22l-.02-.07l-.24-.85l-.06-.2l-1.43-.72z");
}

.obg59jb4m {
  fill: var(--svg-color--be202e, #be202e);
  d: path("m18.19 17.47l-.16.16l.08-.08z");
}

.qa_1sbrre {
  fill: var(--svg-color--be202e, #be202e);
  d: path("m17.85 16.65l.02-.02l.1-.1z");
}

.qdo0fzuxk {
  d: path("m18.95 17.77l.03-.03z");
}

.r34ff5b_o {
  fill: var(--svg-color--be202e, #be202e);
  d: path("M25.25 18.05h.04z");
}

.s2dcv5lrc {
  stop-color: var(--svg-color--662e8d, #662e8d);
}

.uw8ttnczg {
  fill: var(--svg-color--7f7add, #7f7add);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.wmn00hb3g {
  stop-color: var(--svg-color--282662, #282662);
}

.wv9zpjxed {
  d: path("M26 20.2h-.13z");
}

.x8k3ulboc {
  fill: none;
  d: path("m17.26 14.64l-.05.05v.01Zm.04 7.54l-.01-.04l-.27-.98l-.52-2.08l-.23-1.03l-.17-.78l-.05-.25l-.1-.49l-.08-.43l-.02-.14v-.02l-.05.04l-.1-.05v.04l.11.64l.07.38l.22 1.05l.23 1.05l.24 1.03l.25 1l.34 1.26l.23.8l.17.09l.06-.05l-.01-.02z");
}

.xebr5hbiq {
  stop-color: var(--svg-color--9f2064, #9f2064);
}

.xy6mk1bfm {
  stop-color: var(--svg-color--cd2032, #cd2032);
}

.za1fjjtdi {
  fill: none;
  d: path("M26.42 16.07h.02h-.11Zm-.98 1.98h-.15zm-4.98 4.12l.03-.05l.56-1l.61-1.05l.63-1.03l.62-1.01l.5-.77l.15-.24l.31-.47l.28-.41l.09-.13l.02-.03h-.08l-.05-.13l-.02.04l-.42.6l-.24.37l-.66 1l-.65 1.04l-.62 1.02l-.6 1.01l-.73 1.28l-.46.83l.07.2h.09v-.02z");
}

.zlnkpxbot {
  d: path("M15.6 10.4a7 7 0 0 0-.3 1.99l1.07.52a13 13 0 0 1 .08-1.91v-.07v.07a12 12 0 0 0 0 1.88a21 21 0 0 0 1.58-1.5a2.3 2.3 0 0 0-1.2-1.28s-.95-.38-1.23.3");
}

.zvvaahbtq {
  d: path("m25.96 16.07l.73-.96l.8-.98q.38-.43.76-.83l-.46-1.27l-.16.16q-.33.29-.67.64l-.8.81l-.76.84l-.67.77l-.02.03l.58 1.72z");
}

.zxv7v8bqd {
  fill: var(--svg-color--be202e, #be202e);
  d: path("M24.85 19.05h-.13z");
}
</style><defs><linearGradient id="SVGXacGbeUl" x1="-7362" x2="-7338" y1="2007" y2="1980" gradientTransform="matrix(-.023 -.116 -.116 .023 78.5 -891)" gradientUnits="userSpaceOnUse"><stop offset="0" class="cn4ynabaa"/><stop offset=".31" class="k2vs_lbar"/><stop offset=".84" class="ebbg0xbtb"/></linearGradient><linearGradient id="SVGkxzDeV2f" x1="-7533" x2="-7368" y1="2011" y2="2011" gradientTransform="matrix(-.023 -.116 -.116 .023 78.5 -891)" gradientUnits="userSpaceOnUse"><stop offset=".32" class="ia_e7ab1l"/><stop offset=".63" class="by3olxbhe"/><stop offset=".75" class="ke3vstf6j"/><stop offset="1" class="ebbg0xbtb"/></linearGradient><linearGradient id="SVGL4ZwlrIX" x1="-7513" x2="-7415" y1="1994" y2="1994" gradientTransform="matrix(-.023 -.116 -.116 .023 78.5 -891)" gradientUnits="userSpaceOnUse"><stop offset="0" class="wmn00hb3g"/><stop offset=".1" class="s2dcv5lrc"/><stop offset=".79" class="xebr5hbiq"/><stop offset=".95" class="xy6mk1bfm"/></linearGradient><linearGradient id="SVGHx5RtdLZ" x1="-7524" x2="-7358" y1="2012" y2="2012" href="#SVGkxzDeV2f"/><linearGradient id="SVGslQ4Dbxe" x1="-7512" x2="-7425" y1="2010" y2="2010" href="#SVGL4ZwlrIX"/><linearGradient id="SVGriUyabfX" x1="-7524" x2="-7358" y1="1995" y2="1995" href="#SVGkxzDeV2f"/><linearGradient id="SVGLGOvQcQX" x1="-7534" x2="-7369" y1="2000" y2="2000" href="#SVGkxzDeV2f"/><linearGradient id="SVGSuPT0bUX" x1="-7524" x2="-7358" y1="1990" y2="1990" href="#SVGkxzDeV2f"/><linearGradient id="SVG5EmLjblq" x1="-8334" x2="-8310" y1="1965" y2="1938" gradientTransform="matrix(.074 -.112 -.112 -.074 863 -777)" href="#SVGXacGbeUl"/><linearGradient id="SVGwyd94cZt" x1="-8505" x2="-8340" y1="1968" y2="1968" gradientTransform="matrix(.074 -.112 -.112 -.074 863 -777)" href="#SVGkxzDeV2f"/><linearGradient id="SVGqYiCHjff" x1="-8485" x2="-8387" y1="1952" y2="1952" gradientTransform="matrix(.074 -.112 -.112 -.074 863 -777)" href="#SVGL4ZwlrIX"/><linearGradient id="SVGeKcwAeyx" x1="-8496" x2="-8331" y1="1970" y2="1970" gradientTransform="matrix(.074 -.112 -.112 -.074 863 -777)" href="#SVGkxzDeV2f"/><linearGradient id="SVGtlRmcczS" x1="-8484" x2="-8397" y1="1967" y2="1967" gradientTransform="matrix(.074 -.112 -.112 -.074 863 -777)" href="#SVGL4ZwlrIX"/><linearGradient id="SVGEAn8RbHP" x1="-8496" x2="-8331" y1="1953" y2="1953" gradientTransform="matrix(.074 -.112 -.112 -.074 863 -777)" href="#SVGkxzDeV2f"/><linearGradient id="SVG8TFitceV" x1="-8506" x2="-8341" y1="1953" y2="1953" gradientTransform="matrix(.074 -.112 -.112 -.074 863 -777)" href="#SVGkxzDeV2f"/><linearGradient id="SVGXLK2lc3I" x1="-8496" x2="-8331" y1="1948" y2="1948" gradientTransform="matrix(.074 -.112 -.112 -.074 863 -777)" href="#SVGkxzDeV2f"/><path id="SVG2qiexyAw" class="obg59jb4m"/><path id="SVGGkMqjc4e" class="qa_1sbrre"/><path id="SVGdix3OcnL" class="ca7b9bwrx"/><path id="SVGS1Gsacij" class="a25om-3ex"/><path id="SVGAh5QiesY" class="di0-2lb_b"/><path id="SVGV1eETdDx" class="a32gobb2i"/><path id="SVGbpjiqOSN" class="zxv7v8bqd"/><path id="SVGkFMTLbQi" class="r34ff5b_o"/></defs><path class="ej-egm_6n"/><path class="uw8ttnczg"/><path fill="url(#SVGXacGbeUl)" transform="translate(-1.16 -1.15)" class="zlnkpxbot"/><path class="x8k3ulboc"/><use href="#SVG2qiexyAw"/><use href="#SVG2qiexyAw" class="k0jpwu2hx"/><use href="#SVGGkMqjc4e"/><use href="#SVGGkMqjc4e" class="k0jpwu2hx"/><path fill="url(#SVGkxzDeV2f)" transform="translate(-1.16 -1.15)" class="i1fz0cz8v"/><path fill="url(#SVGL4ZwlrIX)" transform="translate(-1.16 -1.15)" class="gftxrr2el"/><path fill="url(#SVGHx5RtdLZ)" transform="translate(-1.16 -1.15)" class="k4gcv-f9q"/><path fill="url(#SVGslQ4Dbxe)" transform="translate(-1.16 -1.15)" class="o0qf27rqa"/><path fill="url(#SVGriUyabfX)" transform="translate(-1.16 -1.15)" class="bizp99fho"/><path fill="url(#SVGLGOvQcQX)" transform="translate(-1.16 -1.15)" class="guykg-btn"/><use href="#SVGdix3OcnL"/><use href="#SVGdix3OcnL" class="k0jpwu2hx"/><path fill="url(#SVGSuPT0bUX)" transform="translate(-1.16 -1.15)" class="ejyjusdzt"/><use href="#SVGS1Gsacij"/><use href="#SVGS1Gsacij" class="k0jpwu2hx"/><path fill="url(#SVGSuPT0bUX)" transform="translate(-1.16 -1.15)" class="qdo0fzuxk"/><path fill="url(#SVG5EmLjblq)" transform="translate(-1.16 -1.15)" class="b1ei5g4wl"/><path class="za1fjjtdi"/><use href="#SVGAh5QiesY"/><use href="#SVGAh5QiesY" class="k0jpwu2hx"/><use href="#SVGV1eETdDx"/><use href="#SVGV1eETdDx" class="k0jpwu2hx"/><path fill="url(#SVGwyd94cZt)" transform="translate(-1.16 -1.15)" class="zvvaahbtq"/><path fill="url(#SVGqYiCHjff)" transform="translate(-1.16 -1.15)" class="nq6oscvsb"/><path fill="url(#SVGeKcwAeyx)" transform="translate(-1.16 -1.15)" class="h6gzyhbya"/><path fill="url(#SVGtlRmcczS)" transform="translate(-1.16 -1.15)" class="fxdiu_9wg"/><path fill="url(#SVGEAn8RbHP)" transform="translate(-1.16 -1.15)" class="buip-u6eb"/><path fill="url(#SVG8TFitceV)" transform="translate(-1.16 -1.15)" class="awkmsisjz"/><use href="#SVGbpjiqOSN"/><use href="#SVGbpjiqOSN" class="k0jpwu2hx"/><path fill="url(#SVGXLK2lc3I)" transform="translate(-1.16 -1.15)" class="wv9zpjxed"/><use href="#SVGkFMTLbQi"/><use href="#SVGkFMTLbQi" class="k0jpwu2hx"/><path fill="url(#SVGXLK2lc3I)" transform="translate(-1.16 -1.15)" class="dl9makbgl"/>`,
		"fallback": "vscode-icons:folder-type-maven-opened",
	});
}

export default Component;
