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
		"content": `<style>.gkr5zv4ji {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M7 19h14");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.ioxm8ocul {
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

.ua_7zmbqg {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M3 9h11a3 3 0 1 0 -3 -3");
  opacity: var(--svg-opacity--0-2, 0.2);
}
</style><g class="nrj6p8qat"><path class="ua_7zmbqg"/><path class="gkr5zv4ji"/><path class="sa97qab2r"/><path class="ioxm8ocul"/></g>`,
		"fallback": "iconmind:wind-light-duotone-regular",
	});
}

export default Component;
