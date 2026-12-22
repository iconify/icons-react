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
		"content": `<style>.zhwvnzcdu {
  fill: currentColor;
  d: path("M4.106 5.552C4.649 4.468 5.659 3.001 7 3h10c1.341.001 2.351 1.468 2.894 2.552l1 2v.001c.07.139.106.292.106.447v3.127a1 1 0 0 1-2 0V9H5v9a1 1 0 0 0 1 1h5.127a1 1 0 0 1 0 2H6a3 3 0 0 1-3-3V8c0-.155.036-.308.106-.447l1-2Zm16.187 13.155L19 17.414V21a1 1 0 0 1-2 0v-3.586l-1.293 1.293a.999.999 0 1 1-1.414-1.414l3-3a1 1 0 0 1 1.414 0l3 3a.999.999 0 1 1-1.414 1.414");
}
</style><path class="zhwvnzcdu"/>`,
		"fallback": "coolicons:package-upload-corner-fill",
	});
}

export default Component;
