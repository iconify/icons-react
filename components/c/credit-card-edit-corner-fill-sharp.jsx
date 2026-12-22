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
		"content": `<style>.whhd_g5ko {
  fill: currentColor;
  d: path("M22 8H2V5a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1Zm-.5 2a.5.5 0 0 1 0 1H18a3 3 0 0 0-2.125.875l-4 4A3 3 0 0 0 11 17.998V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1v-9ZM13 21v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1m-4-7H7a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1v-.008A1 1 0 0 0 9 14");
}
</style><path class="whhd_g5ko"/>`,
		"fallback": "coolicons:credit-card-edit-corner-fill-sharp",
	});
}

export default Component;
