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
		"content": `<style>.tttv39b-n {
  fill: currentColor;
  d: path("M2 18h3a1 1 0 0 0 0-2H2v-2h5a1 1 0 0 0 0-2H2v-2h3a1 1 0 0 0 0-2H2V3a1.416 1.416 0 0 1 2.414-1L22 19.586A1.416 1.416 0 0 1 21 22H5a3 3 0 0 1-3-3Z");
}
</style><path class="tttv39b-n"/>`,
		"fallback": "coolicons:ruler-triangle-fill",
	});
}

export default Component;
