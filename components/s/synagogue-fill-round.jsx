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
		"content": `<style>.ffeb1y4ed {
  fill: currentColor;
  d: path("M16 22H8a5 5 0 0 1-5-5v-6.528A5 5 0 0 1 5.764 6l4-2a5 5 0 0 1 4.472 0l4 2A5 5 0 0 1 21 10.472V17a5 5 0 0 1-1.464 3.536A5 5 0 0 1 16 22m-.536-9l.866-1.5a.998.998 0 0 0-.866-1.5h-1.732l-.866-1.5a1.002 1.002 0 0 0-1.732 0l-.866 1.5H8.536a1.002 1.002 0 0 0-.866 1.5l.866 1.5l-.866 1.5a.998.998 0 0 0 .866 1.5h1.732l.866 1.5a1.002 1.002 0 0 0 1.732 0l.866-1.5h1.732a1.002 1.002 0 0 0 .866-1.5Z");
}
</style><path class="ffeb1y4ed"/>`,
		"fallback": "coolicons:synagogue-fill-round",
	});
}

export default Component;
