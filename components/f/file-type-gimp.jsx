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
		"content": `<style>.a75ntl9uv {
  fill: var(--svg-color--000, #000);
  d: path("M1399.1 725.88c.15.27.44-1.03.33-1.93c-.23-2.01-2.35-2.58-3.09-1.79c-.63.66-.49 1.66.01 2.27c.5.6 1.25.61 1.74.72s.83.4 1.01.73");
}

.c3jrpi81n {
  fill: var(--svg-color--8c8073, #8c8073);
  d: path("M206.45 172.04h.1c.08.02.2.12.24.24s1.67 8.37-.66 13.12s-7.47 6.19-10.44 6.16c-4.98.08-9.3-1.7-11.3-5.76c2.17-.07 2.88-2.16 2.92-3.9c.01-.54.85-6.4 1.05-6.65q.1-.08.17.03a6.7 6.7 0 0 0 2.64 2.51c1.74.75 2.87 1.03 5.43.57a14.6 14.6 0 0 0 9.55-6.13q.15-.2.3-.2z");
}

.cx5y6wirt {
  cx: 191.72px;
  cy: 182.06px;
  rx: 1.72px;
  ry: 2.09px;
}

.etxz4hhfw {
  fill: var(--svg-color--bbb, #bbb);
  d: path("M202.84 190.87c.08.3.38.16.56.26s.2.42.5.34s.7-.79.62-1.08c-.09-.3-.38-.16-.56-.26s-.22-.42-.52-.34c-.3.09-.68.79-.6 1.09");
}

.ff-b9qb7x {
  fill: var(--svg-color--8c8073, #8c8073);
  d: path("M1397.7 722.21c.13-.21.82.07.97.18c-.3-.5-1.87-1.1-2.56-.34s-.06 2.1.2 2.4c-.07-.18-.23-.78-.07-.9s.53.55.84.36s-.29-.71.01-.96s.73.45 1 .13c.22-.27-.5-.68-.4-.87");
}

.g7a3pz06p {
  cx: 191.11px;
  cy: 181.94px;
  fill: var(--svg-color--fff, #fff);
  rx: 2.86px;
  ry: 3.2px;
}

.m--3xzbrn {
  d: path("M200.3 186.4c-.17-.09.04-.28.42-.29q.35-.03.81.22c.81.46.84 1.03.57 1.15c-.2.1-.9-.45-.9-.45l-.89-.6");
}

.p3ir_w3-w {
  d: path("M1390.9 716.8h13.5v14.1h-13.5zm5.4 7.6l-.11-.21l-.14-.74l1.6-1.37h.48l.47.27l-.5-.5l-1.07-.2l-1.1.7l-.1 1.2l.3.8z");
}

.ph160q_ae {
  cx: 191.73px;
  cy: 180.91px;
  r: 0.78px;
  fill: var(--svg-color--fff, #fff);
}

.u6bho-bsd {
  d: path("M201.11 186.57c-1.6 2.21-4.03 3.55-8 2.98c-.53-.07-.92.62 1.44.71c2.97.12 5.53-.76 7.27-3.18z");
}

.w1ucm812t {
  cx: 183.94px;
  cy: 180.63px;
  r: 1.32px;
  fill: var(--svg-color--fff, #fff);
}

.wda_4v7qa {
  cx: 143.64px;
  cy: 216.03px;
  rx: 2.43px;
  ry: 3.14px;
}

.xgppswrii {
  fill: var(--svg-color--f2840d, #f2840d);
  d: path("M200.76 188.27c-.66-.28-1.57.66-1.23.91c.53.34 2.37 1.52 2.75 1.72c.46.24 1.1-.19 1.1-.19l.2-.38s0-.77-.46-1c-.3-.16-1.5-.7-2.35-1.06z");
}

.xuln2c3yk {
  cx: 198.31px;
  cy: 182.09px;
  rx: 2.32px;
  ry: 2.54px;
}

.y0tfts3st {
  cx: 198.31px;
  cy: 180.7px;
  r: 1px;
  fill: var(--svg-color--fff, #fff);
}

.yd8677blt {
  cx: 197.4px;
  cy: 181.95px;
  fill: var(--svg-color--fff, #fff);
  rx: 3.75px;
  ry: 3.83px;
}
</style><defs><clipPath id="SVGa2kmJaWH"><path class="p3ir_w3-w"/></clipPath><clipPath id="SVGLxGbbRZN"><path id="SVGubVzlcod" class="a75ntl9uv"/></clipPath></defs><g transform="translate(-194.57 -182.22)scale(1.0823)"><use clip-path="url(#SVGa2kmJaWH)" href="#SVGubVzlcod" transform="translate(-1192.1 -531.63)"/><path class="c3jrpi81n"/><ellipse class="g7a3pz06p"/><ellipse class="cx5y6wirt"/><circle class="ph160q_ae"/><ellipse transform="rotate(-11.79)skewX(-.14)" class="wda_4v7qa"/><circle class="w1ucm812t"/><path class="m--3xzbrn"/><path class="u6bho-bsd"/><path class="xgppswrii"/><path class="etxz4hhfw"/><ellipse class="yd8677blt"/><ellipse class="xuln2c3yk"/><circle class="y0tfts3st"/><path clip-path="url(#SVGLxGbbRZN)" transform="translate(-1192.1 -531.63)" class="ff-b9qb7x"/></g>`,
		"fallback": "vscode-icons:file-type-gimp",
	});
}

export default Component;
