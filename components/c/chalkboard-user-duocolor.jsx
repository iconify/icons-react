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

.vk2n5516c {
  d: path("M5 11a3 3 0 1 0 6 0a3 3 0 0 0-6 0M3 21c0-2.21 2.239-4 5-4s5 1.79 5 4");
}

.w6osmdnoy {
  stroke-opacity: 0.4;
  d: path("M3 6V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-3m-2-4l3-6");
}
</style><g class="nrj6p8qat"><path class="w6osmdnoy"/><path class="vk2n5516c"/></g>`,
		"fallback": "coolicons:chalkboard-user-duocolor",
	});
}

export default Component;
