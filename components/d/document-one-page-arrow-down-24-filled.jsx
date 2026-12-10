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
		"content": `<style>.h--hz3elo {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m.25-10A2.25 2.25 0 0 1 20 4.25v7.248a6.5 6.5 0 0 0-3.44-.43a.75.75 0 0 0-.31-.068h-8.5a.75.75 0 0 0 0 1.5h5.598a6.5 6.5 0 0 0-2.172 3.5H7.75a.75.75 0 0 0 0 1.5H11c0 1.747.69 3.332 1.812 4.5H6.25A2.25 2.25 0 0 1 4 19.75V4.25A2.25 2.25 0 0 1 6.25 2zm-.25 12a.5.5 0 0 0-.5.5v4.793l-1.646-1.646a.5.5 0 1 0-.707.707l2.5 2.5a.5.5 0 0 0 .707 0l2.5-2.5a.5.5 0 1 0-.707-.707L18 19.293V14.5a.5.5 0 0 0-.5-.5M7.75 6a.75.75 0 0 0 0 1.5h8.5a.75.75 0 0 0 0-1.5z");
}
</style><path class="h--hz3elo"/>`,
		"fallback": "fluent:document-one-page-arrow-down-24-filled",
	});
}

export default Component;
