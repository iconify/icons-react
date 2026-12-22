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

.dj19o6bfg {
  d: path("M7 9a3 3 0 1 1 6 0a3 3 0 0 1-6 0m2 0a1 1 0 1 0 2 0a1 1 0 0 0-2 0m6 7h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}

.llile2bhb {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M16.521 14H15a3.002 3.002 0 0 0-2.321 4.91a1 1 0 0 1-.117 1.391a20 20 0 0 1-2.006 1.53a1 1 0 0 1-1.111.001a20 20 0 0 1-2.482-1.956C4.192 17.322 2.001 13.878 2 10a7.98 7.98 0 0 1 2.343-5.657A8 8 0 0 1 18 10c0 1.124-.179 2.24-.528 3.308a1 1 0 0 1-.951.692");
}
</style><g class="cuyn6tgcc"><path class="llile2bhb"/><path class="dj19o6bfg"/></g>`,
		"fallback": "coolicons:map-pin-minus-corner-bulk-round",
	});
}

export default Component;
