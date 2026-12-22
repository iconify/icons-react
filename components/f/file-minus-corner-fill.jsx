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
		"content": `<style>.tmxl9q7fw {
  fill: currentColor;
  d: path("M20 9v4a1 1 0 0 1-1 1h-4a3 3 0 0 0-2.493 1.323a3.004 3.004 0 0 0 .993 4.282a1 1 0 0 1 .5.866V21a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3h6c.265 0 .52.105.707.293l6 6A1 1 0 0 1 20 9m-7-5v2a2 2 0 0 0 2 2h2Zm2 12h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="tmxl9q7fw"/>`,
		"fallback": "coolicons:file-minus-corner-fill",
	});
}

export default Component;
