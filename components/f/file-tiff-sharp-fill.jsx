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

.ht44-4b2g {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M1 15.25L5.8333 15.25M3.4166 15.25L3.4166 23M8.5829 14.5L8.5829 23M16.1661 15.25L12.0828 15.25L12.0828 23M12.0828 18.75L15.4998 18.75M23 15.25L18.9167 15.25L18.9167 23M18.9167 18.75L22.3337 18.75");
}

.r7lsjobzv {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1ZM14 8L18.5858 8L14 3.4142L14 8Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="r7lsjobzv"/><path class="ht44-4b2g"/></g>`,
		"fallback": "keyline-icons:file-tiff-sharp-fill",
	});
}

export default Component;
