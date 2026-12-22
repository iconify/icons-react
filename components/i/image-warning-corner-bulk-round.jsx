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

.e1iqe8b7x {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 2h10a5 5 0 0 1 5 5v5.347a1 1 0 0 1-1.749.662A3.002 3.002 0 0 0 15 15v6a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5");
}

.hm7_gob_f {
  d: path("M11 8a2 2 0 1 1 3.999-.001A2 2 0 0 1 11 8m-8.707 7.293l3-3a3.83 3.83 0 0 1 5.414 0l2 2a.415.415 0 0 0 .465.084a1 1 0 0 1 .83 1.82a2.41 2.41 0 0 1-2.709-.49l-2-2a1.83 1.83 0 0 0-2.586 0l-3 3a.999.999 0 1 1-1.414-1.414M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="e1iqe8b7x"/><path class="hm7_gob_f"/></g>`,
		"fallback": "coolicons:image-warning-corner-bulk-round",
	});
}

export default Component;
