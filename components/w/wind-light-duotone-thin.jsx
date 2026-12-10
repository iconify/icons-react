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
		"content": `<style>.blems6bjq {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M7 19h14");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.hntgybcog {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
}

.ioxm8ocul {
  d: path("M7 19h14");
}

.sa97qab2r {
  d: path("M3 9h11a3 3 0 1 0 -3 -3");
}

.yf6dn71im {
  stroke-width: var(--svg-stroke-width--4-5px, 4.5px);
  d: path("M3 9h11a3 3 0 1 0 -3 -3");
  opacity: var(--svg-opacity--0-2, 0.2);
}
</style><g class="hntgybcog"><path class="yf6dn71im"/><path class="blems6bjq"/><path class="sa97qab2r"/><path class="ioxm8ocul"/></g>`,
		"fallback": "iconmind:wind-light-duotone-thin",
	});
}

export default Component;
