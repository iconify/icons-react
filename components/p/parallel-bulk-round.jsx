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

.qdmx50bqr {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 2a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V4H5a1 1 0 0 1 0-2Zm8 4a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0V8h-3a1 1 0 0 1 0-2Zm4 8a1 1 0 0 1 1 1v4a1 1 0 0 1-2 0v-3h-3a1 1 0 0 1 0-2Z");
}

.y961-959x {
  d: path("M8.293 2.293a.999.999 0 1 1 1.414 1.414l-6 6a.999.999 0 1 1-1.414-1.414Zm8 4a.999.999 0 1 1 1.414 1.414l-6 6a.999.999 0 1 1-1.414-1.414Zm4 8a.999.999 0 1 1 1.414 1.414l-6 6a.999.999 0 1 1-1.414-1.414Z");
}
</style><g class="cuyn6tgcc"><path class="qdmx50bqr"/><path class="y961-959x"/></g>`,
		"fallback": "coolicons:parallel-bulk-round",
	});
}

export default Component;
