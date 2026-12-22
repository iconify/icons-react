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

.g7b0md3gx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 16a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3v3h3a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-3Zm6-6a.997.997 0 0 0-1 1v3h3a.997.997 0 0 0 1-1v-3Z");
}

.uz91wab2h {
  d: path("M16 10v3a3 3 0 0 1-3 3h-3v3a1 1 0 0 0 1 1h8a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1Zm-6 4h3a.997.997 0 0 0 1-1v-3h-3a.997.997 0 0 0-1 1Zm6-6h3a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-8a3 3 0 0 1-3-3v-3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h8a3 3 0 0 1 3 3Zm-2 0V5a.997.997 0 0 0-1-1H5a.997.997 0 0 0-1 1v8a.997.997 0 0 0 1 1h3v-3a3 3 0 0 1 3-3Z");
}
</style><g class="cuyn6tgcc"><path class="g7b0md3gx"/><path class="uz91wab2h"/></g>`,
		"fallback": "coolicons:boolean-exclude-bulk-round",
	});
}

export default Component;
