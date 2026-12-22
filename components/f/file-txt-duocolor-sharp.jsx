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
		"content": `<style>.fmdfjbcbb {
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6");
}

.no8u12bup {
  stroke-opacity: 0.4;
  d: path("M3 15h4m-2 0v6m5-6l4 6m0-6l-4 6m7-6h4m-2 0v6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="no8u12bup"/><path class="fmdfjbcbb"/></g>`,
		"fallback": "coolicons:file-txt-duocolor-sharp",
	});
}

export default Component;
