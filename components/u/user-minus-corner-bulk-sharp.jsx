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
		"content": `<style>.alylh4bhl {
  d: path("M2 21a7 7 0 0 1 9.692-6.463a1 1 0 0 1-.77 1.846A4.9 4.9 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0m13-5h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}

.cuyn6tgcc {
  fill: currentColor;
}

.wgj1gjbgg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m10 13.471V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .826-3.298A6.9 6.9 0 0 1 5.11 15.18a6.9 6.9 0 0 1 3.208-1.146a6.9 6.9 0 0 1 3.369.5a1 1 0 0 1 .541 1.307l-.001.002a3.004 3.004 0 0 0 1.273 3.762a1 1 0 0 1 .5.866");
}
</style><g class="cuyn6tgcc"><path class="wgj1gjbgg"/><path class="alylh4bhl"/></g>`,
		"fallback": "coolicons:user-minus-corner-bulk-sharp",
	});
}

export default Component;
