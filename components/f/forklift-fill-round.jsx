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
		"content": `<style>.akqxo7bfm {
  fill: currentColor;
  d: path("M5 10V6a3 3 0 0 1 3-3h.839a3 3 0 0 1 2.605 1.512L14.58 10H17V4a1 1 0 0 1 2 0v14a1 1 0 0 0 1 1h1a1 1 0 0 1 0 2h-1a3 3 0 0 1-3-3v-6h-2v6a3 3 0 0 1-5.829 1H7.829A3.001 3.001 0 0 1 2 18v-5a3 3 0 0 1 3-3m4.708-4.496L9.706 5.5l-.002-.002A1 1 0 0 0 8.839 5H8a1 1 0 0 0-1 1v4h5.277Zm-5.48 13.132a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274m7 0a1 1 0 1 0 1.544-1.274a1 1 0 0 0-1.544 1.274");
}
</style><path class="akqxo7bfm"/>`,
		"fallback": "coolicons:forklift-fill-round",
	});
}

export default Component;
