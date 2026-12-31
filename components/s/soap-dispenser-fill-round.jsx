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
		"content": `<style>.wazksgb_q {
  fill: currentColor;
  d: path("M13 2a3 3 0 0 1 3 3a1 1 0 0 1-2 0a.997.997 0 0 0-1-1v2a2 2 0 0 1 2 2v.126A4.01 4.01 0 0 1 18 12v6a4 4 0 0 1-4 4h-4a4 4 0 0 1-4-4v-6a4.006 4.006 0 0 1 3-3.874V8a2 2 0 0 1 2-2V4H9a1 1 0 0 1 0-2Z");
}
</style><path class="wazksgb_q"/>`,
		"fallback": "coolicons:soap-dispenser-fill-round",
	});
}

export default Component;
