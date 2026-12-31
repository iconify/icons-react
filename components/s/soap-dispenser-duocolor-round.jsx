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
		"content": `<style>.iabg70p4v {
  d: path("M7 12a3 3 0 0 1 3-3h4a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3Zm3-3V8a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v1");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.tbbad3b2i {
  stroke-opacity: 0.4;
  d: path("M12 7V3M9 3h4a2 2 0 0 1 2 2");
}
</style><g class="nrj6p8qat"><path class="tbbad3b2i"/><path class="iabg70p4v"/></g>`,
		"fallback": "coolicons:soap-dispenser-duocolor-round",
	});
}

export default Component;
