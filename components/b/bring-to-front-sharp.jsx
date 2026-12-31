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
		"content": `<style>.j2-w_qbdz {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 4V3H3v7h1m16 4h1v7h-7v-1M8 8h8v8H8Z");
}
</style><path class="j2-w_qbdz"/>`,
		"fallback": "coolicons:bring-to-front-sharp",
	});
}

export default Component;
