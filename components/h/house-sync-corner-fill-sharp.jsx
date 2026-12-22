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
		"content": `<style>.kp5jq_btq {
  fill: currentColor;
  d: path("M12.515 14.31A3 3 0 0 0 12 15.997V21a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V10c0-.288.124-.563.341-.753l8-7c.378-.329.94-.329 1.318 0l8 7a1 1 0 0 1-.506 1.741l-2.78.429l-.07.009l-.012.001a6.66 6.66 0 0 0-2.986 1.092l-.094.064h-.001a6.5 6.5 0 0 0-1.654 1.666l-.005.008Zm7.495-.454A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589m-4.02 8.288A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><path class="kp5jq_btq"/>`,
		"fallback": "coolicons:house-sync-corner-fill-sharp",
	});
}

export default Component;
