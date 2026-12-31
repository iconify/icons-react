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
		"content": `<style>.h433icnfq {
  fill: currentColor;
  d: path("M8.707 7.293L11 9.586V6c0-.898.572-1.928 1.521-2.089a1.34 1.34 0 0 1 1.186.382l2 2a2.414 2.414 0 0 1 0 3.414L13.414 12l2.293 2.293a2.414 2.414 0 0 1 0 3.414l-2 2a1.36 1.36 0 0 1-1.186.382C11.572 19.928 11 18.898 11 18v-3.586l-2.293 2.293a.999.999 0 1 1-1.414-1.414L10.586 12L7.293 8.707a.999.999 0 1 1 1.414-1.414M13 6.414v3.172l1.293-1.293a.414.414 0 0 0 0-.586ZM3 11h3a1 1 0 0 1 0 2H3a1 1 0 0 1 0-2m15 0h3a1 1 0 0 1 0 2h-3a1 1 0 0 1 0-2m-3.707 4.707L13 14.414v3.172l1.293-1.293a.414.414 0 0 0 0-.586");
}
</style><path class="h433icnfq"/>`,
		"fallback": "coolicons:bluetooth-connected-fill-round",
	});
}

export default Component;
