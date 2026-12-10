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
		"content": `<style>.lxze17bml {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0-10A2.5 2.5 0 0 1 20 4.5v6.998a6.5 6.5 0 0 0-1-.322V4.5A1.5 1.5 0 0 0 17.5 3h-11A1.5 1.5 0 0 0 5 4.5v14h6.077q.08.515.238 1H5A1.5 1.5 0 0 0 6.5 21h5.524q.346.54.788 1H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2zm0 12a.5.5 0 0 0-.5.5v4.793l-1.646-1.646a.5.5 0 1 0-.707.707l2.5 2.5a.5.5 0 0 0 .707 0l2.5-2.5a.5.5 0 1 0-.707-.707L18 19.293V14.5a.5.5 0 0 0-.5-.5M14 11q.8 0 1.173.43a6.52 6.52 0 0 0-3.665 3.546C9.759 14.825 8.5 13.874 8.5 12.5Q8.5 11 10 11zm-2-5a2 2 0 1 1 0 4a2 2 0 0 1 0-4");
}
</style><path class="lxze17bml"/>`,
		"fallback": "fluent:book-contacts-arrow-down-24-light",
	});
}

export default Component;
