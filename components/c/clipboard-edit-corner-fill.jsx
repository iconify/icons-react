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
		"content": `<style>.gibnz0b6u {
  fill: currentColor;
  d: path("M11 18v3a1 1 0 0 1-1 1H7a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3h1a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2h1a3 3 0 0 1 3 3v3.121a1 1 0 0 1-1.249.969a2.96 2.96 0 0 0-1.542.011a2.97 2.97 0 0 0-1.334.774l-4 4A3 3 0 0 0 11 18m3-12V4h-4v2Zm-1 15v-3c0-.265.105-.52.293-.707L16.586 14a2 2 0 0 1 2.828 0L21 15.586a2 2 0 0 1 0 2.828l-3.293 3.293A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="gibnz0b6u"/>`,
		"fallback": "coolicons:clipboard-edit-corner-fill",
	});
}

export default Component;
