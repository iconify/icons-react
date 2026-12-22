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
		"content": `<style>.y-c8izvhx {
  fill: currentColor;
  d: path("M2 16V8a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v3.471a1 1 0 0 1-2 0V9H4v7a3 3 0 0 0 3 3h4.245a1 1 0 0 1 0 2H7a5 5 0 0 1-5-5m19.321 3.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-2.028-.614a1.829 1.829 0 1 0-2.587-2.586a1.829 1.829 0 0 0 2.587 2.586");
}
</style><path class="y-c8izvhx"/>`,
		"fallback": "coolicons:window-search-corner-fill-round",
	});
}

export default Component;
