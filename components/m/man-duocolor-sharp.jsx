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

.r4qq6ddah {
  d: path("M8 10h8v5h-2v6h-4v-6H8z");
}

.zlwqkrb4e {
  stroke-opacity: 0.4;
  d: path("M10 5a2 2 0 1 0 4 0a2 2 0 0 0-4 0");
}
</style><g class="nrj6p8qat"><path class="zlwqkrb4e"/><path class="r4qq6ddah"/></g>`,
		"fallback": "coolicons:man-duocolor-sharp",
	});
}

export default Component;
