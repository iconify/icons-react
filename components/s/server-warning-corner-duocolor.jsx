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

.phl1oub2d {
  stroke-opacity: 0.4;
  d: path("M18 15v3m0 3h.01");
}

.un2w4ebrm {
  d: path("M12 4h7a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm2 16H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h9M7 7zm0 10z");
}
</style><g class="nrj6p8qat"><path class="phl1oub2d"/><path class="un2w4ebrm"/></g>`,
		"fallback": "coolicons:server-warning-corner-duocolor",
	});
}

export default Component;
