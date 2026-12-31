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
		"content": `<style>.mr18u6a2n {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 17H3V3h18v7M7 8h7m-7 4h3m4 7l5-5l2 2l-5 5Z");
}
</style><path class="mr18u6a2n"/>`,
		"fallback": "coolicons:chalkboard-text-sharp",
	});
}

export default Component;
