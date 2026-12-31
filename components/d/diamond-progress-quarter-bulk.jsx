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

.keer_nbts {
  d: path("M11 7a1.002 1.002 0 0 1 1.707-.707l5 5A1 1 0 0 1 17 13h-5a1 1 0 0 1-1-1Zm2 4h1.586L13 9.414Z");
}

.pcg59_y6d {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m17.707 17.707l-4 4a2.414 2.414 0 0 1-3.414 0l-8-8a2.414 2.414 0 0 1 0-3.414l8-8a2.414 2.414 0 0 1 3.414 0l8 8a2.414 2.414 0 0 1 0 3.414Z");
}
</style><g class="cuyn6tgcc"><path class="pcg59_y6d"/><path class="keer_nbts"/></g>`,
		"fallback": "coolicons:diamond-progress-quarter-bulk",
	});
}

export default Component;
