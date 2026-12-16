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
		"content": `<style>.wz7mjbfsl {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 2L7 2L7 7L2 7L2 2ZM17 5L22 5L22 10L17 10L17 5ZM14 17L19 17L19 22L14 22L14 17ZM4 13L9 13L9 18L4 18L4 13ZM7 5L17 7M18.875 10L17.125 17M14 18.5L9 16.5M6.0455 13L4.9545 7");
}
</style><path class="wz7mjbfsl"/>`,
		"fallback": "keyline-icons:vector-distort-sharp",
	});
}

export default Component;
