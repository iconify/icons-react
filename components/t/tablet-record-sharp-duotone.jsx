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
		"content": `<style>.b-ve9ac_u {
  stroke-opacity: 0.4;
  d: path("M11 20L2 20L2 4L22 4L22 9");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.siktgtblk {
  fill: currentColor;
  d: path("M18 15C18.5523 15 19 15.4477 19 16C19 16.5523 18.5523 17 18 17C17.4477 17 17 16.5523 17 16C17 15.4477 17.4477 15 18 15Z");
  stroke: none;
}

.wuhlf6bzd {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12 7C12.8284 7 13.5 7.6716 13.5 8.5C13.5 9.3284 12.8284 10 12 10C11.1716 10 10.5 9.3284 10.5 8.5C10.5 7.6716 11.1716 7 12 7Z");
  stroke: none;
}

.zkk62ib3t {
  d: path("M18 12C20.2091 12 22 13.7909 22 16C22 18.2091 20.2091 20 18 20C15.7909 20 14 18.2091 14 16C14 13.7909 15.7909 12 18 12Z");
}
</style><g class="gp_8x1bzb"><path class="b-ve9ac_u"/><path class="wuhlf6bzd"/><path class="zkk62ib3t"/><path class="siktgtblk"/></g>`,
		"fallback": "keyline-icons:tablet-record-sharp-duotone",
	});
}

export default Component;
