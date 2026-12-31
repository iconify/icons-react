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
		"content": `<style>.ckjqj_b3x {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M5 3h14v18H5Z");
}

.ft5dv1b6b {
  fill: none;
}

.v_51yzd2h {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 21h18M5 21V3h14v18m-9 0v-4h4v4M12 6q1.5 1.125 3 1.125v1.5c0 2.063-1.312 3.375-3 4.125c-1.687-.75-3-2.062-3-4.125v-1.5q1.5 0 3-1.125");
}
</style><g class="ft5dv1b6b"><path class="ckjqj_b3x"/><path class="v_51yzd2h"/></g>`,
		"fallback": "coolicons:police-station-alt-duotone-sharp",
	});
}

export default Component;
