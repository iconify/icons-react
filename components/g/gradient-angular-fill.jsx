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
		"content": `<style>.ni_upy-ae {
  fill: currentColor;
  d: path("M2 5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v14a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm11 7v4.9a5.001 5.001 0 1 0-2 0V12a1 1 0 0 1 2 0");
}
</style><path class="ni_upy-ae"/>`,
		"fallback": "coolicons:gradient-angular-fill",
	});
}

export default Component;
