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
		"content": `<style>.u8igvbbuq {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0-1a6.5 6.5 0 0 0-5.474 10.002h-7.77c-1.731 0-2.813-1.875-1.947-3.375l3.036-5.259a2.75 2.75 0 0 1 2.382-1.375H17.5zm.854 3.646a.5.5 0 1 0-.707.707L19.293 17H14.5a.5.5 0 0 0 0 1h4.793l-1.646 1.646a.5.5 0 1 0 .707.707l2.5-2.5a.5.5 0 0 0 0-.707zM8.13 2.999a2.25 2.25 0 0 1 1.59.66l1.842 1.84h5.189a3.25 3.25 0 0 1 3.25 3.25v.745H7.727a4.25 4.25 0 0 0-3.681 2.125L2 15.16V6.25A3.25 3.25 0 0 1 5.25 3z");
}
</style><path class="u8igvbbuq"/>`,
		"fallback": "fluent:folder-open-arrow-right-24-filled",
	});
}

export default Component;
