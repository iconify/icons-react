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
		"content": `<style>.a5z8cr78h {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.659 2.247l8 7A1.001 1.001 0 0 1 20 11h-1.719l-.047-.001a5.02 5.02 0 0 0-4.186 1.926a5 5 0 0 0-.772 1.419a1 1 0 0 1-.278.415A3 3 0 0 0 12 17v4a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.h98593p0p {
  d: path("M15 16a3 3 0 1 1 6 0a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-6a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1m2 0h2a1 1 0 0 0-2 0");
}
</style><g class="cuyn6tgcc"><path class="a5z8cr78h"/><path class="h98593p0p"/></g>`,
		"fallback": "coolicons:house-lock-corner-bulk-sharp",
	});
}

export default Component;
