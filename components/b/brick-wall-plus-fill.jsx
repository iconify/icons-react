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
		"content": `<style>.anbo_zbot {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M6 2L18 2C20.2091 2 22 3.7909 22 6L22 11C22 11.5523 21.5523 12 21 12L15 12C13.3431 12 12 13.3431 12 15L12 21C12 21.5523 11.5523 22 11 22L6 22C3.7909 22 2 20.2091 2 18L2 6C2 3.7909 3.7909 2 6 2ZM4 8L4 10L20 10L20 8ZM11 4L11 8L13 8L13 4ZM6 10L6 14L8 14L8 10ZM4 14L4 16L10 16L10 14Z");
  stroke: none;
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.yr5z-vu-e {
  d: path("M18 15L18 21M15 18L21 18");
}
</style><g class="nrj6p8qat"><path clip-rule="evenodd" class="anbo_zbot"/><path class="yr5z-vu-e"/></g>`,
		"fallback": "keyline-icons:brick-wall-plus-fill",
	});
}

export default Component;
