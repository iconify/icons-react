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
		"content": `<style>.d9f5yibth {
  fill: currentColor;
  d: path("M12.515 14.31A3 3 0 0 0 12 15.997V21a1 1 0 0 1-1 1H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v1.211c0 .505-.377.931-.879.993l-1.792.219a6.64 6.64 0 0 0-3.024 1.096l-.094.064h-.001a6.5 6.5 0 0 0-1.654 1.666l-.005.008ZM13 4v2a2 2 0 0 0 2 2h2Zm7.01 9.856A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589m-4.02 8.288A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><path class="d9f5yibth"/>`,
		"fallback": "coolicons:file-sync-corner-fill-round",
	});
}

export default Component;
