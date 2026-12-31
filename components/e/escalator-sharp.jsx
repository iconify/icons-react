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
		"content": `<style>.j74wu8d-v {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 17h5l9-9h4v4h-2l-9 9H3zM5 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0m2 5v3");
}
</style><path class="j74wu8d-v"/>`,
		"fallback": "coolicons:escalator-sharp",
	});
}

export default Component;
