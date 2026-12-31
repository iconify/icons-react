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

.obxscab_n {
  stroke-opacity: 0.4;
  d: path("M12 14v7m-1.732-10L4.206 7.5m9.526 3.5l6.062-3.5");
}

.sql93pbpx {
  d: path("M3 12a9 9 0 1 0 18 0a9 9 0 0 0-18 0m7 0a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="nrj6p8qat"><path class="obxscab_n"/><path class="sql93pbpx"/></g>`,
		"fallback": "coolicons:steering-wheel-duocolor-round",
	});
}

export default Component;
