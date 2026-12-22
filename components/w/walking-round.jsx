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
		"content": `<style>.og3oqnbqt {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m12 10l-1 5l3 6m-3-6l-3 6m4-11l2 3l2 1m-4-4l-3 2l-1 3m4-10a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}
</style><path class="og3oqnbqt"/>`,
		"fallback": "coolicons:walking-round",
	});
}

export default Component;
