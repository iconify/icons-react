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
		"content": `<style>.imuc1ua8n {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M2 2L7 2L7 7L2 7L2 2ZM17 2L22 2L22 7L17 7L17 2ZM17 17L22 17L22 22L17 22L17 17ZM2 17L7 17L7 22L2 22L2 17ZM7 4.5L17 4.5M19.5 7L19.5 17M17 19.5L7 19.5M4.5 17L4.5 7");
}
</style><path class="imuc1ua8n"/>`,
		"fallback": "keyline-icons:vector-square-sharp",
	});
}

export default Component;
