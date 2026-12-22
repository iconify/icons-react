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
		"content": `<style>.hmgkbbcik {
  fill: currentColor;
  d: path("M2.293 3.707a.999.999 0 1 1 1.414-1.414l2 2a.999.999 0 1 1-1.414 1.414Zm14-1.414a.999.999 0 1 1 1.414 1.414l-2 2a.999.999 0 1 1-1.414-1.414ZM8 13.757V5a1.999 1.999 0 0 1 3.001-1.732C11.619 3.626 12 4.285 12 5v8a.5.5 0 0 0 1 0v-3a2 2 0 1 1 4 0v3a.5.5 0 0 0 1 0v-2a1.999 1.999 0 0 1 3.001-1.732c.618.358.999 1.017.999 1.732v5a6 6 0 0 1-6 6h-4c-1.039 0-1.992-.578-2.707-1.293l-6-6a2 2 0 0 1 2.828-2.828Z");
}
</style><path class="hmgkbbcik"/>`,
		"fallback": "coolicons:hand-pointer-click-fill-round",
	});
}

export default Component;
