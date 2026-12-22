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

.pq4lqyxou {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m10.322 17.301l-.311 3.389C10 20.793 10 20.897 10 21a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-8.092c0-.865.374-1.689 1.024-2.258l6-5.251a3.004 3.004 0 0 1 3.951 0l6.001 5.25c.273.24.501.527.672.848a1 1 0 0 1-.94 1.468c-1.368-.077-2.759.006-4.082.383c-2.081.579-3.908 1.833-4.794 3.844a6.1 6.1 0 0 0-.508 2.081z");
}

.u6guqe5hw {
  d: path("M20.996 13.909c.118 1.299.078 2.629-.265 3.893c-.279 1.023-.766 2.002-1.544 2.738c-1.395 1.317-3.27 1.428-4.99.678l-.49.489a.999.999 0 1 1-1.414-1.414l.489-.49c-.75-1.72-.639-3.595.678-4.99c.736-.778 1.715-1.265 2.738-1.544c1.264-.343 2.594-.383 3.893-.265c.48.044.86.424.905.904Zm-6.629 4.31l.926-.926a.999.999 0 1 1 1.414 1.414l-.926.926c1.658.317 2.614-.868 3.02-2.356c.205-.757.269-1.548.252-2.33c-.782-.017-1.573.047-2.33.252c-1.488.406-2.673 1.362-2.356 3.02");
}
</style><g class="cuyn6tgcc"><path class="pq4lqyxou"/><path class="u6guqe5hw"/></g>`,
		"fallback": "coolicons:house-leaf-corner-bulk",
	});
}

export default Component;
