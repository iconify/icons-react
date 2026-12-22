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
		"content": `<style>.l53ybobuo {
  fill: currentColor;
  d: path("M4.393 5.054a5.001 5.001 0 1 1 9.213 3.893a5.001 5.001 0 0 1-9.213-3.893M13 21v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1m-2-3v3a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1a6.9 6.9 0 0 1 .782-3.216a6.9 6.9 0 0 1 2.173-2.497a6.9 6.9 0 0 1 3.083-1.219a6.9 6.9 0 0 1 3.295.332a1 1 0 0 1 .417 1.605A3 3 0 0 0 11 18");
}
</style><path class="l53ybobuo"/>`,
		"fallback": "coolicons:user-edit-corner-fill-sharp",
	});
}

export default Component;
