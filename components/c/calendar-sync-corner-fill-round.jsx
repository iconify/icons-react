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
		"content": `<style>.kld261bps {
  fill: currentColor;
  d: path("M9 4h6V3a1 1 0 0 1 2 0v1.099A5.02 5.02 0 0 1 20.901 8H3.099A5.02 5.02 0 0 1 7 4.099V3a1 1 0 0 1 2 0Zm-6 6h17.5a.5.5 0 0 1 0 1H20c-.3 0-.595.076-.886.141c-.348.077-.698.146-1.052.192l-.732.09a6.66 6.66 0 0 0-3.023 1.094l-.096.066h-.001a6.5 6.5 0 0 0-1.654 1.666l-.005.008l-.036.053A2.94 2.94 0 0 0 12 15.998V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5Zm17.01 3.856A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589m-4.02 8.288A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><path class="kld261bps"/>`,
		"fallback": "coolicons:calendar-sync-corner-fill-round",
	});
}

export default Component;
