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
		"content": `<style>.yg5_4r27p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M13 3H5v18h14V9m-6-6l6 6m-6-6v6h6m-7 3q1.5 1 3 1v1c0 2-1 3-3 4c-2-1-3-2-3-4v-1q1.5 0 3-1");
}
</style><path class="yg5_4r27p"/>`,
		"fallback": "coolicons:file-shield-sharp",
	});
}

export default Component;
