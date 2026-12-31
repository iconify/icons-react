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
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.im20l2bab {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 5a2 2 0 1 1 3.999-.001A2 2 0 0 1 5 5m10 0a2 2 0 1 1 3.999-.001A2 2 0 0 1 15 5m-4 5v3H9v8H5v-8H3v-3Zm7 0l3 8h-2v3h-4v-3h-2l3-8Z");
}

.srgnybcwa {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 10h8v3H9v8H5v-8H3zm13 0h2l3 8h-2v3h-4v-3h-2zM5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m10 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="ft5dv1b6b"><path class="im20l2bab"/><path class="srgnybcwa"/></g>`,
		"fallback": "coolicons:restroom-duotone-sharp",
	});
}

export default Component;
