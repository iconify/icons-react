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
		"content": `<style>.e1y6m80ok {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M10 12V9c0-.369.446-.554.707-.293l2.586 2.586a1 1 0 0 1 0 1.414l-2.586 2.586A.414.414 0 0 1 10 15z");
}
</style><path class="e1y6m80ok"/>`,
		"fallback": "coolicons:caret-right-duocolor-round",
	});
}

export default Component;
