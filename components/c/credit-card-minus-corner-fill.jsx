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
		"content": `<style>.m1t2buhuk {
  fill: currentColor;
  d: path("M22 7v1H2V7a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3M2 10h20v3a1 1 0 0 1-1 1h-6a2.996 2.996 0 0 0-3.005 2.999a2.96 2.96 0 0 0 .401 1.502A1 1 0 0 1 11.529 20H5a3 3 0 0 1-3-3Zm5 4a1 1 0 0 0 0 2h2a1 1 0 0 0 0-2Zm8 2h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="m1t2buhuk"/>`,
		"fallback": "coolicons:credit-card-minus-corner-fill",
	});
}

export default Component;
