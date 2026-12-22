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
		"content": `<style>.tb1nqrb2i {
  fill: currentColor;
  d: path("M12.515 14.31A3 3 0 0 0 12 15.997V21a1 1 0 0 1-1 1H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499c.527.46.951 1.025 1.243 1.66a1 1 0 0 1-.785 1.414l-2.421.297l-.017.002a6.6 6.6 0 0 0-3.008 1.094l-.094.064h-.001a6.5 6.5 0 0 0-1.654 1.666l-.005.008Zm7.495-.454A1 1 0 0 1 22 14v2a.997.997 0 0 1-1 1h-2a1.002 1.002 0 0 1-.801-1.598a2.59 2.59 0 0 0-2.367 1.153a1 1 0 0 1-1.664-1.11a4.61 4.61 0 0 1 5.842-1.589m-4.02 8.288A1 1 0 0 1 14 22v-2a1 1 0 0 1 .991-1H17a1.002 1.002 0 0 1 .801 1.598a2.59 2.59 0 0 0 2.367-1.153a1 1 0 0 1 1.664 1.11a4.61 4.61 0 0 1-5.842 1.589");
}
</style><path class="tb1nqrb2i"/>`,
		"fallback": "coolicons:house-sync-corner-fill-round",
	});
}

export default Component;
