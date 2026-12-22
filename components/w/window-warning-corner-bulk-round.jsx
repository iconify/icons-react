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
		"content": `<style>.bwig8oedb {
  d: path("M3 7h18a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m16 11a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0Zm-.99 2a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.wtzlpuuvl {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 3h10a5 5 0 0 1 5 5v4.347a1 1 0 0 1-1.749.662A3.002 3.002 0 0 0 15 15v5a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5");
}
</style><g class="cuyn6tgcc"><path class="wtzlpuuvl"/><path class="bwig8oedb"/></g>`,
		"fallback": "coolicons:window-warning-corner-bulk-round",
	});
}

export default Component;
