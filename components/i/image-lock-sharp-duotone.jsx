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
		"content": `<style>.e4xhur_kl {
  stroke-opacity: 0.4;
  d: path("M11 21L3 21L3 3L21 3L21 9.5M3 18L9 12L11.2 14.2");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.jx51kimxj {
  d: path("M15.5 16L15.5 14C15.5 12.8954 16.3954 12 17.5 12C18.6046 12 19.5 12.8954 19.5 14L19.5 16");
}

.u66lxkq5d {
  fill: currentColor;
  d: path("M13 16C13 15.4477 13.4477 15 14 15L21 15C21.5523 15 22 15.4477 22 16L22 21C22 21.5523 21.5523 22 21 22L14 22C13.4477 22 13 21.5523 13 21L13 16Z");
  stroke: none;
}

.zx65-rfxc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8 6C8.8284 6 9.5 6.6716 9.5 7.5C9.5 8.3284 8.8284 9 8 9C7.1716 9 6.5 8.3284 6.5 7.5C6.5 6.6716 7.1716 6 8 6Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="e4xhur_kl"/><path class="zx65-rfxc"/><path class="u66lxkq5d"/><path class="jx51kimxj"/></g>`,
		"fallback": "keyline-icons:image-lock-sharp-duotone",
	});
}

export default Component;
