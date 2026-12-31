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
		"content": `<style>.eap04jqjn {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("m15.923 11.137l-.012.084l-.013.084l.973.151a4 4 0 0 0-2.21 1.631a1 1 0 0 1-.599.419A4.01 4.01 0 0 0 11.016 17c-.005.049-.016.098-.016.148l-.736 2.822l-.572.82C6.192 18.346 3.006 14.469 3 10a6.999 6.999 0 1 1 14 0q0 .59-.074 1.177l-.992-.124ZM18.9 17.1l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3l.9-1.8Z");
}

.ft5dv1b6b {
  fill: none;
}

.j-0dceb0l {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M9.693 20.79C6.734 18.728 3 14.831 3 10a7 7 0 1 1 14 0q0 .599-.074 1.177M8 9a2 2 0 1 0 3.999.001A2 2 0 0 0 8 9m10 6.3l.9 1.8l2.1.3l-1.5 1.5l.3 1.8l-1.8-.9l-1.8.9l.3-1.8l-1.5-1.5l2.1-.3Z");
}
</style><g class="ft5dv1b6b"><path class="eap04jqjn"/><path class="j-0dceb0l"/></g>`,
		"fallback": "coolicons:map-pin-star-corner-duotone-round",
	});
}

export default Component;
