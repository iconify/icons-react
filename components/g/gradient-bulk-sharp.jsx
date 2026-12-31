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

.td1bzxb2d {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M3 2h18a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1");
}

.uo9d6pq5g {
  d: path("M5.158 6.221a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558M17.01 6a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm-6.392 2.916a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m-5.46 2.305a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558M17.01 11a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Zm-6.392 2.916a1.501 1.501 0 0 1 2.764 1.168a1.501 1.501 0 0 1-2.764-1.168m-5.46 2.305a2 2 0 1 1 3.684 1.558a2 2 0 0 1-3.684-1.558M17.01 16a1 1 0 0 1 0 2H17a1 1 0 0 1 0-2Z");
}
</style><g class="cuyn6tgcc"><path class="td1bzxb2d"/><path class="uo9d6pq5g"/></g>`,
		"fallback": "coolicons:gradient-bulk-sharp",
	});
}

export default Component;
