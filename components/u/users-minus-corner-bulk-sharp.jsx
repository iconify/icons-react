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
		"content": `<style>.cuyn6tgcc {
  fill: currentColor;
}

.d317le8bx {
  d: path("M14 3a1 1 0 0 1 1-1a4.9 4.9 0 0 1 1.946.393a5 5 0 0 1 1.589 1.072A4.97 4.97 0 0 1 20 7a4.9 4.9 0 0 1-.393 1.946a5.03 5.03 0 0 1-2.661 2.661A4.9 4.9 0 0 1 15 12a1 1 0 0 1 0-2a3 3 0 1 0 0-6a1 1 0 0 1-1-1M2.55 18.275a7.03 7.03 0 0 1 3.725-3.725A6.9 6.9 0 0 1 9 14a6.9 6.9 0 0 1 2.692.537a1 1 0 1 1-.77 1.846A4.9 4.9 0 0 0 9 16a4.995 4.995 0 0 0-5 5a1 1 0 0 1-2 0a6.9 6.9 0 0 1 .55-2.725M21 16a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2Z");
}

.wgj1gjbgg {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M4 7a5 5 0 1 1 10.001.001A5 5 0 0 1 4 7m10 13.471V21a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .826-3.298A6.9 6.9 0 0 1 5.11 15.18a6.9 6.9 0 0 1 3.208-1.146a6.9 6.9 0 0 1 3.369.5a1 1 0 0 1 .541 1.307l-.001.002a3.004 3.004 0 0 0 1.273 3.762a1 1 0 0 1 .5.866");
}
</style><g class="cuyn6tgcc"><path class="wgj1gjbgg"/><path class="d317le8bx"/></g>`,
		"fallback": "coolicons:users-minus-corner-bulk-sharp",
	});
}

export default Component;
