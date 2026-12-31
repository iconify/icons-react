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
		"content": `<style>.dok2bgbrc {
  d: path("m10.25 13.75l1.043 1.043a1 1 0 0 0 1.414 0l2.086-2.086a1 1 0 0 0 0-1.414l-2.086-2.086a1 1 0 0 0-1.414 0l-2.086 2.086a1 1 0 0 0 0 1.414zM18 19l2.293-2.293a1 1 0 0 0 0-1.414l-1.086-1.086a1 1 0 0 0-1.414 0l-3.586 3.586a1 1 0 0 0 0 1.414l1.086 1.086a1 1 0 0 0 1.414 0zM8 8l1.793-1.793a1 1 0 0 0 0-1.414L8.707 3.707a1 1 0 0 0-1.414 0L3.707 7.293a1 1 0 0 0 0 1.414l1.086 1.086a1 1 0 0 0 1.414 0zm5.75 5.75L16 16m-5.75-5.75L8 8");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.orwakzbxi {
  stroke-opacity: 0.4;
  d: path("M10.25 13.75L8.5 15.5M10 21a7 7 0 0 1-7-7");
}
</style><g class="nrj6p8qat"><path class="orwakzbxi"/><path class="dok2bgbrc"/></g>`,
		"fallback": "coolicons:satellite-duocolor",
	});
}

export default Component;
