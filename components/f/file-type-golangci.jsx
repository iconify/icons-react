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
		"content": `<style>.anztrybba {
  fill: var(--svg-color--59c1ce, #59c1ce);
  d: path("M131.5 375.5v-71c-4 0-8-1-11-4a21 40 0 0 0-10 34a21 40 0 0 0 21 41");
  stroke: none;
}

.bw-hijboc {
  d: path("M205 248.7v145.4L132.2 455L60 394V248.8l6.9.1c29 0 53.6-7.7 65.3-18.8c11.7 11.1 37.2 18.8 66.2 18.8h6.6m-56 108l15 3.5l6 8.6m-18-34h15.5l8 7M149 313.5l15-3.8l5.8-8.5M114 357l-14.8 3.5l-6 8.5m18-34H95.5l-7.9 6.9m26.4-28.4l-15-3.8l-6-8.5");
}

.bx1zu7-ir {
  d: path("M84.2 70.5c-.4-.1-1.7-.6-2-1");
}

.c_dmkf2nc {
  stroke-width: var(--svg-stroke-width--0-9px, 0.9px);
}

.c469m8xpp {
  fill: var(--svg-color--fff, #fff);
  d: path("M51.4 34.7c.7-11.6 19.5-9.3 17.4 2.3c-2.4 10-18 7.5-17.4-2.3");
}

.d9_p7ropu {
  fill: var(--svg-color--97ebf6, #97ebf6);
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.dcg6_xayl {
  fill: var(--svg-color--97ebf6, #97ebf6);
  stroke: none;
}

.e2vmtqbqc {
  fill: var(--svg-color--fff, #fff);
  d: path("M46 50.7c0 1.5-.2 3.4.1 4.6q.6 1 1.8 1c.9 0 1.7-.9 1.9-1.4l.1-5.2zm7.5 0c0 1.5.4 3.4 0 4.7q-.5.8-1.7.9c-1 0-1.7-.9-1.9-1.4c-.2-1.3 0-3.5.2-5.2z");
}

.e6yocib-a {
  fill: var(--svg-color--97ebf6, #97ebf6);
  stroke-width: var(--svg-stroke-width--1-2px, 1.2px);
  d: path("M46.4 45.2c-2.1.2-3.8 2.8-2.7 4.8c1.4 2.6 4.7-.3 6.7 0c2.4 0 4.3 2.5 6.2.5c2-2.3-1-4.5-3.3-5.5z");
}

.effisz2bi {
  cx: 50px;
  cy: 50px;
  r: 50px;
}

.f1b4y6byd {
  fill: var(--svg-color--59c1ce, #59c1ce);
  d: path("M13.5 16v8l-4.1 3.5V15q1.1.9 3.7.9z");
}

.fo6lox9md {
  fill: var(--svg-color--97ebf6, #97ebf6);
  d: path("m9.4 27.5l-4-3.4v-8.2q3 0 4-1z");
}

.iu_rc8bxp {
  fill: var(--svg-color--fff, #fff);
  d: path("M47 35.7C46.3 24 27.5 26.3 29.6 38c2.4 10 18 7.4 17.4-2.3");
}

.j_v72wbno {
  fill: none;
  stroke: var(--svg-color--036d7a, #036d7a);
  stroke-linecap: round;
  stroke-width: var(--svg-stroke-width--5px, 5px);
}

.m070br20h {
  d: path("M79 68c.6 10.3 2 22.4-2.8 32c-5 10-18 13-28 12c-8.5.2-18.4-2.6-23-10c-5.5-9-3-22-2.5-32c.4-11.5-3.2-23.2.6-34.6C27.3 23.6 38 21 49.4 20c10.7 0 20.7 1.6 25.9 11.8c4.7 11.5 3 24 3.7 36z");
}

.mmpcn0bbp {
  cx: 35.5px;
  cy: 37.2px;
  r: 1px;
  fill: var(--svg-color--fff, #fff);
}

.n1mjunbsu {
  fill: var(--svg-color--fff, #fff);
}

.o2nanqb9e {
  fill: var(--svg-color--97ebf5, #97ebf5);
  d: path("M84.2 70.5c-.1 2.8-3 1.5-4.2.7s-2 0-2-2l.3-3q2.8-.3 5.2 1.3c.8.6 2.2 2.3.7 3");
}

.ob9e0eb6x {
  d: path("M70.5 25.7c8.4-6 16 7.4 6.3 10.8zm-47.3 12c-10.6-3-2.7-16.6 5.9-11z");
}

.rtox5nxlb {
  cx: 16px;
  cy: 16px;
  r: 14px;
  fill: var(--svg-color--17afc2, #17afc2);
}

.s7lhhl5em {
  fill: var(--svg-color--97ebf6, #97ebf6);
  d: path("M131.5 294.5a20.8 40.5 0 0 0-11.2 6.5a19 19 0 0 0 22.5 0a20.8 40.5 0 0 0-11.3-6.5");
}

.t0shkfw3q {
  stroke: none;
}

.w4ffin4_v {
  cx: 34.3px;
  cy: 36.6px;
  fill: var(--svg-color--178391, #178391);
  rx: 2.6px;
  ry: 2.8px;
}

.wo45c9b-r {
  cx: 131.5px;
  cy: 335px;
  rx: 21px;
  ry: 40.5px;
}

.xnkgaobie {
  stroke: var(--svg-color--178391, #178391);
}

.yaldmccwz {
  fill: var(--svg-color--178391, #178391);
  d: path("M75.5 32.5c1.4-.7 2.5-1.7 1.6-3.4c-.8-1.5-2.3-1.3-3.7-.6zM23.7 34c-1.4-.8-2.5-1.8-1.6-3.5c.8-1.5 2.3-1.3 3.7-.6zm22.5 11.1c-.2-3.7 6.8-4.1 7.7-1c.8 3-7.4 3.8-7.7 1c0-2 0 0 0 0");
  stroke: none;
}
</style><circle class="rtox5nxlb"/><mask id="SVGEl2jTbzJ" class="n1mjunbsu"><circle class="effisz2bi"/></mask><g mask="url(#SVGEl2jTbzJ)" transform="matrix(.28 0 0 .28 2 2)" class="xnkgaobie"><g class="c_dmkf2nc"><path class="o2nanqb9e"/><path class="bx1zu7-ir"/></g><g class="d9_p7ropu"><path class="ob9e0eb6x"/><path class="m070br20h"/></g><path class="e2vmtqbqc"/><path class="e6yocib-a"/><path class="yaldmccwz"/><path class="iu_rc8bxp"/><g id="SVGriMcidyH" class="t0shkfw3q"><ellipse class="w4ffin4_v"/><circle class="mmpcn0bbp"/></g><path class="c469m8xpp"/><use x="22" y="-.7" href="#SVGriMcidyH"/></g><path class="f1b4y6byd"/><path class="fo6lox9md"/><g transform="translate(2 2)scale(.056)" class="j_v72wbno"><path class="bw-hijboc"/><use href="#SVGZowUEc4n" class="dcg6_xayl"/><path class="anztrybba"/><ellipse id="SVGZowUEc4n" class="wo45c9b-r"/><path class="s7lhhl5em"/></g>`,
		"fallback": "vscode-icons:file-type-golangci",
	});
}

export default Component;
