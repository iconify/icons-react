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
		"content": `<style>.zyrxfybvv {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M14 21H6V8.123a4 4 0 0 1 3.03-3.88l4-1A.78.78 0 0 1 14 4zM3 21h11m4 0h3M14 5a4 4 0 0 1 4 4v12m-8-9h.01");
}
</style><path class="zyrxfybvv"/>`,
		"fallback": "coolicons:door-open-round",
	});
}

export default Component;
