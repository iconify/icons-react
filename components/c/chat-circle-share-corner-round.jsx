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
		"content": `<style>.ff5mixbdq {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M11 20.887A8.9 8.9 0 0 1 8 20l-5 1l1-5a8.944 8.944 0 1 1 16.873-5.125M17 15h4v4m0-4l-6 6");
}
</style><path class="ff5mixbdq"/>`,
		"fallback": "coolicons:chat-circle-share-corner-round",
	});
}

export default Component;
