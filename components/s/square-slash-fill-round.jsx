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
		"content": `<style>.r613f55nt {
  fill: currentColor;
  d: path("m4.968 3.554l-.726-.726A5 5 0 0 1 7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-.828 2.758ZM2 7c0-.981.286-1.94.828-2.758l16.93 16.93A5 5 0 0 1 17 22H7a5 5 0 0 1-5-5Z");
}
</style><path class="r613f55nt"/>`,
		"fallback": "coolicons:square-slash-fill-round",
	});
}

export default Component;
