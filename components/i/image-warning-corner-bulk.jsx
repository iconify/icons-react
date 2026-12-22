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

.e3gbjlblu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M5 2h14a3 3 0 0 1 3 3v7.347a1 1 0 0 1-1.749.662A3.002 3.002 0 0 0 15 15v6a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3");
}

.w5y-8gcqp {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l4-4a2.415 2.415 0 0 1 3.414 0l3 3a.415.415 0 0 0 .465.084a1 1 0 0 1 .83 1.82a2.41 2.41 0 0 1-2.709-.49l-3-3a.415.415 0 0 0-.586 0l-4 4a.999.999 0 1 1-1.414-1.414M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="e3gbjlblu"/><path class="w5y-8gcqp"/></g>`,
		"fallback": "coolicons:image-warning-corner-bulk",
	});
}

export default Component;
