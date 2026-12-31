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
		"content": `<style>.c9bpwsbme {
  fill: currentColor;
  d: path("M20 13a1 1 0 0 1-1 1h-4a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2h1a3 3 0 0 1 3 3Zm-6-7V4h-4v2Zm1 10h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="c9bpwsbme"/>`,
		"fallback": "coolicons:clipboard-minus-corner-fill",
	});
}

export default Component;
