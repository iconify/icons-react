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

.lu_kx5bpn {
  d: path("M15.236 14.832A3 3 0 1 1 18 19a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0a3 3 0 0 1 .236-1.168M18.01 20a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2Z");
}

.r4kf2db-y {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("m12.659 2.247l8 7A1.001 1.001 0 0 1 20 11h-1.749l-.042-.001a5 5 0 0 0-1.967.313A4.985 4.985 0 0 0 13 15.941c-.012.401.059.799.208 1.171l1.406 3.517A.998.998 0 0 1 13.686 22H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0");
}
</style><g class="cuyn6tgcc"><path class="r4kf2db-y"/><path class="lu_kx5bpn"/></g>`,
		"fallback": "coolicons:house-help-corner-bulk-sharp",
	});
}

export default Component;
