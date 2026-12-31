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

.u6thig5fy {
  stroke-opacity: 0.4;
  d: path("M13 16h8v5h-8Zm2 0v-1a2 2 0 1 1 4 0v1");
}

.x0r211bti {
  d: path("M20.592 9.313A9 9 0 0 0 12 3a9 9 0 0 0-9 9a9 9 0 0 0 5.626 8.346M12 3c-2.21 0-4 4.03-4 9c0 1.015.075 2 .212 2.9M12 3c1.762 0 3.256 2.561 3.79 6.117M3 12h7.356");
}
</style><g class="nrj6p8qat"><path class="u6thig5fy"/><path class="x0r211bti"/></g>`,
		"fallback": "coolicons:globe-lock-corner-duocolor-sharp",
	});
}

export default Component;
