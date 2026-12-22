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
		"content": `<style>.am1m-vz9f {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm7 16H3v-6h8.344M7 7zm0 10zm7 4v-3l4-4l3 3l-4 4Z");
}
</style><path class="am1m-vz9f"/>`,
		"fallback": "coolicons:server-edit-corner-sharp",
	});
}

export default Component;
