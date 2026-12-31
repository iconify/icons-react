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
		"content": `<style>.lnvr1jrxi {
  fill: currentColor;
  d: path("M18 7H6V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3ZM8.913 9l-1 12H5a2.44 2.44 0 0 1-2.316-3.214L5.613 9Zm5.167 12H9.92l1-12h2.16Zm1.84-2l-.833-10h3.3l2.929 8.786A2.442 2.442 0 0 1 19 21h-2.913Z");
}
</style><path class="lnvr1jrxi"/>`,
		"fallback": "coolicons:skirt-fill",
	});
}

export default Component;
