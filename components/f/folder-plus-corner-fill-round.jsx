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
		"content": `<style>.cyyr56b2x {
  fill: currentColor;
  d: path("M10.707 3.293L12.414 5H17a5 5 0 0 1 5 5v2.347a1 1 0 0 1-1.747.665a2.996 2.996 0 0 0-4.4-.114a2.95 2.95 0 0 0-.781 1.425a1 1 0 0 1-.749.749a2.96 2.96 0 0 0-1.244.618a3 3 0 0 0-.683 3.81a.998.998 0 0 1-.866 1.5H7a5 5 0 0 1-5-5V6a3 3 0 0 1 3-3h5c.265 0 .52.105.707.293M19 19v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0v2h2a1 1 0 0 1 0 2Z");
}
</style><path class="cyyr56b2x"/>`,
		"fallback": "coolicons:folder-plus-corner-fill-round",
	});
}

export default Component;
