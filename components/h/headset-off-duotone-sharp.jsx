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
		"content": `<style>.e4y0js3me {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M5 10a7 7 0 0 1 13.218-3.218M3 10h5v7H3zm18 0v7h-5v-2m5 0v6h-8M3 22L22 3");
}

.ft5dv1b6b {
  fill: none;
}

.hvmqq8qyw {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 17v-7h5v7Zm18-7v7h-5v-2Z");
}
</style><g class="ft5dv1b6b"><path class="hvmqq8qyw"/><path class="e4y0js3me"/></g>`,
		"fallback": "coolicons:headset-off-duotone-sharp",
	});
}

export default Component;
