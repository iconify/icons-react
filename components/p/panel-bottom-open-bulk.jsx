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

.dcvx-qzrl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3Z");
}

.hy3w652em {
  d: path("M14.293 10.707L12 8.414l-2.293 2.293a.999.999 0 1 1-1.414-1.414l3-3a.997.997 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414M20 14a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="dcvx-qzrl"/><path class="hy3w652em"/></g>`,
		"fallback": "coolicons:panel-bottom-open-bulk",
	});
}

export default Component;
