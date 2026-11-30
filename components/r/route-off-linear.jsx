import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ayo73pbzj {
  d: path("M2 2L22 22");
}

.fhlp74bpc {
  d: path("M13.333 14L13.6771 13.6774");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.m2ozn8bvx {
  d: path("M15.4607 12.0054L15.9997 11.5L13.333 9");
}

.nbce39p8z {
  d: path("M16.0005 11.5H14.9561");
}

.q2s7c8d-t {
  d: path("M17.8579 17.8579C15.0964 20.6193 13.7157 22 12 22C10.2843 22 8.9036 20.6193 6.1421 17.8579C3.3807 15.0964 2 13.7157 2 12C2 10.2843 3.3807 8.90359 6.1421 6.14209");
}

.q6kxz1zup {
  d: path("M7.88086 4.4254C9.57026 2.8085 10.687 2 11.9999 2C13.7156 2 15.0963 3.3807 17.8578 6.1421C20.6192 8.9036 21.9999 10.2843 21.9999 12C21.9999 13.3129 21.1914 14.4296 19.5745 16.119");
}

.st9hidbpv {
  d: path("M11.5 11.5H10.6667C9.7778 11.5 8 12 8 14");
}
</style><g class="hntgybcog"><path class="q2s7c8d-t"/><path class="q6kxz1zup"/><path class="fhlp74bpc"/><path class="m2ozn8bvx"/><path class="nbce39p8z"/><path class="st9hidbpv"/><path class="ayo73pbzj"/></g>`,
		"fallback": "solar:route-off-linear",
	});
}

export default Component;
