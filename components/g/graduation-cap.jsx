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
		"content": `<style>.jv-c7wb5i {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("m20 10l-7.553 3.776a1 1 0 0 1-.894 0L4 10l7.553-3.776a1 1 0 0 1 .894 0zM8 12v4c0 1.105 1.79 2 4 2s4-.895 4-2v-4m4-2v5");
}
</style><path class="jv-c7wb5i"/>`,
		"fallback": "coolicons:graduation-cap",
	});
}

export default Component;
