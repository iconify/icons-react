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
		"content": `<style>.ex0_7n6iq {
  fill: currentColor;
  d: path("M4.75 7a.75.75 0 0 1 0 1.5H4.5v11h.25a.75.75 0 0 1 0 1.5h-2a.75.75 0 0 1 0-1.5H3v-11h-.25a.75.75 0 0 1 0-1.5zm13.5 0A2.75 2.75 0 0 1 21 9.75v8.5A2.75 2.75 0 0 1 18.25 21h-8.5A2.75 2.75 0 0 1 7 18.25v-8.5A2.75 2.75 0 0 1 9.75 7zm2-5a.75.75 0 0 1 .75.75v2a.75.75 0 0 1-1.5 0V4.5h-11v.25a.75.75 0 0 1-1.5 0v-2a.75.75 0 0 1 1.5 0V3h11v-.25a.75.75 0 0 1 .75-.75");
}
</style><path class="ex0_7n6iq"/>`,
		"fallback": "fluent:square-width-height-24-filled",
	});
}

export default Component;
