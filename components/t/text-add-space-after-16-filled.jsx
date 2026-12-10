import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.b0nnlkbje {
  fill: currentColor;
  d: path("M8 10a.75.75 0 0 1 .564.256l1.75 2a.75.75 0 0 1-1.128.988L8 11.89l-1.186 1.355a.75.75 0 0 1-1.128-.988l1.75-2l.056-.058A.75.75 0 0 1 8 10m5.25-3.5a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1 0-1.5zm0-4a.75.75 0 0 1 0 1.5H2.75a.75.75 0 0 1 0-1.5z");
}
</style><path class="b0nnlkbje"/>`,
		"fallback": "fluent:text-add-space-after-16-filled",
	});
}

export default Component;
