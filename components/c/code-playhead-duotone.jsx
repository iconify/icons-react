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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r5xei_bxp {
  stroke-opacity: 0.4;
  d: path("M6 3L2 7L6 11M18 3L22 7L18 11M2 18L6 18M12 18L22 18");
}

.xb8mxjjgv {
  fill: currentColor;
  d: path("M9 14C11.2091 14 13 15.7909 13 18C13 20.2091 11.2091 22 9 22C6.7909 22 5 20.2091 5 18C5 15.7909 6.7909 14 9 14Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="r5xei_bxp"/><path class="xb8mxjjgv"/></g>`,
		"fallback": "keyline-icons:code-playhead-duotone",
	});
}

export default Component;
