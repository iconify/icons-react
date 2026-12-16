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

.p25li2b4v {
  d: path("M8.7071 1.7071L12 5L15.2929 1.7071M8.7071 22.2929L12 19L15.2929 22.2929M1.7071 8.7071L5 12L1.7071 15.2929M22.2929 8.7071L19 12L22.2929 15.2929");
}

.t2knbtjnm {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 9C8 8.4477 8.4477 8 9 8L15 8C15.5523 8 16 8.4477 16 9L16 15C16 15.5523 15.5523 16 15 16L9 16C8.4477 16 8 15.5523 8 15L8 9Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="t2knbtjnm"/><path class="p25li2b4v"/></g>`,
		"fallback": "keyline-icons:compress-sharp-duotone",
	});
}

export default Component;
