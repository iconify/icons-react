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
		"content": `<style>.r3sqh8x_c {
  fill: currentColor;
  d: path("M15.397 13.504a1 1 0 0 0-.362.08l-1.84.783c-.171.073-.347.067-.488-.074l-2-2a3.83 3.83 0 0 0-5.414 0L2 15.586V7a5 5 0 0 1 5-5h10a5 5 0 0 1 5 5v5.347a.999.999 0 0 1-1.749.662a3.007 3.007 0 0 0-4.854.495m-4.239-6.283a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m2.751 9.043a.945.945 0 0 1 1.067.736c.002.013.01.025.024.025V21a1 1 0 0 1-1 1H7a5.01 5.01 0 0 1-4.846-3.763a1 1 0 0 0 .139-.116l4.414-4.414a1.83 1.83 0 0 1 2.586 0l2 2a2.4 2.4 0 0 0 2.589.541c.004.011.016.017.027.016M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="r3sqh8x_c"/>`,
		"fallback": "coolicons:image-warning-corner-fill-round",
	});
}

export default Component;
