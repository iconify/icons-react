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
		"content": `<style>.dbeccqnen {
  stroke-opacity: 0.4;
  d: path("M3 7a10.8 10.8 0 0 1 3-3m12 0a10.8 10.8 0 0 1 3 3");
}

.mgifrr-jr {
  d: path("M4 16a8 8 0 1 1 16 0M3 18a2 2 0 0 1 2-2h14a2 2 0 1 1 0 4H5a2 2 0 0 1-2-2m9-10V4m-2 0h4");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dbeccqnen"/><path class="mgifrr-jr"/></g>`,
		"fallback": "coolicons:concierge-bell-duocolor-round",
	});
}

export default Component;
