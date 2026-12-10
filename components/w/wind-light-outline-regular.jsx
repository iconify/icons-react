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
		"content": `<style>.ioxm8ocul {
  d: path("M7 19h14");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.sa97qab2r {
  d: path("M3 9h11a3 3 0 1 0 -3 -3");
}
</style><g class="nrj6p8qat"><path class="sa97qab2r"/><path class="ioxm8ocul"/></g>`,
		"fallback": "iconmind:wind-light-outline-regular",
	});
}

export default Component;
