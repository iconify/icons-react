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
		"content": `<style>.ab6-qwz2o {
  fill: currentColor;
  d: path("M11.5 7a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m.354 2.146a.5.5 0 1 0-.707.708L12.293 11H9.5a.5.5 0 0 0 0 1h2.793l-1.146 1.146a.5.5 0 1 0 .707.707l2-2a.5.5 0 0 0 0-.707zM8.336 7.003A5.49 5.49 0 0 0 6.6 13.998H3.005c-1.54 0-2.501-1.667-1.732-3l1.585-2.745a2.5 2.5 0 0 1 2.165-1.25zm-3.75-5.001a1.5 1.5 0 0 1 1.061.44l1.561 1.56h3.293c1.21.001 2.219.86 2.45 2h-1.33L11.5 6l-.121.003H5.023a3.5 3.5 0 0 0-3.03 1.75L1 9.469V4.503a2.5 2.5 0 0 1 2.5-2.501z");
}
</style><path class="ab6-qwz2o"/>`,
		"fallback": "fluent:folder-open-arrow-right-16-filled",
	});
}

export default Component;
