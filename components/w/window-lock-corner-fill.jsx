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
		"content": `<style>.l--pc1buz {
  fill: currentColor;
  d: path("M22 6v1H2V6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3M2 9h20v1.797a1 1 0 0 1-1.499.866A4.95 4.95 0 0 0 18.237 11a4.94 4.94 0 0 0-2.316.447a4.95 4.95 0 0 0-1.855 1.457a4.94 4.94 0 0 0-.981 2.144c-.031.16-.101.31-.203.437A4 4 0 0 0 12 18v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3Zm20 9v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2c0-.715.38-1.376 1-1.733V16a3 3 0 1 1 6 0v.267A2 2 0 0 1 22 18m-5-2h2a1 1 0 0 0-2 0m-1 4h4v-2h-4Z");
}
</style><path class="l--pc1buz"/>`,
		"fallback": "coolicons:window-lock-corner-fill",
	});
}

export default Component;
