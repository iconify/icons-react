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
		"content": `<style>.bvpe1-nac {
  d: path("M16 20L22 20");
}

.mb11sv0te {
  stroke-opacity: 0.4;
  d: path("M2 12L18 12C19.1046 12 20 11.1046 20 10L20 6C20 4.3431 18.6569 3 17 3L5 3C3.3431 3 2 4.3431 2 6L2 18C2 19.6569 3.3431 21 5 21L9 21C10.1046 21 11 20.1046 11 19L11 3");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="mb11sv0te"/><path class="bvpe1-nac"/></g>`,
		"fallback": "keyline-icons:grid-2x2-minus-duotone",
	});
}

export default Component;
