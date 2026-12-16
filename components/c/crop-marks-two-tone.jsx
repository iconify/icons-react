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
		"content": `<style>.eacxssb8g {
  d: path("M7 8C7 7.4477 7.4477 7 8 7L16 7C16.5523 7 17 7.4477 17 8L17 16C17 16.5523 16.5523 17 16 17L8 17C7.4477 17 7 16.5523 7 16L7 8ZM7 2L7 3M7 21L7 22M2 7L3 7M21 7L22 7M17 2L17 3M17 21L17 22M2 17L3 17M21 17L22 17");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.zma000fkl {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6 8C6 6.8954 6.8954 6 8 6L16 6C17.1046 6 18 6.8954 18 8L18 16C18 17.1046 17.1046 18 16 18L8 18C6.8954 18 6 17.1046 6 16L6 8Z");
  stroke: none;
}
</style><g class="nrj6p8qat"><path class="zma000fkl"/><path class="eacxssb8g"/></g>`,
		"fallback": "keyline-icons:crop-marks-two-tone",
	});
}

export default Component;
