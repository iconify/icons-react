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
		"content": `<style>.d73l2kixc {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 21H4V9h12M8 9V7a4 4 0 0 1 8 0v2m-2 12v-3l4-4l3 3l-4 4Z");
}
</style><path class="d73l2kixc"/>`,
		"fallback": "coolicons:lock-edit-corner-sharp",
	});
}

export default Component;
