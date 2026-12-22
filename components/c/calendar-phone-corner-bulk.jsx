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
		"content": `<style>.bq-jfwboo {
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M18 4a3 3 0 0 1 3 3v1.975a.9.9 0 0 0-.045-.272A.3.3 0 0 0 20.7 9a.7.7 0 0 1-.7.7h-4.663a.3.3 0 0 0-.3.3h-1.148a3.88 3.88 0 0 0-2.753 1.134A3.87 3.87 0 0 0 10 13.93a10 10 0 0 0 .467 3.024a10 10 0 0 0 1.352 2.735a1 1 0 0 1 .181.573V21a1 1 0 0 1-1 1H6a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z");
}

.cuyn6tgcc {
  fill: currentColor;
}

.nr3klacgr {
  d: path("M9 3v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0m8 0v2a1 1 0 0 1-2 0V3a1 1 0 0 1 2 0M4 8h16a1 1 0 0 1 0 2H4a1 1 0 0 1 0-2m9.889 4h1.333c.765 0 1.581.357 1.838 1.128l.444 1.334c.239.716-.195 1.42-.686 1.912l-.182.182l.808.808l.182-.182c.492-.491 1.196-.925 1.912-.686l1.334.444c.771.257 1.128 1.073 1.128 1.838v1.333A1.89 1.89 0 0 1 20.111 22a8 8 0 0 1-3.157-.638a8 8 0 0 1-2.578-1.738a8 8 0 0 1-1.738-2.578A8 8 0 0 1 12 13.889A1.89 1.89 0 0 1 13.889 12");
}
</style><g class="cuyn6tgcc"><path class="bq-jfwboo"/><path class="nr3klacgr"/></g>`,
		"fallback": "coolicons:calendar-phone-corner-bulk",
	});
}

export default Component;
