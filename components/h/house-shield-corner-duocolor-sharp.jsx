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
		"content": `<style>.b2u6-1ckh {
  d: path("M11.567 21H4V10l8-7l7.598 6.648");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.o4v6s6bkg {
  stroke-opacity: 0.4;
  d: path("M18 15q1.5 1 3 1v1c0 2-1.25 3.25-3 4c-1.75-.75-3-2-3-4v-1q1.5 0 3-1");
}
</style><g class="nrj6p8qat"><path class="o4v6s6bkg"/><path class="b2u6-1ckh"/></g>`,
		"fallback": "coolicons:house-shield-corner-duocolor-sharp",
	});
}

export default Component;
