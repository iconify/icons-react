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

.plw890h_k {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M10 18a4 4 0 0 1-8 0c0-2.309.187-4.645.784-6.883c.468-1.753 1.207-3.521 2.509-4.824c.359-.36.798-.63 1.281-.789s.997-.209 1.497-.11a2.3 2.3 0 0 1 1.395.858C9.849 6.753 10 7.378 10 8Zm4-10c0-.622.151-1.247.534-1.748a2.3 2.3 0 0 1 1.395-.858c.5-.099 1.015-.05 1.497.11c.483.159.922.429 1.281.789c1.302 1.303 2.041 3.071 2.509 4.824c.597 2.238.784 4.574.784 6.883a4 4 0 0 1-8 0Z");
}

.zg8kjmbcr {
  d: path("M11 9V3a1 1 0 0 1 2 0v6a2 2 0 0 0 2 2a1 1 0 0 1 0 2a4 4 0 0 1-3-1.354A4 4 0 0 1 9 13a1 1 0 0 1 0-2a2 2 0 0 0 2-2");
}
</style><g class="cuyn6tgcc"><path class="plw890h_k"/><path class="zg8kjmbcr"/></g>`,
		"fallback": "coolicons:lungs-bulk-sharp",
	});
}

export default Component;
