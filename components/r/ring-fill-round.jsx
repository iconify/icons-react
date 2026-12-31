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
		"content": `<style>.bbwp09tcc {
  fill: currentColor;
  d: path("M7.156 6.406A1.896 1.896 0 0 1 7 3.586l1-1A2 2 0 0 1 9.414 2h5.172A2 2 0 0 1 16 2.586l1 1a1.894 1.894 0 0 1-.156 2.82l-2.497 1.997A7.002 7.002 0 0 1 12 22A7 7 0 0 1 9.653 8.403ZM12.002 10h-.004a5 5 0 1 0-.003 10a5 5 0 0 0 .007-10");
}
</style><path class="bbwp09tcc"/>`,
		"fallback": "coolicons:ring-fill-round",
	});
}

export default Component;
