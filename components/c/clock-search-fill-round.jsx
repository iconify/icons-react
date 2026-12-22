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
		"content": `<style>.f403j27xz {
  fill: currentColor;
  d: path("M18.855 12.227a5.838 5.838 0 0 0-6.628 6.628a1 1 0 0 1-.96 1.145a9.002 9.002 0 1 1 .713-17.947A9.007 9.007 0 0 1 20 11.267a1 1 0 0 1-1.145.96M14 10h-2V7a1 1 0 0 0-2 0v4a1 1 0 0 0 1 1h3a1 1 0 0 0 0-2m7.321 9.907l1.386 1.386a.999.999 0 1 1-1.414 1.414l-1.386-1.386a3.83 3.83 0 1 1 1.414-1.414m-1.626-1.218a1.83 1.83 0 1 0-3.39-1.376a1.83 1.83 0 0 0 3.39 1.376");
}
</style><path class="f403j27xz"/>`,
		"fallback": "coolicons:clock-search-fill-round",
	});
}

export default Component;
