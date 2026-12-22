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
		"content": `<style>.tfhc7py4y {
  fill: currentColor;
  d: path("M11 5a1 1 0 0 0 2 0V2.049A10.01 10.01 0 0 1 21.951 11H19a1 1 0 0 0 0 2h2.951A10.01 10.01 0 0 1 13 21.951V19a1 1 0 0 0-2 0v2.951A10.01 10.01 0 0 1 2.049 13H5a1 1 0 0 0 0-2H2.049A10.01 10.01 0 0 1 11 2.049Zm.667 7L14.6 9.8a1 1 0 0 0-1.2-1.6l-4 3a1 1 0 0 0 0 1.6l4 3a1 1 0 0 0 1.2-1.6Z");
}
</style><path class="tfhc7py4y"/>`,
		"fallback": "coolicons:compass-left-fill-sharp",
	});
}

export default Component;
