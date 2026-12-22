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
		"content": `<style>.niu89ubvc {
  stroke-opacity: 0.4;
  d: path("M18 15h.01M18 18v3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p4-8uywgp {
  d: path("M5 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M3 21a6 6 0 0 1 10.49-3.98");
}
</style><g class="nrj6p8qat"><path class="niu89ubvc"/><path class="p4-8uywgp"/></g>`,
		"fallback": "coolicons:user-info-corner-duocolor-sharp",
	});
}

export default Component;
