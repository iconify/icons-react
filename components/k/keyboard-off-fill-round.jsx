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
		"content": `<style>.o8tvysbna {
  fill: currentColor;
  d: path("m2.707 2.293l19 19a.999.999 0 1 1-1.414 1.414l-2.737-2.737Q17.279 20 17 20H7a5 5 0 0 1-5-5V9c0-1.228.445-2.406 1.263-3.323l-1.97-1.97a.999.999 0 1 1 1.414-1.414M21.103 17.86L7.243 4H17a5 5 0 0 1 5 5v6a5 5 0 0 1-.897 2.86M15 8a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2Zm3.01 0H18a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2m-12 3H6a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2M18 11a1 1 0 0 0 0 2h.01a1 1 0 0 0 0-2ZM8 14a1 1 0 0 0 0 2h5.586l-2-2Z");
}
</style><path class="o8tvysbna"/>`,
		"fallback": "coolicons:keyboard-off-fill-round",
	});
}

export default Component;
