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
		"content": `<style>.dnvfb48cp {
  stroke-opacity: 0.4;
  d: path("M3 15h1q3 0 3 3t-3 3H3Zm7 2c0-1.1.9-2 2-2s2 .9 2 2v2c0 1.1-.9 2-2 2s-2-.9-2-2Zm11-2h-2c-1.1 0-2 .9-2 2v2c0 1.1.9 2 2 2h2");
}

.fmdfjbcbb {
  d: path("M5 11V3h8m6 6v2m-6-8l6 6m-6-6v6h6");
}

.nrj6p8qat {
  fill: none;
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}
</style><g class="nrj6p8qat"><path class="dnvfb48cp"/><path class="fmdfjbcbb"/></g>`,
		"fallback": "coolicons:file-doc-duocolor-sharp",
	});
}

export default Component;
