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
		"content": `<style>.isn6acb0w {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h14V9m-6-6l6 6m-6-6v6h6M5 17l3-3l2 2l4-4l5 5M8 9a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="isn6acb0w"/>`,
		"fallback": "coolicons:file-image-sharp",
	});
}

export default Component;
