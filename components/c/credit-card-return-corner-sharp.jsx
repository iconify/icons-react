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
		"content": `<style>.wv7-9timi {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 19H3V5h18v6M3 9h18M7 15h4m10 0v3h-7m3-3l-3 3l3 3");
}
</style><path class="wv7-9timi"/>`,
		"fallback": "coolicons:credit-card-return-corner-sharp",
	});
}

export default Component;
