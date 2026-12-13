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
		"content": `<style>.e5nggseze {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M10.3143 16.6827L10.2525 16.533C9.9155 15.717 9.0145 15.25 8.0025 15.25C6.7655 15.25 5.7525 16.067 5.7525 17.117C5.7525 19.567 10.2525 17.933 10.2525 20.383C10.2525 21.433 9.2405 22.25 8.0025 22.25C6.9895 22.25 6.0905 21.783 5.7525 20.967L5.6904 20.8171M13.7525 14.5L13.7525 23M18.2525 14.5L18.2525 23M13.7525 18.75L18.2525 18.75");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r7lsjobzv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1ZM14 8L18.5858 8L14 3.4142L14 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="r7lsjobzv"/><path class="e5nggseze"/></g>`,
		"fallback": "keyline-icons:file-sh-sharp-fill",
	});
}

export default Component;
