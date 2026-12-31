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
		"content": `<style>.gr31lb1om {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414L16 17.414l-2.293 2.293a2 2 0 0 1-.635.424c-.69.286-1.561.163-1.932-.549A1.25 1.25 0 0 1 11 19v-4.586l-2.293 2.293a.999.999 0 1 1-1.414-1.414L10.586 12L1.293 2.707a.999.999 0 1 1 1.414-1.414M11 6V5a1.25 1.25 0 0 1 .14-.582c.371-.712 1.242-.835 1.932-.549c.237.098.453.242.635.424l2 2a2.414 2.414 0 0 1 0 3.414a.999.999 0 1 1-1.414-1.414a.414.414 0 0 0 0-.586l-1.357-1.356A.999.999 0 0 1 11 6m3.586 10L13 14.414v3.172Z");
}
</style><path class="gr31lb1om"/>`,
		"fallback": "coolicons:bluetooth-off-fill",
	});
}

export default Component;
