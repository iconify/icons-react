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
		"content": `<style>.dax2p4b0u {
  stroke-opacity: 0.4;
  d: path("m15 18l2 2l4-4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.x7omo99up {
  d: path("M11.536 21H4V9h16v3M8 9V7a4 4 0 0 1 8 0v2");
}
</style><g class="nrj6p8qat"><path class="dax2p4b0u"/><path class="x7omo99up"/></g>`,
		"fallback": "coolicons:lock-check-corner-duocolor-sharp",
	});
}

export default Component;
