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
		"content": `<style>.ow6k9bbjl {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M8 10h8v5h-2v6h-4v-6H8zm2-5a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><path class="ow6k9bbjl"/>`,
		"fallback": "coolicons:man-sharp",
	});
}

export default Component;
