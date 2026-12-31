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
		"content": `<style>.gyiykmhmb {
  fill: currentColor;
  d: path("M5.061 16.821A6.667 6.667 0 0 1 6.529 6.118a1 1 0 1 1 .942 1.764a4.6 4.6 0 0 0-1.806 1.717A4.6 4.6 0 0 0 5 12c0 1.723.95 3.307 2.471 4.118a1 1 0 1 1-.942 1.764a6.7 6.7 0 0 1-1.468-1.061m13.878-9.642a6.667 6.667 0 0 1-1.468 10.703a1 1 0 1 1-.942-1.764a4.6 4.6 0 0 0 1.806-1.717A4.6 4.6 0 0 0 19 12c0-1.723-.95-3.307-2.471-4.118a1 1 0 1 1 .942-1.764a6.7 6.7 0 0 1 1.468 1.061");
}
</style><path class="gyiykmhmb"/>`,
		"fallback": "coolicons:parentheses-bulk-sharp",
	});
}

export default Component;
