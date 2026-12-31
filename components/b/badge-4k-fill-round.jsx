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
		"content": `<style>.ack-sbwmc {
  fill: currentColor;
  d: path("M2 9a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v6a5 5 0 0 1-1.464 3.536A5 5 0 0 1 17 20H7a5 5 0 0 1-5-5Zm5 2V9a1 1 0 0 0-2 0v3a1 1 0 0 0 1 1h3v2a1 1 0 0 0 2 0V9a1 1 0 0 0-2 0v2Zm8 4v-1.586l2.293 2.293a.999.999 0 1 0 1.414-1.414L16.414 12l2.293-2.293a.999.999 0 1 0-1.414-1.414L15 10.586V9a1 1 0 0 0-2 0v6a1 1 0 0 0 2 0");
}
</style><path class="ack-sbwmc"/>`,
		"fallback": "coolicons:badge-4k-fill-round",
	});
}

export default Component;
