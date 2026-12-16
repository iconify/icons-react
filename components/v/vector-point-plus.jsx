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
		"content": `<style>.bw6tirblh {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 7L13 7C13.5523 7 14 7.4477 14 8L14 12C14 12.5523 13.5523 13 13 13L9 13C8.4477 13 8 12.5523 8 12L8 8C8 7.4477 8.4477 7 9 7ZM2 18C2 14 4.5 10 8 10M14 10C18 10 22 8 22 4M19 14L19 20M16 17L22 17");
}
</style><path class="bw6tirblh"/>`,
		"fallback": "keyline-icons:vector-point-plus",
	});
}

export default Component;
