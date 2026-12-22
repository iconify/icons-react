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
		"content": `<style>.bo-rmqm7p {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 4h18v6H3zm11 16H3v-6h11M7 7zm0 10zm11-2v3m0 3h.01");
}
</style><path class="bo-rmqm7p"/>`,
		"fallback": "coolicons:server-warning-corner-sharp",
	});
}

export default Component;
