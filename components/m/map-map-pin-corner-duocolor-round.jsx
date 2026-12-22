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
		"content": `<style>.a1mbuxbpb {
  stroke-opacity: 0.4;
  d: path("M17 21c-1.5-1-3-3-3-5a3 3 0 0 1 6 0c0 2-1.5 4-3 5m0-5h.01");
}

.b8g-zsdqb {
  d: path("m15 6l2-1c1.838-.919 4 .162 4 2v2.675M9 3l6 3M9 18l-2 1c-1.838.919-4-.162-4-2V8c0-1.226.774-2.387 2-3l4-2m6 3v3.071M9 3v15");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="a1mbuxbpb"/><path class="b8g-zsdqb"/></g>`,
		"fallback": "coolicons:map-map-pin-corner-duocolor-round",
	});
}

export default Component;
