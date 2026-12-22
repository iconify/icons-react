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
		"content": `<style>.bpg5n2bsu {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.659 2.247l8 7A1.001 1.001 0 0 1 20 11h-1.799l-.05-.001a3 3 0 0 0-2.276.877l-4 3.999A3 3 0 0 0 11 18v3a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0");
}

.cuyn6tgcc {
  fill: currentColor;
}

.zb7jyvovn {
  d: path("M13 21v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><g class="cuyn6tgcc"><path class="bpg5n2bsu"/><path class="zb7jyvovn"/></g>`,
		"fallback": "coolicons:house-edit-corner-bulk-sharp",
	});
}

export default Component;
