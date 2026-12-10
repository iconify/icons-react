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

.v1qm50bve {
  d: path("M6 8L6 4L10 4L10 8M14 8L14 4L18 4L18 8");
}

.v88i960lm {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M12 7L22 7C22.5523 7 23 7.4477 23 8L23 20C23 20.5523 22.5523 21 22 21L2 21C1.4477 21 1 20.5523 1 20L1 8C1 7.4477 1.4477 7 2 7ZM9 15L11 15L11 13L9 13L9 11L7 11L7 13L5 13L5 15L7 15L7 17L9 17ZM13 13L13 15L19 15L19 13Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path clip-rule="evenodd" class="v88i960lm"/><path class="v1qm50bve"/></g>`,
		"fallback": "keyline-icons:car-battery-sharp-fill",
	});
}

export default Component;
