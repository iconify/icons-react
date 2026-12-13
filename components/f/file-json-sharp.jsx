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
		"content": `<style>.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.mwwq56rzf {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M8.75 15.2498L8 15.2499C7 15.2499 6.5 15.7499 6.5 16.4999L6.5 17.7499C6.5 18.2999 5.75 18.7499 4.75 18.7499C5.75 18.7499 6.5 19.1999 6.5 19.7499L6.5 20.9999C6.5 21.7499 7 22.2499 8 22.2499L8.75 22.25M15.25 15.2498L16 15.2499C17 15.2499 17.5 15.7499 17.5 16.4999L17.5 17.7499C17.5 18.2999 18.25 18.7499 19.25 18.7499C18.25 18.7499 17.5 19.1999 17.5 19.7499L17.5 20.9999C17.5 21.7499 17 22.2499 16 22.2499L15.25 22.25");
}

.zn02t1n3o {
  d: path("M4 12L4 2L14 2L20 8L20 12M14 2L14 8L20 8");
}
</style><g class="gp_8x1bzb"><path class="zn02t1n3o"/><path class="mwwq56rzf"/></g>`,
		"fallback": "keyline-icons:file-json-sharp",
	});
}

export default Component;
