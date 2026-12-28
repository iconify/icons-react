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

.mryorsb-r {
  d: path("M3.5021 2L20.4979 2L20.4979 11L22 17L2 17L3.5021 11ZM15.5622 10.5C15.5622 11.8807 14.443 13 13.0622 13C11.6815 13 10.5622 11.8807 10.5622 10.5C10.5622 9.1193 11.6815 8 13.0622 8C14.443 8 15.5622 9.1193 15.5622 10.5ZM4.5643 17L4.5643 22L19.4357 22L19.4357 17");
}

.vwkfnebqw {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M8.751 6C8.751 6.5523 8.3033 7 7.751 7C7.1987 7 6.751 6.5523 6.751 6C6.751 5.4477 7.1987 5 7.751 5C8.3033 5 8.751 5.4477 8.751 6Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="mryorsb-r"/><path clip-rule="evenodd" class="vwkfnebqw"/></g>`,
		"fallback": "keyline-icons:camera-instant-sharp",
	});
}

export default Component;
