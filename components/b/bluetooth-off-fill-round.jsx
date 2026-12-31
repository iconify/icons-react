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
		"content": `<style>.bzgs8n-2h {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L16 17.414l-2.293 2.293a1.36 1.36 0 0 1-1.186.382C11.572 19.928 11 18.898 11 18v-3.586l-2.293 2.293a.999.999 0 1 1-1.414-1.414L10.586 12L1.293 2.707a.999.999 0 1 1 1.414-1.414m11 3l2 2a2.414 2.414 0 0 1 0 3.414a.999.999 0 1 1-1.414-1.414a.414.414 0 0 0 0-.586l-1.357-1.356A.999.999 0 0 1 11 6c0-.898.572-1.928 1.521-2.089a1.34 1.34 0 0 1 1.186.382M14.586 16L13 14.414v3.172Z");
}
</style><path class="bzgs8n-2h"/>`,
		"fallback": "coolicons:bluetooth-off-fill-round",
	});
}

export default Component;
