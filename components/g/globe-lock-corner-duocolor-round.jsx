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

.o7b8nccnb {
  stroke-opacity: 0.4;
  d: path("M13 18a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v1a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2Zm2-2v-1a2 2 0 1 1 4 0v1");
}

.ze47d5brt {
  d: path("M20.592 9.313A9 9 0 0 0 12 3a9 9 0 0 0-9 9a9 9 0 0 0 5.642 8.353M12 3c-2.21 0-4 4.03-4 9c0 1.459.154 2.837.428 4.056M12 3c1.762 0 3.256 2.561 3.79 6.117M3 12h8.343");
}
</style><g class="nrj6p8qat"><path class="o7b8nccnb"/><path class="ze47d5brt"/></g>`,
		"fallback": "coolicons:globe-lock-corner-duocolor-round",
	});
}

export default Component;
