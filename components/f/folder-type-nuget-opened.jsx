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
		"content": `<style>.bv2ee39-b {
  stop-color: var(--svg-color--16adff, #16adff);
  stop-opacity: 0.69;
}

.ebo_fibdt {
  fill: var(--svg-color--cbedf2, #cbedf2);
  fill-opacity: var(--svg-fill-opacity--0-93, 0.93);
  d: path("M14.08 12.66a2.04 2.04 0 1 1-4.08 0a2.04 2.04 0 1 1 4.08 0");
}

.h-u97vs8u {
  stop-color: var(--svg-color--0663b4, #0663b4);
}

.i1x2zac2t {
  stop-color: var(--svg-color--047fc7, #047fc7);
}

.j_mj1lbwj {
  width: 14.57px;
  height: 14.57px;
  x: 14.53px;
  y: 15.14px;
  fill: var(--svg-color--016fd2, #016fd2);
  rx: 4.57px;
  ry: 4.57px;
}

.j5xpq0bzq {
  fill: var(--svg-color--fff, #fff);
  d: path("M28.38 25.2a3.73 3.73 0 1 1-7.47 0a3.73 3.73 0 1 1 7.47 0m-8.46-6.82a2.16 2.16 0 0 1-4.32 0a2.16 2.16 0 0 1 4.32 0");
}

.j9fnytxtz {
  fill: var(--svg-color--5fffe6, #5fffe6);
  d: path("M30.63 18.76a5.47 5.47 0 0 0-5.45-5.05h-6.15a5.47 5.47 0 0 0-5.47 5.47v5.98l.02.37q.58.03 1.18.03a22 22 0 0 0 15.87-6.8");
  opacity: var(--svg-opacity--0-17, 0.17);
}

.q1imd7ygz {
  fill: var(--svg-color--7baddb, #7baddb);
  d: path("M25.7 13.7H.5l3.8 12.8h25.2z");
}

.q9efswbws {
  fill: var(--svg-color--7baddb, #7baddb);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 18.7H6.6V11.8h20.8Zm0-14.5h-8.2l1.1-2.1h7.1Z");
}

.tdfx82u4g {
  d: path("M13.62 12.66a1.58 1.58 0 0 1-3.15 0a1.58 1.58 0 0 1 3.15 0");
}

.wbjip0bsd {
  width: 17.79px;
  height: 17.79px;
  x: 13.21px;
  y: 13.19px;
  fill: var(--svg-color--c7ebf1, #c7ebf1);
  rx: 5.78px;
  ry: 5.78px;
}

.wk71h_bwj {
  width: 17.09px;
  height: 16.92px;
  x: 13.56px;
  y: 13.71px;
  opacity: var(--svg-opacity--0-82, 0.82);
  rx: 5.47px;
  ry: 5.47px;
}

.ymr_cqbuq {
  stop-color: var(--svg-color--11abe8, #11abe8);
}
</style><defs><radialGradient id="SVG740DbqyO" cx="304.44" cy="-324.06" r="8.9" gradientTransform="matrix(1.711 .138 .094 -1.169 -468.32 -398.71)" gradientUnits="userSpaceOnUse"><stop offset="0" class="h-u97vs8u"/><stop offset="1" class="bv2ee39-b"/></radialGradient><linearGradient id="SVGq9wjccib" x1="262.56" x2="262.56" y1="-662.43" y2="-659.1" gradientTransform="matrix(1 0 0 -1 -250.52 -647.96)" gradientUnits="userSpaceOnUse"><stop offset="0" class="i1x2zac2t"/><stop offset="1" class="ymr_cqbuq"/></linearGradient></defs><path class="q9efswbws"/><path class="q1imd7ygz"/><g transform="translate(-1.15 -1.13)"><rect class="wbjip0bsd"/><rect fill="url(#SVG740DbqyO)" class="wk71h_bwj"/><rect class="j_mj1lbwj"/><path class="j9fnytxtz"/><path class="j5xpq0bzq"/><path class="ebo_fibdt"/><path fill="url(#SVGq9wjccib)" class="tdfx82u4g"/></g>`,
		"fallback": "vscode-icons:folder-type-nuget-opened",
	});
}

export default Component;
