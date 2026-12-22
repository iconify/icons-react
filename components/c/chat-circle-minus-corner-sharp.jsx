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
		"content": `<style>.j3sg9ccgh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11.735 20.94A8.9 8.9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.892-3.034M15 17h6");
}
</style><path class="j3sg9ccgh"/>`,
		"fallback": "coolicons:chat-circle-minus-corner-sharp",
	});
}

export default Component;
