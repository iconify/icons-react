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
		"content": `<style>.fazqfz6pq {
  fill: currentColor;
  d: path("M2 20V4a1 1 0 0 1 1-1h18a1 1 0 0 1 1 1v8a1 1 0 0 1-2 0V9H4v10h7.127a1 1 0 0 1 0 2H3a1 1 0 0 1-1-1m13.707-2.707L17 18.586l3.293-3.293a.999.999 0 1 1 1.414 1.414l-4 4a1 1 0 0 1-1.414 0l-2-2a1 1 0 0 1 1.414-1.414");
}
</style><path class="fazqfz6pq"/>`,
		"fallback": "coolicons:window-check-corner-fill-sharp",
	});
}

export default Component;
