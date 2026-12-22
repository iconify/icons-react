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
		"content": `<style>.x2qbu2b6u {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm9 16H3v-6h9.128M7 7zm0 10zm9-1l4 4m0-4l-4 4");
}
</style><path class="x2qbu2b6u"/>`,
		"fallback": "coolicons:server-close-corner-sharp",
	});
}

export default Component;
