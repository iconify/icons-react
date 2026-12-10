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
		"content": `<style>.pm3hykeby {
  fill: currentColor;
  d: path("M20.228 18c.978 0 1.772.794 1.772 1.773v.102C22 21.431 20.714 23 17.5 23S13 21.437 13 19.875v-.102c0-.98.793-1.773 1.773-1.773zm-5.89-2c.178.375.42.713.713 1h-.278c-.59 0-1.136.186-1.585.5H7a1.5 1.5 0 0 0 0 3h5.053a3.66 3.66 0 0 0 .612 1.5H7a3 3 0 1 1 0-6zm3.162-4a2.5 2.5 0 1 1 0 5a2.5 2.5 0 0 1 0-5M17 9a3 3 0 0 1 3 3l-.002.05a3.5 3.5 0 0 0-1.827-.985A1.5 1.5 0 0 0 17 10.5H7a1.5 1.5 0 0 0 0 3h7.146a3.5 3.5 0 0 0-.11 1.5H7a3 3 0 1 1 0-6zm0-7a3 3 0 1 1 0 6H7a3 3 0 0 1 0-6z");
}
</style><path class="pm3hykeby"/>`,
		"fallback": "fluent:row-three-focus-top-person-24-regular",
	});
}

export default Component;
