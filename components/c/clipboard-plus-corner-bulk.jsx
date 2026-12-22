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

.jri8x_b7y {
  d: path("M9.999 2h4a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V4a2 2 0 0 1 1.999-2M19 17h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0Z");
}

.waau0nlow {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M12.347 22H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h10a3 3 0 0 1 3 3v4.122a1 1 0 0 1-1.25.968a3.01 3.01 0 0 0-3.678 2.233a1 1 0 0 1-.749.749a2.95 2.95 0 0 0-1.425.781a2.997 2.997 0 0 0 .114 4.4A1.002 1.002 0 0 1 12.347 22");
}
</style><g class="cuyn6tgcc"><path class="waau0nlow"/><path class="jri8x_b7y"/></g>`,
		"fallback": "coolicons:clipboard-plus-corner-bulk",
	});
}

export default Component;
