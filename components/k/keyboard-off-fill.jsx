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
		"content": `<style>.ts53tccqh {
  fill: currentColor;
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414L17.586 20H5a3 3 0 0 1-3-3V7c0-.696.239-1.367.681-1.904L1.293 3.707a.999.999 0 1 1 1.414-1.414M21.65 18.407L7.243 4H19a3 3 0 0 1 3 3v10c0 .49-.12.974-.35 1.407M15 8a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Zm3.01 0H18a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m-12 3H6a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M18 11a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2ZM8 14a1 1 0 0 0 0 2h5.586l-2-2Z");
}
</style><path class="ts53tccqh"/>`,
		"fallback": "coolicons:keyboard-off-fill",
	});
}

export default Component;
