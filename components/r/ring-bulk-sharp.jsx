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

.uwmpwiblu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M9 2h6c.265 0 .52.105.707.293l2 2a.998.998 0 0 1-.082 1.488l-5 4a1 1 0 0 1-1.25 0l-5-4a.998.998 0 0 1-.082-1.488l2-2A1 1 0 0 1 9 2");
}

.zf9xzac-w {
  d: path("M5.551 12.275a7 7 0 0 1 9.173-3.723a7 7 0 0 1 3.724 9.172a7 7 0 0 1-12.897-5.449m1.842 4.671a5 5 0 1 0 9.212-3.892a5 5 0 0 0-9.212 3.892");
}
</style><g class="cuyn6tgcc"><path class="uwmpwiblu"/><path class="zf9xzac-w"/></g>`,
		"fallback": "coolicons:ring-bulk-sharp",
	});
}

export default Component;
