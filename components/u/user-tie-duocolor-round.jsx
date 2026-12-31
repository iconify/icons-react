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
		"content": `<style>.bxd1-pb1c {
  stroke-opacity: 0.4;
  d: path("m12 15l-1 4l1 2l1-2z");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r8fta2bsh {
  d: path("M8 7a4 4 0 1 0 8 0a4 4 0 0 0-8 0M6 21a6 6 0 1 1 12 0");
}
</style><g class="nrj6p8qat"><path class="bxd1-pb1c"/><path class="r8fta2bsh"/></g>`,
		"fallback": "coolicons:user-tie-duocolor-round",
	});
}

export default Component;
