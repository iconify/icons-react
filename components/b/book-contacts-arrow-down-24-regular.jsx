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
		"content": `<style>.iugwuhyzr {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0-10A2.5 2.5 0 0 1 20 4.5v6.998a6.5 6.5 0 0 0-1.5-.422V4.5a1 1 0 0 0-1-1h-11a1 1 0 0 0-1 1V18h5.522q.06.782.293 1.5H5.5a1 1 0 0 0 1 1h5.233a6.5 6.5 0 0 0 1.079 1.5H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2zm0 12a.5.5 0 0 0-.5.5v4.793l-1.646-1.646a.5.5 0 1 0-.707.707l2.5 2.5a.5.5 0 0 0 .707 0l2.5-2.5a.5.5 0 1 0-.707-.707L18 19.293V14.5a.5.5 0 0 0-.5-.5M14 11c.427 0 .81.179 1.084.465a6.52 6.52 0 0 0-3.578 3.515C9.367 14.827 8.5 13.664 8.5 12.5A1.5 1.5 0 0 1 10 11zm-2-5a2 2 0 1 1 0 4a2 2 0 0 1 0-4");
}
</style><path class="iugwuhyzr"/>`,
		"fallback": "fluent:book-contacts-arrow-down-24-regular",
	});
}

export default Component;
