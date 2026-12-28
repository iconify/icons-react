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
		"content": `<style>.m1lb0acnf {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M21 14.7475L21 17L7 17L3 21L3 3L11 3M14 3L21 3L21 11.75L17.5 10.1848L14 11.75Z");
}
</style><path class="m1lb0acnf"/>`,
		"fallback": "keyline-icons:message-square-bookmark-sharp",
	});
}

export default Component;
