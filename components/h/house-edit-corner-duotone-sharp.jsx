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

.rb0g3eb3s {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m19.14 9.248l-.658.752h-.302a4 4 0 0 0-3.012 1.168l-4 4A4 4 0 0 0 10 18v3H4V10l8-7ZM14 18l4-4l3 3l-4 4h-3Z");
}

.to0kczcod {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H4V10l8-7l7.14 6.247M14 21v-3l4-4l3 3l-4 4Z");
}
</style><g class="ft5dv1b6b"><path class="rb0g3eb3s"/><path class="to0kczcod"/></g>`,
		"fallback": "coolicons:house-edit-corner-duotone-sharp",
	});
}

export default Component;
