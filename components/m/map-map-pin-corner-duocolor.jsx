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

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.r4sphjbmi {
  d: path("m15 6l4-2c.919-.459 2 .081 2 1v4.675M9 3l6 3M9 18l-4 2c-.919.46-2-.081-2-1V7c0-.613.774-1.387 2-2l4-2m6 3v3.071M9 3v15");
}
</style><g class="nrj6p8qat"><path class="a1mbuxbpb"/><path class="r4sphjbmi"/></g>`,
		"fallback": "coolicons:map-map-pin-corner-duocolor",
	});
}

export default Component;
