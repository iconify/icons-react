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
		"content": `<style>.hs-pxnbcx {
  fill: currentColor;
  d: path("M18 20H6a1 1 0 0 1-.707-.293A9.483 9.483 0 0 1 12 3.515a9.482 9.482 0 0 1 6.707 16.192A1 1 0 0 1 18 20m-2.293-4.707l-3-3a.999.999 0 1 0-1.414 1.414l3 3a.999.999 0 1 0 1.414-1.414");
}
</style><path class="hs-pxnbcx"/>`,
		"fallback": "coolicons:gauge-high-fill-sharp",
	});
}

export default Component;
