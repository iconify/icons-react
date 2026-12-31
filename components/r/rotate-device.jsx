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
		"content": `<style>.ju_fw1s-s {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m14 14l-3.2 3.2a1.13 1.13 0 0 1-1.6 0l-2.4-2.4a1.13 1.13 0 0 1 0-1.6l6.4-6.4a1.13 1.13 0 0 1 1.6 0l2.4 2.4a1.13 1.13 0 0 1 0 1.6zM3 11a9.01 9.01 0 0 1 4-7M3 4h4v4m14 5a9.01 9.01 0 0 1-4 7m4 0h-4v-4");
}
</style><path class="ju_fw1s-s"/>`,
		"fallback": "coolicons:rotate-device",
	});
}

export default Component;
