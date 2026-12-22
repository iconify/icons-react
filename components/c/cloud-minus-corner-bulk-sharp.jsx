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

.f5s52zbcy {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M7 20a6 6 0 0 1-.74-11.955C6.794 6.596 7.715 5.283 9 4.408a6.17 6.17 0 0 1 4.398-1.022a6 6 0 0 1 2.151.755c2.147 1.245 3.216 3.546 3.414 5.95a5 5 0 0 1 1.552.586a4.9 4.9 0 0 1 1.833 1.853a.996.996 0 0 1-.377 1.363a1 1 0 0 1-.637.12C21.224 13.997 21.11 14 21 14h-6a2.996 2.996 0 0 0-3.005 2.999a2.96 2.96 0 0 0 .401 1.502A1 1 0 0 1 11.529 20Z");
}

.fjg0rxbet {
  d: path("M15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><g class="cuyn6tgcc"><path class="f5s52zbcy"/><path class="fjg0rxbet"/></g>`,
		"fallback": "coolicons:cloud-minus-corner-bulk-sharp",
	});
}

export default Component;
