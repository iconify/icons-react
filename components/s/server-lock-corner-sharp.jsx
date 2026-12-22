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
		"content": `<style>.ct-ikei_v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm8 16H3v-6h8.537M7 7zm0 10zm8 0h6v4h-6Zm1 0v-1a2 2 0 1 1 4 0v1");
}
</style><path class="ct-ikei_v"/>`,
		"fallback": "coolicons:server-lock-corner-sharp",
	});
}

export default Component;
