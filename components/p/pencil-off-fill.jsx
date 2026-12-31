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
		"content": `<style>.vl4v4wk7u {
  fill: currentColor;
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414L13.5 15.914l-4.793 4.793A1 1 0 0 1 8 21H4a1 1 0 0 1-1-1v-4c0-.265.105-.52.293-.707L8.086 10.5L1.293 3.707a.999.999 0 1 1 1.414-1.414m8.207 5.379l3.379-3.379a2.414 2.414 0 0 1 3.414 0l2 2a2.414 2.414 0 0 1 0 3.414l-3.379 3.379Z");
}
</style><path class="vl4v4wk7u"/>`,
		"fallback": "coolicons:pencil-off-fill",
	});
}

export default Component;
