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
		"content": `<style>.a5gx3nb1e {
  fill: currentColor;
  d: path("M2 6c0-1.064.418-2.078 1.172-2.828A3.98 3.98 0 0 1 6 2a1 1 0 0 1 0 2c-.533 0-1.039.207-1.414.586A1.98 1.98 0 0 0 4 6a1 1 0 0 1-2 0m13-4h3a4 4 0 0 1 4 4v3a4 4 0 0 1-4 4h-3a4 4 0 0 1-4-4V6a4 4 0 0 1 4-4m-5 13v4a1 1 0 0 1-2 0v-1.586l-4.293 4.293a.999.999 0 1 1-1.414-1.414L6.586 16H5a1 1 0 0 1 0-2h4a1 1 0 0 1 1 1m12 3a3.98 3.98 0 0 1-1.172 2.828A3.98 3.98 0 0 1 18 22a1 1 0 0 1 0-2c.533 0 1.039-.207 1.414-.586c.377-.377.588-.881.586-1.414a1 1 0 0 1 2 0");
}
</style><path class="a5gx3nb1e"/>`,
		"fallback": "coolicons:square-dashed-square-top-right-arrow-up-right-fill-round",
	});
}

export default Component;
