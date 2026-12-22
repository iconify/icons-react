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

.foa6reb7w {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.162 11.678a6 6 0 1 1-8.324 0l-2.47-7.413A1.72 1.72 0 0 1 7 2h2.382a2 2 0 0 1 1.789 1.106L12 4.764l.829-1.658A2 2 0 0 1 14.618 2H17a1.72 1.72 0 0 1 1.632 2.265Z");
}

.ji1g5prfy {
  d: path("M5.367 4.265A1.72 1.72 0 0 1 7 2h2.382c.759 0 1.451.428 1.789 1.107L12 4.764l.83-1.658A2 2 0 0 1 14.618 2H17a1.723 1.723 0 0 1 1.633 2.264l-2.684 8.052a1.001 1.001 0 0 1-1.898-.632L16.613 4h-1.995l-1.724 3.447a.998.998 0 0 1-1.788 0L9.381 4H7.387l2.562 7.684a1.001 1.001 0 0 1-1.898.632Z");
}
</style><g class="cuyn6tgcc"><path class="foa6reb7w"/><path class="ji1g5prfy"/></g>`,
		"fallback": "coolicons:medal-bulk-round",
	});
}

export default Component;
