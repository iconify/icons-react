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
		"content": `<style>.a9p-whs5k {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M15 12v3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.ae-e09b3w {
  d: path("M3 12h18");
}

.d2wf4fbyq {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M9 12v3");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.fx63l30wc {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M3 12h18");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.g7c6_g9qq {
  d: path("M9 12v3");
}

.h1h08f6go {
  d: path("M15 12v3");
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.k_6oqcb3n {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M3 7v10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.m4gihbb5n {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M21 7v10");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.s9426ibpt {
  d: path("M3 7v10");
}

.zb-4rhbsf {
  d: path("M21 7v10");
}
</style><g class="hntgybcog"><path class="fx63l30wc"/><path class="k_6oqcb3n"/><path class="d2wf4fbyq"/><path class="a9p-whs5k"/><path class="m4gihbb5n"/><path class="ae-e09b3w"/><path class="s9426ibpt"/><path class="g7c6_g9qq"/><path class="h1h08f6go"/><path class="zb-4rhbsf"/></g>`,
		"fallback": "iconmind:map-scale-duotone-thin",
	});
}

export default Component;
