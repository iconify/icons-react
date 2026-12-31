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
		"content": `<style>.a2d4gor6c {
  stroke-opacity: 0.4;
  d: path("M10 12a2 2 0 1 1 2 2m0 3h.01");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.oylsu_baf {
  d: path("m12 3l9 7l-3 11H6L3 10z");
}
</style><g class="nrj6p8qat"><path class="a2d4gor6c"/><path class="oylsu_baf"/></g>`,
		"fallback": "coolicons:pentagon-help-duocolor-sharp",
	});
}

export default Component;
