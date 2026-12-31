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
		"content": `<style>.ap3k7ib5a {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 17H6a2 2 0 0 1-2-2c0-1 1-1 1-2v-3a7 7 0 0 1 14 0v3c0 1 1 1 1 2a2 2 0 0 1-2 2zm-3 0v1a3 3 0 0 0 6 0v-1m-5-8l4 4m0-4l-4 4");
}

.ft5dv1b6b {
  fill: none;
}

.n6nj6wyhd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M18 17h-3v1a3 3 0 1 1-6 0v-1H6a2 2 0 0 1-2-2c0-1 1-1 1-2v-3a7 7 0 1 1 14 0v3c0 1 1 1 1 2a2 2 0 0 1-2 2");
}
</style><g class="ft5dv1b6b"><path class="n6nj6wyhd"/><path class="ap3k7ib5a"/></g>`,
		"fallback": "coolicons:bell-close-duotone-round",
	});
}

export default Component;
