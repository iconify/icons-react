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
		"content": `<style>.rg-ems64x {
  fill: currentColor;
  d: path("M9 3v1h6V3a1 1 0 0 1 2 0v1h1a3 3 0 0 1 3 3v1H3V7a3 3 0 0 1 3-3h1V3a1 1 0 0 1 2 0m1.209 7q.001.02.02.024c.288.06.532.251.659.517a.94.94 0 0 1-.008.837a.023.023 0 0 0 .006.03A3.87 3.87 0 0 0 10 13.93c0 2.061.636 4.072 1.819 5.759a1 1 0 0 1 .181.573V21a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3v-9Zm3.68 2h1.333c.765 0 1.581.357 1.838 1.128l.444 1.334c.239.716-.195 1.42-.686 1.912l-.182.182l.808.808l.182-.182c.492-.491 1.196-.925 1.912-.686l1.334.444c.771.257 1.128 1.073 1.128 1.838v1.333A1.89 1.89 0 0 1 20.111 22a8 8 0 0 1-3.157-.638a8 8 0 0 1-2.578-1.738a8 8 0 0 1-1.738-2.578A8 8 0 0 1 12 13.889A1.89 1.89 0 0 1 13.889 12");
}
</style><path class="rg-ems64x"/>`,
		"fallback": "coolicons:calendar-phone-corner-fill",
	});
}

export default Component;
