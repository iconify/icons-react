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
		"content": `<style>.ummgriwsl {
  fill: currentColor;
  d: path("M18 22H6a3 3 0 0 1-3-3V9.236a3 3 0 0 1 1.658-2.683l6-3a3 3 0 0 1 2.684 0l6 3A3 3 0 0 1 21 9.236V19a3 3 0 0 1-3 3m-2.536-9l.866-1.5a.998.998 0 0 0-.866-1.5h-1.732l-.866-1.5a1.002 1.002 0 0 0-1.732 0l-.866 1.5H8.536a1.002 1.002 0 0 0-.866 1.5l.866 1.5l-.866 1.5a.998.998 0 0 0 .866 1.5h1.732l.866 1.5a1.002 1.002 0 0 0 1.732 0l.866-1.5h1.732a1.002 1.002 0 0 0 .866-1.5Z");
}
</style><path class="ummgriwsl"/>`,
		"fallback": "coolicons:synagogue-fill",
	});
}

export default Component;
