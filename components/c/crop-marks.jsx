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
		"content": `<style>.ie3pekbsv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 8C7 7.4477 7.4477 7 8 7L16 7C16.5523 7 17 7.4477 17 8L17 16C17 16.5523 16.5523 17 16 17L8 17C7.4477 17 7 16.5523 7 16L7 8ZM7 2L7 3M7 21L7 22M2 7L3 7M21 7L22 7M17 2L17 3M17 21L17 22M2 17L3 17M21 17L22 17");
}
</style><path class="ie3pekbsv"/>`,
		"fallback": "keyline-icons:crop-marks",
	});
}

export default Component;
