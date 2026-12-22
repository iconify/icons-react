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
		"content": `<style>.gpjl0sblj {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 17H7l-4 4V3h18v8.535M18 15v3m0 3h.01");
}
</style><path class="gpjl0sblj"/>`,
		"fallback": "coolicons:chat-warning-corner-sharp",
	});
}

export default Component;
