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

.gc5sgemzv {
  d: path("M5 8a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Zm2 6H3a1 1 0 0 1 0-2h4a1 1 0 0 1 0 2m-2 2a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2Z");
}

.ggk0oyfbf {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.707 10.293l8.586 8.586A1.827 1.827 0 0 1 20 22H7a5 5 0 0 1-5-5V4a1.827 1.827 0 0 1 3.121-1.293Z");
}
</style><g class="cuyn6tgcc"><path class="ggk0oyfbf"/><path class="gc5sgemzv"/></g>`,
		"fallback": "coolicons:ruler-triangle-bulk-round",
	});
}

export default Component;
