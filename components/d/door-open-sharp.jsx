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
		"content": `<style>.ieu0-b33s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m6 5l8-2v18H6zM3 21h11m4 0h3M14 5h4v16m-8-9h.01");
}
</style><path class="ieu0-b33s"/>`,
		"fallback": "coolicons:door-open-sharp",
	});
}

export default Component;
