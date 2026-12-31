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

.ojdt_3bwk {
  d: path("M13.564 2.123a10 10 0 0 1 8.313 11.441a1 1 0 0 1-1.144.832a1 1 0 0 1-.831-1.145a8 8 0 0 0-2.245-6.908a8.01 8.01 0 0 0-6.908-2.245a1 1 0 1 1-.313-1.975a10 10 0 0 1 3.128 0");
}

.xxqs79blx {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M6.122 3.91a1 1 0 1 1 1.176 1.618a8 8 0 0 0-1.77 1.77A1 1 0 1 1 3.91 6.122A10 10 0 0 1 6.122 3.91m-3.999 6.526a.999.999 0 1 1 1.975.313a8 8 0 0 0 0 2.502a1 1 0 1 1-1.975.313a10 10 0 0 1 0-3.128m1.787 7.442a1 1 0 1 1 1.618-1.176a8 8 0 0 0 1.77 1.77a1 1 0 1 1-1.176 1.618a10 10 0 0 1-2.212-2.212m13.968 2.212a1 1 0 1 1-1.176-1.618a8 8 0 0 0 1.77-1.77a1 1 0 1 1 1.618 1.176a10 10 0 0 1-2.212 2.212m-7.442 1.787a1 1 0 0 1 .313-1.975a8 8 0 0 0 2.502 0a1 1 0 1 1 .313 1.975a10 10 0 0 1-3.128 0");
}
</style><g class="cuyn6tgcc"><path class="xxqs79blx"/><path class="ojdt_3bwk"/></g>`,
		"fallback": "coolicons:spinner-dashed-bulk-round",
	});
}

export default Component;
