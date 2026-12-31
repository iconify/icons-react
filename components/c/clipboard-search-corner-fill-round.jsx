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
		"content": `<style>.o1o6ywyxa {
  fill: currentColor;
  d: path("M11 2h2c1.298 0 2.451.838 2.854 2.072A5.01 5.01 0 0 1 20 9v2.239a1 1 0 0 1-1.146.989a5.834 5.834 0 0 0-6.666 5.257a5.74 5.74 0 0 0 .569 3.076a.998.998 0 0 1-.898 1.439H9a5 5 0 0 1-5-5V9a5.006 5.006 0 0 1 4.146-4.928A3.005 3.005 0 0 1 11 2m2 2h-2a1 1 0 0 0-.001 2h2.002a.999.999 0 0 0 .865-1.5A1 1 0 0 0 13 4m8.321 15.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="o1o6ywyxa"/>`,
		"fallback": "coolicons:clipboard-search-corner-fill-round",
	});
}

export default Component;
