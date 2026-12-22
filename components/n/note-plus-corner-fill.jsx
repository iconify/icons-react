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
		"content": `<style>.p6a1nq2fv {
  fill: currentColor;
  d: path("M11.53 21H6a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v5.53a1 1 0 0 1-1.5.866A2.95 2.95 0 0 0 18.169 12a2.96 2.96 0 0 0-1.368.245a3 3 0 0 0-1.111.834c-.302.36-.513.786-.618 1.244a1 1 0 0 1-.749.749a2.96 2.96 0 0 0-1.244.618a3 3 0 0 0-.683 3.81a.998.998 0 0 1-.866 1.5M19 15v2h2a1 1 0 0 1 0 2h-2v2a1 1 0 0 1-2 0v-2h-2a1 1 0 0 1 0-2h2v-2a1 1 0 0 1 2 0");
}
</style><path class="p6a1nq2fv"/>`,
		"fallback": "coolicons:note-plus-corner-fill",
	});
}

export default Component;
