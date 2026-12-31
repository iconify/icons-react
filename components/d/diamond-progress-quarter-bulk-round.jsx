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
		"content": `<style>.bz2wx0ban {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m17.707 18.707l-2 2a5.243 5.243 0 0 1-7.414 0l-5-5a5.243 5.243 0 0 1 0-7.414l5-5a5.243 5.243 0 0 1 7.414 0l5 5a5.243 5.243 0 0 1 0 7.414Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.keer_nbts {
  d: path("M11 7a1.002 1.002 0 0 1 1.707-.707l5 5A1 1 0 0 1 17 13h-5a1 1 0 0 1-1-1Zm2 4h1.586L13 9.414Z");
}
</style><g class="cuyn6tgcc"><path class="bz2wx0ban"/><path class="keer_nbts"/></g>`,
		"fallback": "coolicons:diamond-progress-quarter-bulk-round",
	});
}

export default Component;
