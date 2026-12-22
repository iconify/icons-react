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
		"content": `<style>.t-owhbqck {
  fill: currentColor;
  d: path("M15.397 13.504a1 1 0 0 0-.362.08l-1.84.783c-.171.073-.347.067-.488-.074l-3-3a2.415 2.415 0 0 0-3.414 0L2 15.586V5a3 3 0 0 1 3-3h14a3 3 0 0 1 3 3v7.347a.999.999 0 0 1-1.749.662a3.007 3.007 0 0 0-4.854.495m-4.239-6.283a2 2 0 1 0 3.684 1.558a2 2 0 0 0-3.684-1.558m2.751 9.043a.945.945 0 0 1 1.067.736c.002.013.01.025.024.025V21a1 1 0 0 1-1 1H5a3 3 0 0 1-3-3v-.676a1 1 0 0 0 .293-.203l5.414-5.414a.415.415 0 0 1 .586 0l3 3a2.4 2.4 0 0 0 2.589.541c.004.011.016.017.027.016M19 15v3a1 1 0 0 1-2 0v-3a1 1 0 0 1 2 0m-1 5h.01a1 1 0 0 1 0 2H18a1 1 0 0 1 0-2");
}
</style><path class="t-owhbqck"/>`,
		"fallback": "coolicons:image-warning-corner-fill",
	});
}

export default Component;
