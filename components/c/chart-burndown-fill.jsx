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
		"content": `<style>.mye3vujbr {
  fill: currentColor;
  d: path("M4 4v14a1 1 0 0 0 1 1h14.382l-2.724-5.447a1 1 0 0 0-.894-.553h-.632a3 3 0 0 1-2.572-1.457l-1.835-3.057A1 1 0 0 0 9.868 8H7a1 1 0 0 1 0-2h2.868a3 3 0 0 1 2.572 1.457l1.835 3.057a1 1 0 0 0 .857.486h.632a3 3 0 0 1 2.683 1.658l3.447 6.895A1 1 0 0 1 21 21H5a3 3 0 0 1-3-3V4a1 1 0 0 1 2 0");
}
</style><path class="mye3vujbr"/>`,
		"fallback": "coolicons:chart-burndown-fill",
	});
}

export default Component;
