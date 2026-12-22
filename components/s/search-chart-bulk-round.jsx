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

.pjl2xdbsb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M2 10a8 8 0 1 1 16 0a8 8 0 0 1-16 0");
}

.sl4sk4zmi {
  d: path("M6.293 11.293L7.586 10a2 2 0 0 1 2.828 0l.312.312l1.38-2.759a1 1 0 1 1 1.788.894l-1.552 3.106A1.723 1.723 0 0 1 9.586 12L9 11.414l-1.293 1.293a.999.999 0 1 1-1.414-1.414m9.414 3l6 6a.999.999 0 1 1-1.414 1.414l-6-6a.999.999 0 1 1 1.414-1.414");
}
</style><g class="cuyn6tgcc"><path class="pjl2xdbsb"/><path class="sl4sk4zmi"/></g>`,
		"fallback": "coolicons:search-chart-bulk-round",
	});
}

export default Component;
