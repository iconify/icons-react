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
		"content": `<style>.b2hgp4h_f {
  fill: var(--svg-color--d0d2d3, #d0d2d3);
  d: path("M11.9 16.7V5.96h1.6l.3-.28V4.54l-.3-.28H5.21l-.28.28v1.14l.28.28h1.42V25.7l.36.3h1.62L28.4 5.4v-.81l-.3-.33h-8.2l-.3.28v1.15l.3.28h1.4V7.1z");
}

.bn_besl7l {
  fill: var(--svg-color--231f20, #231f20);
  d: path("m18.5 6.25l.8.85l-5.8 5.9V7.1h.6l.8-.85V3.99l-.8-.85H4.65l-.85.85v2.26l.85.85h.66v19.2l1.04.9h2.92L29.5 6.25V3.99l-.8-.85h-9.3l-.9.85z");
}

.f27g4rbth {
  fill: var(--svg-color--3c8376, #3c8376);
  d: path("m15.9 28.6l12.7-12.7L15.9 3.42L3.42 16.1z");
}

.g_9uy9yqe {
  fill: var(--svg-color--929497, #929497);
  d: path("m6.82 5.69l-.19.28l-.66.56H4.93V5.4zm6.08.84v7.87l-1 2.3V5.96h1.6l.3-.28l-.3-1.41h.8v1.7l-.5.56z");
}

.g9j3obc6a {
  fill: var(--svg-color--231f20, #231f20);
  d: path("m19 19.3l-1.73 5.15h.59l-.56 1.64h-3.4l1.7-5.08h-.57l3.96-1.7zM15.04 21l.57-1.7H19z");
}

.hkr33rb4n {
  d: path("M2 2h28v28H2z");
}

.je9dobi4f {
  fill: var(--svg-color--29695d, #29695d);
  d: path("M28.6 15.9h.8L15.9 29.4v-.8z");
}

.k6xpkpmyx {
  fill: var(--svg-color--d0d2d3, #d0d2d3);
  d: path("m28.6 19.8l.4.6l-1.4 4.5h.6l-.2.6h-2.3l1.3-4h-1.9l-1.2 3.4h.6l-.2.6H22l1.4-4h-2l-1.2 3.4h.6l-.2.6h-2.2l1.7-5.1h-.6l.2-.6h2.1l.5.6h.6l.5-.6h1.7l.6.6h.6l.5-.6z");
}

.lktf475wa {
  fill: none;
  d: path("M30 15.9L15.9 2.01L2.01 16.1L15.9 30z");
}

.lnpw1mbhk {
  fill: var(--svg-color--fff, #fff);
  d: path("m19.6 6.53l-.5-.56v-1.7l.6-.57h8.6l.7.57l-1 .85l-8.4.56z");
}

.pkflsnbiz {
  fill: var(--svg-color--60c2ac, #60c2ac);
  d: path("M15.9 3.42v-.84L2.58 16.1h.84z");
}

.qsbqoe07a {
  fill: var(--svg-color--d0d2d3, #d0d2d3);
  d: path("m16.9 25.5l.2-.6h-.5l1.7-5.1h-2.4l-.2.6h.7l-1.7 5.1zm1.9-7.4l.4-1.1l-.2-.3h-1.1l-.4.3l-.4 1.1l.2.3h1.2z");
}

.r0_9p_-ky {
  fill: var(--svg-color--fff, #fff);
  d: path("m6.63 26.6l-.66-.6V6.53l.66-.56zM20.8 6.53l.5-.56V7.1l-9.4 9.6l1-2.3z");
}

.t3cks_yqo {
  fill: var(--svg-color--929497, #929497);
  d: path("M29 5.97L9.07 26.6H6.63v-.9h1.79L28.3 5.4L28 4.27h1zm-7.5-.28l-.2.28l-.5.56h-1.2V5.4z");
}

.t9v1rkbpm {
  stroke: var(--svg-color--231f20, #231f20);
  stroke-miterlimit: 10;
  stroke-width: var(--svg-stroke-width--0-22px, 0.22px);
}

.u6sk4h-hu {
  fill: var(--svg-color--231f20, #231f20);
  d: path("m17 16.7l.7-.6h1.7l.5.6l-.6 1.7l-.7.6H17l-.5-.6zm.6 9.3l1.7-5h-.6l.6-1.7h2.5l.6.5h.4l.6-.5h1.8l.6.5h.4l.5-.5h2.1l.8 1.1l-1.3 4h.6l-.6 1.6H25l1.3-3.9h-.9l-.8 2.3h.6l-.5 1.6h-3.4l1.3-3.9h-.8l-.8 2.3h.5L21 26z");
}

.vr3-5sb8h {
  fill: var(--svg-color--fff, #fff);
  d: path("m4.93 6.53l-.57-.56v-1.7l.57-.57h8.87l.5.57l-.5.27l-.3-.27l-8.57 1.41z");
}

.w07j_6hla {
  fill: var(--svg-color--317367, #317367);
  d: path("M2.58 16.1h.84L15.9 28.6v.8z");
}

.wxpyd1n2d {
  fill: var(--svg-color--231f20, #231f20);
  d: path("M30 15.9L15.9 2.01L2.01 16.1L15.9 30z");
  stroke: none;
}

.y4xd1d1kq {
  fill: var(--svg-color--43b54a, #43b54a);
  d: path("M15.9 2.58v.84L28.6 15.9h.8z");
}
</style><clipPath id="SVGUOJosIUv"><path class="hkr33rb4n"/></clipPath><g class="t9v1rkbpm"><path class="wxpyd1n2d"/><path clip-path="url(#SVGUOJosIUv)" class="lktf475wa"/><path class="je9dobi4f"/><path class="w07j_6hla"/><path class="pkflsnbiz"/><path class="y4xd1d1kq"/><path class="f27g4rbth"/><path class="bn_besl7l"/><path class="vr3-5sb8h"/><path class="r0_9p_-ky"/><path class="g_9uy9yqe"/><path class="lnpw1mbhk"/><path class="t3cks_yqo"/><path class="b2hgp4h_f"/><path class="u6sk4h-hu"/><path class="k6xpkpmyx"/><path class="g9j3obc6a"/><path class="qsbqoe07a"/></g>`,
		"fallback": "vscode-icons:file-type-vim",
	});
}

export default Component;
