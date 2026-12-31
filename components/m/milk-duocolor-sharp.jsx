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
		"content": `<style>.itpssbd1c {
  d: path("M7 3h10v3l3 4v11H4V10l3-4zm0 3l3 4v11m0-11h10");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.p1u3j3b9i {
  stroke-opacity: 0.4;
  d: path("M15 13s-2 1.5-2 3a2 2 0 1 0 4 0c0-1.5-2-3-2-3");
}
</style><g class="nrj6p8qat"><path class="p1u3j3b9i"/><path class="itpssbd1c"/></g>`,
		"fallback": "coolicons:milk-duocolor-sharp",
	});
}

export default Component;
