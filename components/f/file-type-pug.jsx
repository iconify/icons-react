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
		"content": `<style>.a-ud5fb_p {
  fill: var(--svg-color--442823, #442823);
}

.ahlx16p4j {
  fill: var(--svg-color--442823, #442823);
  d: path("M29 35S15.5 52.4 15.7 74.2L10.3 63s5-14 19-28");
}

.c_jybebbz {
  fill: var(--svg-color--442823, #442823);
  d: path("M64.5 96c-4 0-7.5-1-11-2c-.6 0-1.3.5-2 .3c-6.3-2-11.4-5.4-14.5-9.7v1c0 21 7.4 15.1 12.3 17.6c5 2.5 10 1.7 15.5 1.7h.1c5.4 0 10.5.7 15.5-1.8c4.9-2.5 12.3 3.6 12.3-17.4v-2.3c-3 5-8 8.4-15 10.6c-.3 0-1.7-.3-2.3 0c-3.6 1-7 2-11 2");
}

.cjo5sefpe {
  fill: var(--svg-color--ccac8d, #ccac8d);
  d: path("M32.7 41.7S30 49 24 52.2c0 0 9.4-1 8.7-10.5m63 0s3 7.4 9 10.5c0 0-9.6-1-9-10.5m-17 13.8s-6-6.2-13.8-6.4c-7.8.2-13.6 6.4-13.6 6.4c7-5 13-4.7 14-4.7c-.3 0 6.5 0 13.4 4.7m-7-13s-3-4.2-7-4.3c-2.7 0-6.6 4.3-6.6 4.3c3.4-3.3 7-3.2 7-3.2s3.2 0 6.7 3.2M37.2 73.2s-4.7 2.3-8 1H29c-3-1.8-4.5-6.9-4.5-6.9s3 9 12.7 5.9m54.8 0s5 2 8 1c4.1-1.8 4.7-6.9 4.7-6.9s-3 9-12.7 5.9");
}

.eh-bw8bdb {
  fill: var(--svg-color--442823, #442823);
  d: path("M99 35s14 17.4 13.8 39.2l5.5-11.2s-5-14-19-28");
}

.erhg41uli {
  fill: var(--svg-color--efcca3, #efcca3);
  d: path("M50 57.7s-7.9 5.4-12.2 10.7s-4 6-4 6l3 1.7s4.3-8.3 9.7-11.4s6-6 6-6z");
}

.f1jp48btq {
  cx: 49.9px;
  cy: 75.3px;
  r: 0.8px;
}

.fdnggdoou {
  fill: var(--svg-color--ccac8d, #ccac8d);
  d: path("M65 54.5c-4.4 0-7.6 3-10.5 5.3c-3.3 2.9-9.1 4.9-11.4 7.4s-5.4 5-6.5 9s-1.5 8.8-1.5 10s.2 1.5-2.7 0c-4.7-2.1-9.9-8.4-9.9-8.4c.6 3.9 5.7 7.4 6.2 11.1C30.1 99.1 40 104 64.5 104h.5");
}

.fmrl40xcz {
  cx: 54.5px;
  cy: 70.5px;
  r: 0.8px;
}

.hr-w3hbxl {
  fill: var(--svg-color--442823, #442823);
  d: path("M55 85s-2.5 7.5-1 11l-2-1s1.6-8 3-10m20 0s2 7.5.6 11l2-1s-1.5-8-3-10");
}

.idb12-b2h {
  fill: var(--svg-color--442823, #442823);
  d: path("M65 65s1 10 2 12l-2.4-1z");
}

.jhrcknbfb {
  d: path("M64.9 76.8c2.7 0 11.1 5.8 11.2 12.9v-.4c0-7.4-6.8-13.3-11.2-13.3s-11.2 6-11.2 13.3v.4c.1-7.1 8.5-12.9 11.2-12.9");
}

.k4_qmubzu {
  cx: 48.4px;
  cy: 70.5px;
  r: 0.8px;
}

.kcqen1bku {
  fill: var(--svg-color--7f4a41, #7f4a41);
  d: path("M67.5 58s-2.3 1.2-3 1.3c-.5-.1-2.8-1.2-2.8-1.1z");
}

.kidkwbcry {
  fill: var(--svg-color--56332b, #56332b);
  d: path("M88.1 71.4C83.3 65.5 75.6 60 65 60h-.2c-10.7 0-18.4 5.5-23.2 11.4c-5 6.1-4.6 8.5-4.6 14.3c0 21 7.4 15 12.3 17.6c5 2.5 10 1.7 15.5 1.7h.1c5.4 0 10.5.7 15.5-1.8s12.3 3.7 12.3-17.3c0-5.8.4-8.4-4.6-14.5");
}

.lgdim7bki {
  cx: 90px;
  cy: 54.2px;
  r: 2.3px;
  fill: var(--svg-color--fff, #fff);
}

.map40nbsb {
  fill: var(--svg-color--56332b, #56332b);
  d: path("M39.1 28.9s-11.6 9.7-15 20.9s-2 24.8-4.6 26.5c-3.7 2.4-7.9-11.9-9.3-13.4C8 60.5.7 54.4.2 53.3S15 35.5 21.7 32.2c8.1-3.8 18.1-4.1 17.4-3.3");
}

.n9ls112_j {
  cx: 92.3px;
  cy: 58.1px;
  r: 8.8px;
}

.o_a7jba6m {
  cx: 62.4px;
  cy: 61.5px;
  fill: var(--svg-color--331712, #331712);
  rx: 0.8px;
  ry: 1.5px;
}

.o-5kzcbla {
  fill: var(--svg-color--442823, #442823);
  d: path("M64.4 65s-1 10-2 12l2.5-1z");
}

.ogjezqb8b {
  fill: var(--svg-color--ccac8d, #ccac8d);
  d: path("M42.6 41.2c2.6-.5 7-.6 10.3.5c4.3 1.5 1 7 1.7 7.3s2-4 10-3.4c8.2.4 9 4 10.2 3.4s-1-10 11-7.8c0 0-12.7-3.4-12 5.8c0 0-7.4-5.6-17.6-.6c0 0 2.7-8.6-13.6-5.2m44 0h1zM39.1 28.9S28.3 42.5 26.7 47.7c-1.6 5.3-2.8 27-4.2 30l-5-21l9-22.6zm50.8 0s11 13.6 12.4 19c1.6 5.1 2.8 26.8 4.2 29.9l5-21.4l-9-22.3z");
}

.oxgu_lbzt {
  fill: var(--svg-color--ccac8d, #ccac8d);
  d: path("M64.6 54.5c4.3 0 7.3 2.8 10 5.3c3.4 3 9 5 11.3 7.4s5 5 6.4 9s1.4 9 1.4 10s.7 1.1 2.7.1c4.7-2.3 10-8.5 10-8.5c-.7 3.9-5.8 7.4-6.3 11.1C98.9 99.1 89 104 64.5 104h.5");
}

.pn7810b7z {
  fill: var(--svg-color--ccac8d, #ccac8d);
  d: path("M80.4 47c.9 2.8 4.1 13.3-2.1 9.8c0 0 2.6 1.5 4.2 7.2c1.7 5.7 6 6.4 6 6.4s6.5 1 11.5-3c4-3.6 5-10 3-15c-1.7-4.7-5-6.2-9.6-7.2c-5-1-14-2-13 1.5");
}

.qebgcdbqe {
  d: path("M65 65.2c0-.4 3.4-.5 5-1.7c.2 0-3.5 1.2-4.3.7c-1-.4-1-1.6-1-1.6s-.3 1.2-1 1.6c-.6.4-5-.7-5-.7s5.8 1.4 5.8 1.7s-.1 1.3-.1 2c0 2.5 0 9 .4 9c.6 1 .4-6.5.4-9c-.1-.8-.1-1.6-.2-2");
}

.so2-4zbdq {
  cx: 66.7px;
  cy: 61.5px;
  fill: var(--svg-color--331712, #331712);
  rx: 0.8px;
  ry: 1.5px;
}

.tpbadqq0s {
  fill: var(--svg-color--56332b, #56332b);
  d: path("M56.7 62.9c-1-2.3 2.6-6 8.3-6.1c5.7 0 9.3 3.7 8.3 6S69 66 65 66c-3.6 0-7-1-8-3");
}

.u50sb6b9p {
  fill: var(--svg-color--ccac8d, #ccac8d);
  d: path("M21.8 74.6s1 5.4 2.6 7s.5-1 .5-1s-1.7-1-1.4-8s-1.7 2-1.7 2m85.3 0s-1 5.4-2.6 7s-.5-1-.5-1s1.7-1 1.4-8s1.7 2 1.7 2");
}

.u5angjc8x {
  fill: var(--svg-color--efcca3, #efcca3);
  d: path("M107.4 51c0-4.5.4-8.4-1.6-11.7c-4.8-8.2-16.8-13-40.8-13s-36.6 4.8-41.4 13.1c-2 3.4-2 7-2 11.6c0 3.5-2 7-1 11c.7 5.4 1 10.6 1.8 15.4c.6 3.9 6 7.2 6.5 10.9c1.4 10 12 15 36 15v1h-.6h1v-1c23.7-.1 33.9-4.8 35.2-15c.5-3.8 5.5-7 6.1-10.9c.8-4.8 1-10 2-15.2c.6-4-1-8-1-11");
}

.uesuc_b4q {
  fill: var(--svg-color--7f4a41, #7f4a41);
  d: path("M65.2 78.6c1.7 0 4.7 1.2 7.4 3c-2.6-2.8-5.7-4.8-7.4-4.8c-2 0-5.6 2-8.3 5.4c2.8-2.2 6.4-3.6 8.3-3.6");
}
</style><g transform="translate(1.96 1.64)scale(.21854)"><path class="u5angjc8x"/><path class="oxgu_lbzt"/><path id="SVGv6Rl4jZE" class="pn7810b7z"/><g id="SVG0jxticuk"><circle class="n9ls112_j"/><circle class="lgdim7bki"/></g><use href="#SVGHCxW3bmS" transform="matrix(-1 0 0 1 128.9 0)"/><path class="fdnggdoou"/><path class="kidkwbcry"/><path class="o-5kzcbla"/><path class="idb12-b2h"/><path class="tpbadqq0s"/><path class="qebgcdbqe"/><path class="uesuc_b4q"/><path class="c_jybebbz"/><path class="hr-w3hbxl"/><use href="#SVGv6Rl4jZE" transform="matrix(-1 0 0 1 129 0)"/><path class="jhrcknbfb"/><ellipse transform="rotate(-14.46 66.71 61.46)" class="so2-4zbdq"/><ellipse transform="rotate(17.24 62.37 61.46)" class="o_a7jba6m"/><use href="#SVG0jxticuk" transform="matrix(-1 0 0 1 129.5 0)"/><path class="kcqen1bku"/><path id="SVGHCxW3bmS" class="erhg41uli"/><path class="cjo5sefpe"/><path class="ogjezqb8b"/><use href="#SVGN4LyheZG" transform="matrix(-1 0 0 1 128.5 0)"/><path class="eh-bw8bdb"/><path id="SVGN4LyheZG" class="map40nbsb"/><path class="ahlx16p4j"/><path class="u50sb6b9p"/><g id="SVGKRjyEdHH" class="a-ud5fb_p"><circle class="fmrl40xcz"/><circle class="f1jp48btq"/><circle class="k4_qmubzu"/></g><use href="#SVGKRjyEdHH" transform="matrix(-1 0 0 1 128.5 0)"/></g>`,
		"fallback": "vscode-icons:file-type-pug",
	});
}

export default Component;
