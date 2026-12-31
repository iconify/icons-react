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
		"content": `<style>.afuq86zmz {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M8 8L6.207 9.793a1 1 0 0 1-1.414 0L3.707 8.707a1 1 0 0 1 0-1.414l3.586-3.586a1 1 0 0 1 1.414 0l1.086 1.086a1 1 0 0 1 0 1.414Zm1.207 4.707a1 1 0 0 1 0-1.414l2.086-2.086a1 1 0 0 1 1.414 0l2.086 2.086a1 1 0 0 1 0 1.414l-2.086 2.086a1 1 0 0 1-1.414 0Zm7.5 7.586a1 1 0 0 1-1.414 0l-1.086-1.086a1 1 0 0 1 0-1.414l3.586-3.586a1 1 0 0 1 1.414 0l1.086 1.086a1 1 0 0 1 0 1.414Z");
}

.ft5dv1b6b {
  fill: none;
}

.mcx7v7baw {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m10.25 13.75l1.043 1.043a1 1 0 0 0 1.414 0l2.086-2.086a1 1 0 0 0 0-1.414l-2.086-2.086a1 1 0 0 0-1.414 0l-2.086 2.086a1 1 0 0 0 0 1.414zM18 19l2.293-2.293a1 1 0 0 0 0-1.414l-1.086-1.086a1 1 0 0 0-1.414 0l-3.586 3.586a1 1 0 0 0 0 1.414l1.086 1.086a1 1 0 0 0 1.414 0zM8 8l1.793-1.793a1 1 0 0 0 0-1.414L8.707 3.707a1 1 0 0 0-1.414 0L3.707 7.293a1 1 0 0 0 0 1.414l1.086 1.086a1 1 0 0 0 1.414 0zm5.75 5.75L16 16m-5.75-5.75L8 8m2.25 5.75L8.5 15.5M10 21a7 7 0 0 1-7-7");
}
</style><g class="ft5dv1b6b"><path class="afuq86zmz"/><path class="mcx7v7baw"/></g>`,
		"fallback": "coolicons:satellite-duotone",
	});
}

export default Component;
