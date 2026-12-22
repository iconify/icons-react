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
		"content": `<style>.onl56mbts {
  fill: currentColor;
  d: path("M3.414 4h17.172l-6 6H9.414Zm12.293 7.707L22 5.414v6.933a1 1 0 0 1-1.75.661a3.006 3.006 0 0 0-3.874-.531A3 3 0 0 0 15 14.99V19a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V5.414l6.293 6.293A1 1 0 0 0 9 12h6a1 1 0 0 0 .707-.293M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="onl56mbts"/>`,
		"fallback": "coolicons:mail-warning-corner-fill-sharp",
	});
}

export default Component;
