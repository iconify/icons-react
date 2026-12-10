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
		"content": `<style>.u7_hlnjxu {
  fill: currentColor;
  d: path("M2 11.5a1 1 0 1 1 0 2a1 1 0 0 1 0-2m12.5.5a.5.5 0 0 1 0 1h-9a.5.5 0 0 1 0-1zm-2.354-9.353a.5.5 0 1 1 .707.707l-6.5 6.5a.5.5 0 0 1-.707 0l-2.5-2.5a.5.5 0 1 1 .708-.707L6 8.793z");
}
</style><path class="u7_hlnjxu"/>`,
		"fallback": "fluent:checkmark-text-bullet-16-regular",
	});
}

export default Component;
