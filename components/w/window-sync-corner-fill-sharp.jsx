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
		"content": `<style>.rogv__bic {
  fill: currentColor;
  d: path("M2 20V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v6a1 1 0 0 1-2 0V9H4v10h7a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1m18.01-6.144A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589m-4.02 8.288A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><path class="rogv__bic"/>`,
		"fallback": "coolicons:window-sync-corner-fill-sharp",
	});
}

export default Component;
