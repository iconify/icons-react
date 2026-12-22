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
		"content": `<style>.bdjg12cyq {
  d: path("M13 2a3 3 0 0 1 3 3v2a.997.997 0 0 0 1 1h2a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-2a.997.997 0 0 0-1-1H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3ZM5 4a.997.997 0 0 0-1 1v8a.997.997 0 0 0 1 1h2a3 3 0 0 1 3 3v2a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-2a3 3 0 0 1-3-3V5a.997.997 0 0 0-1-1Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.x5vkxtbmt {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h8a3 3 0 0 1 3 3v2a.997.997 0 0 0 1 1h2a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-2a.997.997 0 0 0-1-1H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}
</style><g class="cuyn6tgcc"><path class="x5vkxtbmt"/><path class="bdjg12cyq"/></g>`,
		"fallback": "coolicons:boolean-union-bulk-round",
	});
}

export default Component;
