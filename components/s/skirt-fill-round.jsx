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
		"content": `<style>.j2a8cwv2o {
  fill: currentColor;
  d: path("M18 7H6V6a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3ZM8.913 9l-1 12H7a3.883 3.883 0 0 1-3.684-5.111L5.613 9Zm5.167 12H9.92l1-12h2.16Zm1.84-2l-.833-10h3.3l2.297 6.889A3.884 3.884 0 0 1 17 21h-.913Z");
}
</style><path class="j2a8cwv2o"/>`,
		"fallback": "coolicons:skirt-fill-round",
	});
}

export default Component;
