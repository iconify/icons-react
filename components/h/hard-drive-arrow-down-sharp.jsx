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
		"content": `<style>.fy9-11bpk {
  d: path("M2 13L22 13L22 22L2 22ZM2 13L5 6L13 6M19 1L19 8M15.7071 4.7071L19 8L22.2929 4.7071");
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.xcyk673ka {
  fill: currentColor;
  d: path("M19 17.5C19 18.3284 18.3284 19 17.5 19C16.6716 19 16 18.3284 16 17.5C16 16.6716 16.6716 16 17.5 16C18.3284 16 19 16.6716 19 17.5Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="fy9-11bpk"/><path class="xcyk673ka"/></g>`,
		"fallback": "keyline-icons:hard-drive-arrow-down-sharp",
	});
}

export default Component;
