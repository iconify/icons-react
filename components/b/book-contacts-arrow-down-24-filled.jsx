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
		"content": `<style>.lokbl5bue {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m0-10A2.5 2.5 0 0 1 20 4.5v6.998A6.5 6.5 0 0 0 17.5 11c-.854 0-1.669.165-2.416.465A1.5 1.5 0 0 0 14 11h-4a1.5 1.5 0 0 0-1.5 1.5c0 1.164.867 2.326 3.006 2.48A6.5 6.5 0 0 0 11 17.5c0 .698.11 1.37.315 2H5.5a1 1 0 0 0 1 1h5.233a6.5 6.5 0 0 0 1.079 1.5H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2zm0 12a.5.5 0 0 0-.5.5v4.793l-1.646-1.646a.5.5 0 1 0-.707.707l2.5 2.5a.5.5 0 0 0 .707 0l2.5-2.5a.5.5 0 1 0-.707-.707L18 19.293V14.5a.5.5 0 0 0-.5-.5M12 6a2 2 0 1 0 0 4a2 2 0 0 0 0-4");
}
</style><path class="lokbl5bue"/>`,
		"fallback": "fluent:book-contacts-arrow-down-24-filled",
	});
}

export default Component;
