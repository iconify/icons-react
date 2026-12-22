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
		"content": `<style>.kduidtbtk {
  fill: currentColor;
  d: path("M21.901 8H2.099A5.01 5.01 0 0 1 7 4h10a5.01 5.01 0 0 1 4.901 4M2 10h19.5a.5.5 0 0 1 0 1H20c-.266 0-.528.061-.786.118c-.402.09-.805.172-1.214.222l-.67.083a6.66 6.66 0 0 0-3.023 1.094l-.096.066h-.001a6.5 6.5 0 0 0-1.654 1.666l-.005.008l-.036.053A2.94 2.94 0 0 0 12 15.998V19a1 1 0 0 1-1 1H7a5 5 0 0 1-5-5Zm18.01 3.856A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589M7 14a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm8.99 8.144A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><path class="kduidtbtk"/>`,
		"fallback": "coolicons:credit-card-sync-corner-fill-round",
	});
}

export default Component;
