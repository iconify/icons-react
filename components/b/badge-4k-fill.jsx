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
		"content": `<style>.ip3sos3ds {
  fill: currentColor;
  d: path("M2 7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3Zm5 4V9a1 1 0 0 0-2 0v3a1 1 0 0 0 1 1h3v2a1 1 0 0 0 2 0V9a1 1 0 0 0-2 0v2Zm8 4v-1.586l2.293 2.293a.999.999 0 1 0 1.414-1.414L16.414 12l2.293-2.293a.999.999 0 1 0-1.414-1.414L15 10.586V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0");
}
</style><path class="ip3sos3ds"/>`,
		"fallback": "coolicons:badge-4k-fill",
	});
}

export default Component;
