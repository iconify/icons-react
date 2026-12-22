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

.fm2u4osnd {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M8.684 3.051A1.002 1.002 0 0 1 10 4a2 2 0 1 0 4 0a1 1 0 0 1 1.316-.949l6 2A1 1 0 0 1 22 6v5a1 1 0 0 1-1 1h-2v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8H3a1 1 0 0 1-1-1V6a1 1 0 0 1 .684-.949Z");
}

.spl24ab1f {
  d: path("M14 4.001V4a1.002 1.002 0 0 1 1.316-.949l6 2A1 1 0 0 1 22 6v5a1 1 0 0 1-1 1h-2v8a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1v-8H3a1 1 0 0 1-1-1V6a1 1 0 0 1 .684-.949l6-2A1 1 0 0 1 10 3.996v.005a2 2 0 0 0 4 0M4 6.721V10h2a1 1 0 0 1 1 1v8h10v-8a1 1 0 0 1 1-1h2V6.721l-4.221-1.407a4 4 0 0 1-7.558 0Z");
}
</style><g class="cuyn6tgcc"><path class="fm2u4osnd"/><path class="spl24ab1f"/></g>`,
		"fallback": "coolicons:shirt-bulk-sharp",
	});
}

export default Component;
