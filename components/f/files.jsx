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
		"content": `<style>.d5bahnbca {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M15.2361 3C14.6669 2.3637 13.8537 2 13 2H6C4.3431 2 3 3.3431 3 5V14C3 14.8537 3.3637 15.6669 4 16.2361M15 7H11C9.3431 7 8 8.3431 8 10V19C8 20.6569 9.3431 22 11 22H18C19.6569 22 21 20.6569 21 19V13L15 7ZM15 7V10C15 11.6569 16.3431 13 18 13H21");
}
</style><path class="d5bahnbca"/>`,
		"fallback": "keyline-icons:files",
	});
}

export default Component;
