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
		"content": `<style>.i4i33kb3q {
  fill: currentColor;
  d: path("M2 7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v10a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5Zm11 5v4.9a5.001 5.001 0 1 0-2 0V12a1 1 0 0 1 2 0");
}
</style><path class="i4i33kb3q"/>`,
		"fallback": "coolicons:gradient-angular-fill-round",
	});
}

export default Component;
