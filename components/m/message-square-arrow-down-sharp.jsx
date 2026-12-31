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
		"content": `<style>.svjlhxjyx {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 3L21 3L21 17L7 17L3 21ZM12 6L12 13M8.7071 9.7071L12 13L15.2929 9.7071");
}
</style><path class="svjlhxjyx"/>`,
		"fallback": "keyline-icons:message-square-arrow-down-sharp",
	});
}

export default Component;
