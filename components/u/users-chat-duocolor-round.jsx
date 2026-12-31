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
		"content": `<style>.ne5lv6bfn {
  stroke-opacity: 0.4;
  d: path("M12 7h-2a2 2 0 1 1 0-4h4a2 2 0 1 1 0 4l-2 3z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.uw0zc8baf {
  d: path("M4 12a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-1 9a3 3 0 0 1 6 0m7-9a2 2 0 1 0 4 0a2 2 0 0 0-4 0m-1 9a3 3 0 0 1 6 0");
}
</style><g class="nrj6p8qat"><path class="ne5lv6bfn"/><path class="uw0zc8baf"/></g>`,
		"fallback": "coolicons:users-chat-duocolor-round",
	});
}

export default Component;
