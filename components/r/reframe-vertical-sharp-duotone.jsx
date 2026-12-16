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
		"content": `<style>.av-xarbzj {
  fill: currentColor;
  d: path("M3 7C2.4477 7 2 7.4477 2 8L2 16C2 16.5523 2.4477 17 3 17L21 17C21.5523 17 22 16.5523 22 16L22 8C22 7.4477 21.5523 7 21 7L3 7Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.q2lp4_b5i {
  stroke-opacity: 0.4;
  d: path("M6 5L6 2L8.5 2M10.5 2L13.5 2M15.5 2L18 2L18 5M6 19L6 22L8.5 22M10.5 22L13.5 22M15.5 22L18 22L18 19");
}
</style><g class="gp_8x1bzb"><path class="q2lp4_b5i"/><path class="av-xarbzj"/></g>`,
		"fallback": "keyline-icons:reframe-vertical-sharp-duotone",
	});
}

export default Component;
