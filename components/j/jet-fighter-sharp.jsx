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
		"content": `<style>.wby26obif {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M12 2L14.6 7.4L14.6 9.4L22 14.4L22 16L14.6 16L14.6 18.6L18 20.6L18 22L6 22L6 20.6L9.4 18.6L9.4 16L2 16L2 14.4L9.4 9.4L9.4 7.4ZM22 10L22 19M2 10L2 19");
}
</style><path class="wby26obif"/>`,
		"fallback": "keyline-icons:jet-fighter-sharp",
	});
}

export default Component;
