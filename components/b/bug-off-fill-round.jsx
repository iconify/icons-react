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
		"content": `<style>.fgbh0m0vs {
  fill: currentColor;
  d: path("m3.707 1.293l19 19a.999.999 0 1 1-1.414 1.414l-4.767-4.767A5.98 5.98 0 0 1 13 18.918v-5.504l-2-2v7.504a6 6 0 0 1-3.031-1.473l-2.262 2.262a.999.999 0 1 1-1.414-1.414l2.431-2.432A6 6 0 0 1 6.082 14H3a1 1 0 0 1 0-2h3v-.586L3.293 8.707a.999.999 0 1 1 1.414-1.414l1.318 1.318q.04-.314.146-.611h1.415L2.293 2.707a.999.999 0 1 1 1.414-1.414m5.588 2.76A4 4 0 0 1 15.874 6h-4.631Zm8.68 4.558l1.318-1.318a.999.999 0 1 1 1.414 1.414L18 11.414v1.343L13.243 8h4.586q.105.297.146.611");
}
</style><path class="fgbh0m0vs"/>`,
		"fallback": "coolicons:bug-off-fill-round",
	});
}

export default Component;
