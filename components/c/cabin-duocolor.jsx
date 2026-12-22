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
		"content": `<style>.jmusd6bwh {
  stroke-opacity: 0.4;
  d: path("M4.218 10h15.564M10 21v-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.t12-sj0dq {
  d: path("M12 21H6a2 2 0 0 1-2-2v-8.092a2 2 0 0 1 .683-1.506l6-5.25a2 2 0 0 1 2.634 0l6 5.25A2 2 0 0 1 20 10.908V19a2 2 0 0 1-2 2zm5-13.625V3");
}
</style><g class="nrj6p8qat"><path class="jmusd6bwh"/><path class="t12-sj0dq"/></g>`,
		"fallback": "coolicons:cabin-duocolor",
	});
}

export default Component;
