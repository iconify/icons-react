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
		"content": `<style>.wr16cwsdm {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3h7v7H3Zm11 11h7v7h-7Zm0-6h2v2m-6 6H8v-2");
}
</style><path class="wr16cwsdm"/>`,
		"fallback": "coolicons:send-to-back-sharp",
	});
}

export default Component;
