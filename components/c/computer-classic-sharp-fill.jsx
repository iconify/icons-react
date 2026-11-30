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
		"content": `<style>.ez__-jb1z {
  d: path("M6 22H18");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.m-m_rrmvx {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M4 1H20C20.5523 1 21 1.4477 21 2V18C21 18.5523 20.5523 19 20 19H4C3.4477 19 3 18.5523 3 18V2C3 1.4477 3.4477 1 4 1ZM8 5C7.4477 5 7 5.4477 7 6V10C7 10.5523 7.4477 11 8 11H16C16.5523 11 17 10.5523 17 10V6C17 5.4477 16.5523 5 16 5ZM9 14C9 13.4477 8.5523 13 8 13C7.4477 13 7 13.4477 7 14C7 14.5523 7.4477 15 8 15C8.5523 15 9 14.5523 9 14ZM11 13V15H17V13Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="m-m_rrmvx"/><path class="ez__-jb1z"/></g>`,
		"fallback": "keyline-icons:computer-classic-sharp-fill",
	});
}

export default Component;
