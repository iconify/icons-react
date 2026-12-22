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
		"content": `<style>.vwrn1eb3h {
  fill: currentColor;
  d: path("m2.707 1.293l20 20a.999.999 0 1 1-1.414 1.414l-2.319-2.319Q19 20.694 19 21a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .551-2.725A6.9 6.9 0 0 1 7.05 16.05a6.96 6.96 0 0 1 5.562-2.024l-2.329-2.329a5.02 5.02 0 0 1-2.98-2.98l-6.01-6.01a.999.999 0 1 1 1.414-1.414m5.399 2.57a5 5 0 1 1 7.031 7.031Z");
}
</style><path class="vwrn1eb3h"/>`,
		"fallback": "coolicons:user-off-fill-round",
	});
}

export default Component;
