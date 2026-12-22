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
		"content": `<style>.r3xvysdev {
  fill: currentColor;
  d: path("M6 3h12a4 4 0 0 1 0 8H6a4 4 0 0 1 0-8m1 5a1 1 0 1 0 0-2a1 1 0 0 0 0 2m5 7.996V20a1 1 0 0 1-1 1H6a4 4 0 0 1 0-8h5.53a1 1 0 0 1 .867 1.499c-.263.455-.4.972-.397 1.497m8.01-2.14A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589M8 17a1 1 0 1 0-2 0a1 1 0 0 0 2 0m7.99 5.144A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><path class="r3xvysdev"/>`,
		"fallback": "coolicons:server-sync-corner-fill-round",
	});
}

export default Component;
