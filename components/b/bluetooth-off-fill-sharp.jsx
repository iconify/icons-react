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
		"content": `<style>.bo9qh2b2o {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L16 17.414l-3.293 3.293A1 1 0 0 1 11 20v-5.586l-2.293 2.293a.999.999 0 1 1-1.414-1.414L10.586 12L1.293 2.707a.999.999 0 1 1 1.414-1.414M11 6V4a1.002 1.002 0 0 1 1.707-.707l4 4a1 1 0 0 1 0 1.414l-1 1a.999.999 0 1 1-1.414-1.414L14.586 8l-1.65-1.649A.999.999 0 0 1 11 6m3.586 10L13 14.414v3.172Z");
}
</style><path class="bo9qh2b2o"/>`,
		"fallback": "coolicons:bluetooth-off-fill-sharp",
	});
}

export default Component;
