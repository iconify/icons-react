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
		"content": `<style>.h1z1bgyui {
  stroke-opacity: 0.4;
  d: path("M7 10h3m-3 4h2M2 2l20 20");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.s1_5pgfuc {
  d: path("M19 19H3V5h2m6 0h10v10");
}
</style><g class="nrj6p8qat"><path class="h1z1bgyui"/><path class="s1_5pgfuc"/></g>`,
		"fallback": "coolicons:captions-off-duocolor-sharp",
	});
}

export default Component;
