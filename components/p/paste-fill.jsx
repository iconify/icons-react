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
		"content": `<style>.yhdgpvb4j {
  fill: currentColor;
  d: path("M14 2a2 2 0 0 1 2 2h1a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2 2 0 0 1 2-2Zm0 4V4h-4v2Zm-1.293 11.707l3-3a.999.999 0 1 0-1.414-1.414L13 14.586V11a1 1 0 0 0-2 0v3.586l-1.293-1.293a.999.999 0 1 0-1.414 1.414l3 3a1 1 0 0 0 1.414 0");
}
</style><path class="yhdgpvb4j"/>`,
		"fallback": "coolicons:paste-fill",
	});
}

export default Component;
