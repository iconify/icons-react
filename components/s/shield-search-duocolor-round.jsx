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
		"content": `<style>.b2jsh3bku {
  d: path("M12 3q3.5 3 7 3a1 1 0 0 1 1 1v3c0 5.5-3.5 9-8 11c-4.5-2-8-5.5-8-11V7a1 1 0 0 1 1-1q3.5 0 7-3");
}

.mimdh0vpu {
  stroke-opacity: 0.4;
  d: path("M9 11.5a2.5 2.5 0 1 0 5 0a2.5 2.5 0 0 0-5 0m4.268 1.768L15 15");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="mimdh0vpu"/><path class="b2jsh3bku"/></g>`,
		"fallback": "coolicons:shield-search-duocolor-round",
	});
}

export default Component;
