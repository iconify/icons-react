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
		"content": `<style>.kcxr9tbvf {
  fill: currentColor;
  d: path("M5 2h3a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3H5a3 3 0 0 1-3-3V5a3 3 0 0 1 3-3m9 5a3 3 0 0 1 3 3a1 1 0 0 1-2 0a1 1 0 0 0-.293-.707A1 1 0 0 0 14 9a1 1 0 0 1 0-2m-4 10a3 3 0 0 1-3-3a1 1 0 0 1 2 0a1 1 0 0 0 .293.707A1 1 0 0 0 10 15a1 1 0 0 1 0 2m6-4h3a3 3 0 0 1 3 3v3a3 3 0 0 1-3 3h-3a3 3 0 0 1-3-3v-3a3 3 0 0 1 3-3");
}
</style><path class="kcxr9tbvf"/>`,
		"fallback": "coolicons:send-to-back-fill-round",
	});
}

export default Component;
