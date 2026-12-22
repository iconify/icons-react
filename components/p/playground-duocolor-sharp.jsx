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
		"content": `<style>.fd80twnce {
  stroke-opacity: 0.4;
  d: path("M9 5c5 0 5 4 6 8s1 8 6 8");
}

.i90ixxbip {
  d: path("M3 3v18M9 3v18M3 9h6m-6 4h6m-6 4h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="fd80twnce"/><path class="i90ixxbip"/></g>`,
		"fallback": "coolicons:playground-duocolor-sharp",
	});
}

export default Component;
