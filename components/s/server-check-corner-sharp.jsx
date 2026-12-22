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
		"content": `<style>.ix-2q4bmh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm8.127 16H3v-6h9.355M7 7zm0 10zm8 1l2 2l4-4");
}
</style><path class="ix-2q4bmh"/>`,
		"fallback": "coolicons:server-check-corner-sharp",
	});
}

export default Component;
