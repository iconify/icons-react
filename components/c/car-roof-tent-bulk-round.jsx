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

.x7sv5v4zr {
  d: path("M3.293 8.293L7.086 4.5l-.793-.793a.999.999 0 1 1 1.414-1.414l.793.793l.793-.793a.999.999 0 1 1 1.414 1.414l-.793.793l3.793 3.793A1 1 0 0 1 13 10H4a1.002 1.002 0 0 1-.707-1.707M10.586 8L8.5 5.914L6.414 8ZM4 18a3 3 0 1 1 6 0a3 3 0 0 1-6 0m10 0a3 3 0 1 1 6 0a3 3 0 0 1-6 0m-8 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m10 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0");
}

.z03m38cxv {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18.414 12H19a3 3 0 0 1 3 3v1c0 1.32-.866 2.487-2.128 2.872a3.002 3.002 0 0 1-5.701.128H9.829a3 3 0 0 1-5.701-.128A3.01 3.01 0 0 1 2 16v-6a2 2 0 0 1 2-2h10c.265 0 .52.105.707.293ZM4 10v2h4v-2Zm6 2h5.586l-2-2H10Zm-3.709 6.705l.002.002l.002.002a1 1 0 0 0 1.41 0l.002-.002l.002-.002a1 1 0 0 0 0-1.41l-.002-.002l-.002-.002a1 1 0 0 0-1.41 0l-.002.002l-.002.002a1 1 0 0 0 0 1.41m11.414.004l.002-.002l.002-.002a1 1 0 0 0 0-1.41l-.002-.002l-.002-.002a1 1 0 0 0-1.41 0l-.002.002l-.002.002a1 1 0 0 0 1.414 1.414");
}
</style><g class="cuyn6tgcc"><path class="z03m38cxv"/><path class="x7sv5v4zr"/></g>`,
		"fallback": "coolicons:car-roof-tent-bulk-round",
	});
}

export default Component;
