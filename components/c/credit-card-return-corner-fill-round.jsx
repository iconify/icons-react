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
		"content": `<style>.eq61igbpt {
  fill: currentColor;
  d: path("M21.901 8H2.099A5.01 5.01 0 0 1 7 4h10a5.01 5.01 0 0 1 4.901 4M22 10v1a1 1 0 0 1-1 1h-4.011a3 3 0 0 0-2.114.875l-3 3A3 3 0 0 0 11 17.988v.03q-.002.373.09.734A1 1 0 0 1 10.121 20H7a5 5 0 0 1-5-5v-5Zm-12 5v-.009A1 1 0 0 0 9 14H7a1 1 0 0 0 0 2h2a1 1 0 0 0 1-1m12 0v1a3 3 0 0 1-3 3h-2.586l1.293 1.293a.999.999 0 1 1-1.414 1.414l-3-3a1 1 0 0 1 0-1.414l3-3a.999.999 0 1 1 1.414 1.414L16.414 17H19a1 1 0 0 0 1-1v-1a1 1 0 0 1 2 0");
}
</style><path class="eq61igbpt"/>`,
		"fallback": "coolicons:credit-card-return-corner-fill-round",
	});
}

export default Component;
