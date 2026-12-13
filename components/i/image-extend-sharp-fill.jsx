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

.kyw3f2bpx {
  d: path("M3 7L3 3L7 3M9.5 3L14.5 3M17 3L21 3L21 7M21 9.5L21 14.5M21 17L21 21L17 21M14.5 21L9.5 21M7 21L3 21L3 17M3 14.5L3 9.5");
}

.yip75bcbw {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 6L17 6C17.5523 6 18 6.4477 18 7L18 17C18 17.5523 17.5523 18 17 18L7 18C6.4477 18 6 17.5523 6 17L6 7C6 6.4477 6.4477 6 7 6L12 6ZM16 15.25L11 11.5L8 14.125L8 16L16 16L16 15.25Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="kyw3f2bpx"/><path clip-rule="evenodd" class="yip75bcbw"/></g>`,
		"fallback": "keyline-icons:image-extend-sharp-fill",
	});
}

export default Component;
