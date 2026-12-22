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

.dqfechk2c {
  d: path("M10 7h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3m-1 7a.997.997 0 0 0 1 1h4a.997.997 0 0 0 1-1v-4a.997.997 0 0 0-1-1h-4a.997.997 0 0 0-1 1Z");
}

.nyw1dcbjd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 7h4a3 3 0 0 1 3 3v4a3 3 0 0 1-3 3h-4a3 3 0 0 1-3-3v-4a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="nyw1dcbjd"/><path class="dqfechk2c"/></g>`,
		"fallback": "coolicons:square-small-bulk-round",
	});
}

export default Component;
