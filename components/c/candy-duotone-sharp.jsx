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

.lkp0z_96s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m16 3l5 5l-5 1a5 5 0 0 1-7 7l-1 5l-5-5l5-1a5 5 0 0 1 7-7Zm-1 5l1 1a5 5 0 0 0-1-1m-6 8l-1-1c.284.379.621.716 1 1");
}

.vpq4umbru {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M7 12a5 5 0 1 0 10 0a5 5 0 0 0-10 0m8-4l1-5l5 5l-5 1m-7 7l-1 5l-5-5l5-1");
}
</style><g class="ft5dv1b6b"><path class="lkp0z_96s"/><path class="vpq4umbru"/></g>`,
		"fallback": "coolicons:candy-duotone-sharp",
	});
}

export default Component;
