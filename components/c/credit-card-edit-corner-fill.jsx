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
		"content": `<style>.ej_2yybsc {
  fill: currentColor;
  d: path("M22 8H2V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3Zm-.5 2a.5.5 0 0 1 0 1H18a3 3 0 0 0-2.125.875l-4 4A3 3 0 0 0 11 17.998V19a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3v-7ZM13 21v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1m-4-7H7a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1v-.008A1 1 0 0 0 9 14");
}
</style><path class="ej_2yybsc"/>`,
		"fallback": "coolicons:credit-card-edit-corner-fill",
	});
}

export default Component;
