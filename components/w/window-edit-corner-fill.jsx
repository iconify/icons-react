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
		"content": `<style>.u-tqcmb1i {
  fill: currentColor;
  d: path("M2 6a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v4.535a1 1 0 0 1-2 0V9H4v9a1 1 0 0 0 1 1h5a1 1 0 0 1 0 2H5a3 3 0 0 1-3-3Zm11 15v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="u-tqcmb1i"/>`,
		"fallback": "coolicons:window-edit-corner-fill",
	});
}

export default Component;
