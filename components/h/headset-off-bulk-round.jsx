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

.dfkn97bmi {
  d: path("m18.394 5.191l2.899-2.898a.999.999 0 1 1 1.414 1.414l-19 19a.999.999 0 1 1-1.414-1.414L16.961 6.624a6 6 0 0 0-8.938-1.117A5.97 5.97 0 0 0 6 10a1 1 0 0 1-2 0a8.001 8.001 0 0 1 14.394-4.809M17 22h-4a1 1 0 0 1 0-2h4a3.004 3.004 0 0 0 3-3v-2a1 1 0 0 1 2 0v2a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22");
}

.fm2tmeyxq {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m8.708 16.292l-1.416 1.416A3 3 0 0 1 6 18H5a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3h1a3 3 0 0 1 3 3v3c0 .447-.099.888-.292 1.292M15 14.243l5.053-5.053A3.005 3.005 0 0 1 22 12v3a3 3 0 0 1-3 3h-1a3 3 0 0 1-3-3Z");
}
</style><g class="cuyn6tgcc"><path class="fm2tmeyxq"/><path class="dfkn97bmi"/></g>`,
		"fallback": "coolicons:headset-off-bulk-round",
	});
}

export default Component;
