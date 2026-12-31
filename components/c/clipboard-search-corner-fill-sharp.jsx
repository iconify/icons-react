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
		"content": `<style>.s7btpx34t {
  fill: currentColor;
  d: path("M9 2h6a1 1 0 0 1 1 1v1h3a1 1 0 0 1 1 1v6.239a1 1 0 0 1-1.146.989a5.834 5.834 0 0 0-6.666 5.257a5.74 5.74 0 0 0 .569 3.076a.998.998 0 0 1-.898 1.439H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V3a1 1 0 0 1 1-1m5 4V4h-4v2Zm7.321 13.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="s7btpx34t"/>`,
		"fallback": "coolicons:clipboard-search-corner-fill-sharp",
	});
}

export default Component;
