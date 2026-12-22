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
		"content": `<style>.q4t8gzbyb {
  fill: currentColor;
  d: path("M19 3a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V6a3 3 0 0 1 3-3ZM8 7a1 1 0 1 0-2 0a1 1 0 0 0 2 0m3 11v2a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3v-2a3 3 0 0 1 3-3h7.336a1.002 1.002 0 0 1 .707 1.707l-1.168 1.168A3 3 0 0 0 11 18m2 3v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1m-6-3a1 1 0 1 0 0-2a1 1 0 0 0 0 2");
}
</style><path class="q4t8gzbyb"/>`,
		"fallback": "coolicons:server-edit-corner-fill",
	});
}

export default Component;
