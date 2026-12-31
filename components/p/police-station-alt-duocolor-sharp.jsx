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
		"content": `<style>.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qygvs-stz {
  d: path("M3 21h18M5 21V3h14v18m-9 0v-4h4v4");
}

.ri5u_o3xb {
  stroke-opacity: 0.4;
  d: path("M12 6q1.5 1.125 3 1.125v1.5c0 2.063-1.312 3.375-3 4.125c-1.687-.75-3-2.062-3-4.125v-1.5q1.5 0 3-1.125");
}
</style><g class="nrj6p8qat"><path class="ri5u_o3xb"/><path class="qygvs-stz"/></g>`,
		"fallback": "coolicons:police-station-alt-duocolor-sharp",
	});
}

export default Component;
