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
		"content": `<style>.taeaovb0a {
  fill: currentColor;
  d: path("M13.686 22H8a5 5 0 0 1-5-5v-5.185c0-1.442.622-2.813 1.708-3.763l3.999-3.5a5 5 0 0 1 6.586.001l4 3.499a4.95 4.95 0 0 1 1.298 1.783a1 1 0 0 1-1.196 1.357a5.003 5.003 0 0 0-6.005 2.858a4.8 4.8 0 0 0-.39 1.884c0 .424.048.782.208 1.178l1.406 3.517A.998.998 0 0 1 13.686 22M15 16a3 3 0 1 1 3 3a1 1 0 0 1 0-2a1.001 1.001 0 0 0 .707-1.707a1 1 0 0 0-1.094-.215A.99.99 0 0 0 17 16a1 1 0 0 1-2 0m3 4h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="taeaovb0a"/>`,
		"fallback": "coolicons:house-help-corner-fill-round",
	});
}

export default Component;
