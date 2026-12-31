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
		"content": `<style>.ei30mrbdw {
  fill: currentColor;
  d: path("M2.099 18H5a1 1 0 0 0 0-2H2v-2h5a1 1 0 0 0 0-2H2v-2h3a1 1 0 0 0 0-2H2V4a1.827 1.827 0 0 1 3.121-1.293l16.172 16.172A1.827 1.827 0 0 1 20 22H7a5.01 5.01 0 0 1-4.901-4");
}
</style><path class="ei30mrbdw"/>`,
		"fallback": "coolicons:ruler-triangle-fill-round",
	});
}

export default Component;
