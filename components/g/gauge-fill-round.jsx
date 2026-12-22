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
		"content": `<style>.q83mdpbgn {
  fill: currentColor;
  d: path("M18 20H6a1 1 0 0 1-.707-.293A9.483 9.483 0 0 1 12 3.515a9.482 9.482 0 0 1 6.707 16.192A1 1 0 0 1 18 20M14.293 9.293l-3 3a.999.999 0 1 0 1.414 1.414l3-3a.999.999 0 1 0-1.414-1.414");
}
</style><path class="q83mdpbgn"/>`,
		"fallback": "coolicons:gauge-fill-round",
	});
}

export default Component;
