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
		"content": `<style>.i0z-3t51n {
  fill: currentColor;
  d: path("M11 18v3a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h3V3a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v1h3a1 1 0 0 1 1 1v5.121a1 1 0 0 1-1.249.969a2.96 2.96 0 0 0-1.542.011a2.97 2.97 0 0 0-1.334.774l-4 4A3 3 0 0 0 11 18M10 6h4V4h-4Zm3 15v-3c0-.265.105-.52.293-.707l4-4a1 1 0 0 1 1.414 0l3 3a1 1 0 0 1 0 1.414l-4 4A1 1 0 0 1 17 22h-3a1 1 0 0 1-1-1");
}
</style><path class="i0z-3t51n"/>`,
		"fallback": "coolicons:clipboard-edit-corner-fill-sharp",
	});
}

export default Component;
