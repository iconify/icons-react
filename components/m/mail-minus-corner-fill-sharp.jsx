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
		"content": `<style>.kbesl842b {
  fill: currentColor;
  d: path("M3.414 4h17.172l-6 6H9.414ZM4 7.414l4.293 4.293A1 1 0 0 0 9 12h6a1 1 0 0 0 .707-.293L22 5.414V13a1 1 0 0 1-1 1h-6a2.996 2.996 0 0 0-3.005 2.999a2.96 2.96 0 0 0 .401 1.502A1 1 0 0 1 11.529 20H3a1 1 0 0 1-1-1V5.414ZM15 16h6a1 1 0 0 1 0 2h-6a1 1 0 0 1 0-2");
}
</style><path class="kbesl842b"/>`,
		"fallback": "coolicons:mail-minus-corner-fill-sharp",
	});
}

export default Component;
