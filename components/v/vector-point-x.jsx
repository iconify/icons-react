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
		"content": `<style>.jk7znsb_d {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9 6L13 6C13.5523 6 14 6.4477 14 7L14 11C14 11.5523 13.5523 12 13 12L9 12C8.4477 12 8 11.5523 8 11L8 7C8 6.4477 8.4477 6 9 6ZM2 17C2 13 4.5 9 8 9M14 9C18 9 22 7 22 3M16 15L22 21M22 15L16 21");
}
</style><path class="jk7znsb_d"/>`,
		"fallback": "keyline-icons:vector-point-x",
	});
}

export default Component;
