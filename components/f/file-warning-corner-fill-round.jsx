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
		"content": `<style>.ll1_adrnz {
  fill: currentColor;
  d: path("M15 14.99V21a1 1 0 0 1-1 1H9a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5h4c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9v2.121a1 1 0 0 1-1.249.969A3 3 0 0 0 18 12a2.993 2.993 0 0 0-3 2.99M13 4v2a2 2 0 0 0 2 2h2Zm6 11v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="ll1_adrnz"/>`,
		"fallback": "coolicons:file-warning-corner-fill-round",
	});
}

export default Component;
