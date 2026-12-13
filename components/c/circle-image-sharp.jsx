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

.le9skwbcd {
  d: path("M12 2C17.5228 2 22 6.4771 22 12C22 17.5228 17.5228 22 12 22C6.4771 22 2 17.5228 2 12C2 6.4771 6.4771 2 12 2ZM3.5894 17.4106L9 12L13 16L17 13L20.7851 16.7851");
}

.w6b2vxbzr {
  fill: currentColor;
  d: path("M9 6C9.8284 6 10.5 6.6716 10.5 7.5C10.5 8.3284 9.8284 9 9 9C8.1716 9 7.5 8.3284 7.5 7.5C7.5 6.6716 8.1716 6 9 6Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="le9skwbcd"/><path class="w6b2vxbzr"/></g>`,
		"fallback": "keyline-icons:circle-image-sharp",
	});
}

export default Component;
