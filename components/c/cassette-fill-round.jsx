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
		"content": `<style>.iy_ukun3n {
  fill: currentColor;
  d: path("M7 4h10a5 5 0 0 1 5 5v6a5 5 0 0 1-4.858 4.998l-1.882-4.392a1 1 0 0 0-.919-.606H9.659a1 1 0 0 0-.919.606l-1.882 4.392A5 5 0 0 1 2 15V9a5 5 0 0 1 5-5M5.236 8.832a3 3 0 1 0 5.527 2.335a3 3 0 0 0-5.527-2.335M13 10a3 3 0 1 0 6 0a3 3 0 0 0-6 0");
}
</style><path class="iy_ukun3n"/>`,
		"fallback": "coolicons:cassette-fill-round",
	});
}

export default Component;
