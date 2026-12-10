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
		"content": `<style>.dtvh8ixkr {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M7 16v-5a5 5 0 0 1 10 0v5");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.g597t8mkr {
  d: path("M7 16v-5a5 5 0 0 1 10 0v5");
}

.h_z6hlt9w {
  d: path("M2 15c3 3 17 3 20 0");
}

.jpt876ljo {
  stroke-width: var(--svg-stroke-width--5px, 5px);
  d: path("M2 15c3 3 17 3 20 0");
  opacity: var(--svg-opacity--0-2, 0.2);
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dtvh8ixkr"/><path class="jpt876ljo"/><path class="g597t8mkr"/><path class="h_z6hlt9w"/></g>`,
		"fallback": "iconmind:sunhat-duotone-regular",
	});
}

export default Component;
