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
		"content": `<style>.kd96m4bao {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M4 15L7.7809 10.2739C7.9227 10.0966 8 9.8763 8 9.6492L8 5C8 4.4477 8.4477 4 9 4L15 4C15.5523 4 16 4.4477 16 5L16 9.6492C16 9.8763 16.0773 10.0966 16.2191 10.2739L20 15M3.5 15L20.5 15C21.3284 15 22 15.6716 22 16.5L22 18.5C22 19.3284 21.3284 20 20.5 20L3.5 20C2.6716 20 2 19.3284 2 18.5L2 16.5C2 15.6716 2.6716 15 3.5 15Z");
}
</style><path class="kd96m4bao"/>`,
		"fallback": "keyline-icons:cooker-hood",
	});
}

export default Component;
