import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.yy55sjy_x {
  fill: currentColor;
  d: path("M14.5 10a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M14 2a2 2 0 0 1 2 2v5.208a5.5 5.5 0 0 0-4.66.792H8.286C7.576 10 7 10.504 7 11.125c0 .814.647 1.627 2.222 1.827A5.5 5.5 0 0 0 9.208 16H5a1 1 0 0 0 1 1h3.602q.274.538.656 1H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm.5 10a.5.5 0 0 0-.5.5v2.793l-1.146-1.146a.5.5 0 1 0-.707.707l2.001 2.002a.5.5 0 0 0 .35.144h.005a.5.5 0 0 0 .35-.146l2-2a.5.5 0 1 0-.707-.707L15 15.293V12.5a.5.5 0 0 0-.5-.5M10 6a1.5 1.5 0 1 0 0 3a1.5 1.5 0 0 0 0-3");
}
</style><path class="yy55sjy_x"/>`,
		"fallback": "fluent:book-contacts-arrow-down-20-filled",
	});
}

export default Component;
