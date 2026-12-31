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
		"content": `<style>.em_xjobyx {
  fill: currentColor;
  d: path("m4.482 3.068l-.775-.776A3 3 0 0 1 5 2h14a3 3 0 0 1 3 3v14c0 .448-.099.889-.292 1.293ZM18.586 20l1.707 1.708A3 3 0 0 1 19 22H5a3 3 0 0 1-3-3V5c0-.448.099-.889.292-1.293Z");
}
</style><path class="em_xjobyx"/>`,
		"fallback": "coolicons:square-slash-fill",
	});
}

export default Component;
