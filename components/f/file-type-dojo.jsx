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
		"content": `<style>.a33iebb-h {
  fill: var(--svg-color--2db5f9, #2db5f9);
  d: path("M18.55 25.28c.27-.8 1.15-2.02 2.1-1.46c-.01 0 .76.43.92-.78c0 0 .57 2.85-2.2 2.76c0 0 .63-.46.62-.92a3 3 0 0 1-1.44.4");
}

.a66566zjo {
  stop-color: var(--svg-color--85a8e8, #85a8e8);
}

.ahkn-nbcv {
  stop-color: var(--svg-color--c297ff, #c297ff);
}

.aiq6itliu {
  stop-color: var(--svg-color--bc151b, #bc151b);
}

.b7u4i8_qs {
  fill: var(--svg-color--ed1c24, #ed1c24);
  d: path("M12.8 9.9c-1.18-.49-2-.78-2.61-1a4 4 0 0 0 .64 1.08a5.8 5.8 0 0 1 4.5 2.8a4.7 4.7 0 0 0-2.63-1.2a14 14 0 0 0 2.56 1.2h.07a3.7 3.7 0 0 0-2.54-2.9");
}

.bvb1kjl7f {
  stop-opacity: 0.49;
}

.cl3kf3uay {
  stop-color: var(--svg-color--d23de2, #d23de2);
}

.covv1_x9d {
  fill: var(--svg-color--c1272d, #c1272d);
  d: path("M15.3 12.8h.03a3.5 3.5 0 0 0-1.59-3.32C10.97 7.33 10.44 7.13 10.3 6a3.6 3.6 0 0 0-.12 2.9c.61.21 1.44.5 2.6.98a3.6 3.6 0 0 1 2.54 2.9Z");
}

.cptjl6byc {
  fill: var(--svg-color--f15a24, #f15a24);
  d: path("M10.33 9.96a5.8 5.8 0 0 1 4.99 2.81a4.7 4.7 0 0 0-4.52-1.04a12 12 0 0 0 4.52 1.04a3.6 3.6 0 0 0-2.54-2.9C9.38 8.5 8.9 8.77 8.04 7.33a4 4 0 0 0 .77 2.84a6 6 0 0 1 1.5-.2M7.4 22.53a3 3 0 0 1-.73.54a2 2 0 0 1 .2-.77a2 2 0 0 0-.9.4a4 4 0 0 1 .15-.7a1 1 0 0 0-.68.5v-.08c.05-.6.27-1.11 1.15-.98h.08a2 2 0 0 1 .86.34a2 2 0 0 1 .57.4c.31.3-.24.75-.7.35m-3.32-5.06c.01.46-.66.32-.72-.38l-.03-.25c-.23-.37-.93-.34-.93-.34a2 2 0 0 1 .62-.36a.9.9 0 0 0-.82-.24a3 3 0 0 1 .55-.33A1 1 0 0 0 2 15.4l.08-.07c.5-.33 1.03-.48 1.5.27l.1.17h-.04a4 4 0 0 1 .35 1a2 2 0 0 1 .1.7");
}

.dacgi4uvw {
  stop-color: var(--svg-color--ff1d25, #ff1d25);
}

.di18udbwj {
  stop-color: var(--svg-color--2db5f9, #2db5f9);
}

.dmp4ywbba {
  stop-color: var(--svg-color--48080a, #48080a);
}

.gjrug4bzp {
  stop-color: var(--svg-color--ae31bb, #ae31bb);
}

.gpio5ccnv {
  d: path("M23.7 10.9a4.3 4.3 0 0 1 2.85 1.05a3.8 3.8 0 0 1 2.44 1.02A5.65 5.65 0 0 0 22.56 11a5 5 0 0 0-1.05.5a4.3 4.3 0 0 1 2.2-.6");
}

.jb4zucbkp {
  stop-color: var(--svg-color--34e28b, #34e28b);
}

.k05n1gbkm {
  stop-opacity: 0;
}

.k08vz1bgx {
  stop-color: var(--svg-color--fffa8f, #fffa8f);
}

.kqtpjezcz {
  fill: var(--svg-color--ff8431, #ff8431);
  d: path("M10.81 9.98h-.5a6 6 0 0 0-1.5.2a5 5 0 0 0 1.99 1.57a5 5 0 0 1 1.89-.16a8 8 0 0 1-1.88-1.6");
}

.kx97-8dsn {
  stop-color: var(--svg-color--891014, #891014);
}

.l51sptbqh {
  fill: var(--svg-color--219058, #219058);
  d: path("M22.43 14.45a21 21 0 0 1-1.74 1.84c-.12.19.18.78.63.83s.11-.18.07-.39s.14.13.68.05s-.2-.28-.15-.55s.61-.79.83-1.31s.6 0 .41.4c-.08.17.62-.45.27-.92s-.61-.48-1 .05");
}

.lltjatbch {
  stop-color: var(--svg-color--f71c24, #f71c24);
}

.m0cyr6b6o {
  stop-color: var(--svg-color--fb784b, #fb784b);
}

.nbu0xcxkc {
  d: path("M10.8 11.73a5 5 0 0 1-1.99-1.57a5.82 5.82 0 0 0-3.41 8.7a9 9 0 0 0 3.21.6a4.74 4.74 0 0 1 2.19-7.73");
}

.ojexmbbnz {
  d: path("M23.72 10.9a4.3 4.3 0 0 0-2.21.61l.12-.07c-3.32 1.95-7.38 7.95-13.02 8.02a4.7 4.7 0 0 0 3.52 1.56a9 9 0 0 0 1.16-.1c3.67-1.51 7.19-5.12 8.79-6.88a5.6 5.6 0 0 1 4.48-2.09a4.3 4.3 0 0 0-2.83-1.05");
}

.q0qob2bhy {
  fill: var(--svg-color--f7b852, #f7b852);
  d: path("M10.81 9.98a8 8 0 0 0 1.88 1.6a4.7 4.7 0 0 1 2.63 1.2a5.8 5.8 0 0 0-4.5-2.8");
}

.r4mmlwbui {
  d: path("M15.16 22.53a3 3 0 0 0-.11.75a3 3 0 0 0 .13.86a2.1 2.1 0 0 1 .7-1.9l.02-.05a2.6 2.6 0 0 1 1.14-1.47l-.51.2a2.7 2.7 0 0 0-1.37 1.61");
}

.srlcs9bnv {
  fill: var(--svg-color--c1272d, #c1272d);
  d: path("M8.96 8.03a2 2 0 0 0 .86.48a2.4 2.4 0 0 1-.12-.97c0-.02-.74-.01-.85-.61a1.6 1.6 0 0 0 .12 1.1m1.99 4.08c-.81.18-.69.83-.69.83s.26-.32 1.68-.49a7 7 0 0 1-.99-.34");
}

.u4tqw3boj {
  fill: var(--svg-color--fffb69, #fffb69);
  d: path("M14.04 11.3a4 4 0 0 0-1.56-.93a1.44 1.44 0 0 0 1.56.94");
}

.v3cvovbuf {
  d: path("M30 16.14a5.4 5.4 0 0 0-1.02-3.17a3.8 3.8 0 0 0-2.43-1.01a4.3 4.3 0 0 1 1.5 3.27a4.3 4.3 0 0 1-2.24 4.01c-2.49 1.3-6.3.68-8.78 1.5a2.6 2.6 0 0 0-1.14 1.47l-.02.06c.73-.64 2.16-1.1 4.95-.73a13 13 0 0 0 4.94-.06a5.3 5.3 0 0 0 3.23-2.19A5.4 5.4 0 0 0 30 16.14");
}

.wujab7krp {
  d: path("M17.64 25.46a2.6 2.6 0 0 1-1.75-3.21a2.1 2.1 0 0 0-.7 1.89a2.68 2.68 0 0 0 4.3 1.2a2.6 2.6 0 0 1-1.85.13");
}

.x1iv50bdc {
  stop-color: var(--svg-color--e01a21, #e01a21);
}

.z2iwsac3c {
  d: path("m5.4 18.87l.07.1a7 7 0 0 0 1.18 1.32a5.8 5.8 0 0 0 3.69 1.31h.25a9 9 0 0 0 2.7-.67a9 9 0 0 1-1.16.1a4.7 4.7 0 0 1-3.52-1.57a9 9 0 0 1-3.2-.6");
}

.z37x3jq8w {
  stop-color: var(--svg-color--5bcb99, #5bcb99);
}

.zd563-5vw {
  fill: var(--svg-color--5fd2ff, #5fd2ff);
  d: path("M19.66 23.53a1 1 0 0 1 1.03-.06c.39.17.88-.5.46-1.1c0 0 .02.62-.48.61a1.1 1.1 0 0 0-1.02.54");
}
</style><defs><linearGradient id="SVG2XXCMbzK" x1="9.35" x2="9.35" y1="21.48" y2="19.27" gradientUnits="userSpaceOnUse"><stop offset="0" class="k08vz1bgx"/><stop offset="1" class="m0cyr6b6o"/></linearGradient><linearGradient id="SVGwbdMbedm" x1="25.8" x2="26.62" y1="11.79" y2="11.12" gradientUnits="userSpaceOnUse"><stop offset="0" class="z37x3jq8w"/><stop offset="1" class="a66566zjo"/></linearGradient><linearGradient id="SVG0vlZbeMu" x1="10.38" x2="35.77" y1="19.88" y2="6.71" gradientUnits="userSpaceOnUse"><stop offset="0" class="jb4zucbkp"/><stop offset="1"/></linearGradient><linearGradient id="SVGpmHb4cIW" x1="15.05" x2="17.04" y1="22.43" y2="22.43" gradientUnits="userSpaceOnUse"><stop offset="0" class="ahkn-nbcv"/><stop offset="1" class="gjrug4bzp"/></linearGradient><linearGradient id="SVGQGhbGbHR" x1="6.91" x2="32.16" y1="32.05" y2="12.36" gradientUnits="userSpaceOnUse"><stop offset="0"/><stop offset="1" class="cl3kf3uay"/></linearGradient><linearGradient id="SVGygT6l36J" x1="25.58" x2="24.55" y1="10.67" y2="14.12" gradientUnits="userSpaceOnUse"><stop offset="0" class="bvb1kjl7f"/><stop offset="1" class="k05n1gbkm"/></linearGradient><linearGradient id="SVG40pts7ku" x1="16.24" x2="23.42" y1="24.02" y2="25.76" gradientUnits="userSpaceOnUse"><stop offset="0" class="di18udbwj"/><stop offset="1"/></linearGradient><linearGradient id="SVGOAQP0cvv" x1="10.63" x2="5.88" y1="5.95" y2="18.98" gradientUnits="userSpaceOnUse"><stop offset="0"/><stop offset=".21" class="dmp4ywbba"/><stop offset=".42" class="kx97-8dsn"/><stop offset=".61" class="aiq6itliu"/><stop offset=".78" class="x1iv50bdc"/><stop offset=".91" class="lltjatbch"/><stop offset="1" class="dacgi4uvw"/></linearGradient></defs><path fill="url(#SVG2XXCMbzK)" class="z2iwsac3c"/><path class="cptjl6byc"/><path class="b7u4i8_qs"/><path class="covv1_x9d"/><path fill="url(#SVGwbdMbedm)" class="gpio5ccnv"/><path fill="url(#SVG0vlZbeMu)" class="ojexmbbnz"/><path fill="url(#SVGpmHb4cIW)" class="r4mmlwbui"/><g fill="url(#SVGQGhbGbHR)"><path id="SVGFP0WjdEl" class="v3cvovbuf"/></g><use fill="url(#SVGygT6l36J)" href="#SVGFP0WjdEl"/><path fill="url(#SVG40pts7ku)" class="wujab7krp"/><path class="a33iebb-h"/><path class="zd563-5vw"/><path class="l51sptbqh"/><path fill="url(#SVGOAQP0cvv)" class="nbu0xcxkc"/><path class="q0qob2bhy"/><path class="kqtpjezcz"/><path class="u4tqw3boj"/><path class="srlcs9bnv"/>`,
		"fallback": "vscode-icons:file-type-dojo",
	});
}

export default Component;
