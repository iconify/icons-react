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
		"content": `<style>.ez7lh1bvl {
  stroke-opacity: 0.4;
  d: path("M8 15h6M2 3l19 19");
}

.kczmw75zu {
  d: path("M18 19H5a2 2 0 0 1-2-2V7a2 2 0 0 1 1.177-1.823M10 5h9a2 2 0 0 1 2 2v9M6 12h.01M15 9h.01M18 9h.01M18 12h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="ez7lh1bvl"/><path class="kczmw75zu"/></g>`,
		"fallback": "coolicons:keyboard-off-duocolor",
	});
}

export default Component;
