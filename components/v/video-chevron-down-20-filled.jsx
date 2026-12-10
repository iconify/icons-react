import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":20,"height":20};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.xg34p-ark {
  fill: currentColor;
  d: path("M4.5 11a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m2.854 3.146a.5.5 0 0 0-.708 0L4.5 16.293l-2.146-2.146a.5.5 0 1 0-.708.707l2.5 2.5a.5.5 0 0 0 .708 0l2.5-2.5a.5.5 0 0 0 0-.707M10 4a3 3 0 0 1 3 3v6a3 3 0 0 1-3 3h-.023q.022-.248.023-.5a5.5 5.5 0 0 0-8-4.9V7a3 3 0 0 1 3-3zm6.037 1.224a1.25 1.25 0 0 1 1.96 1.028v7.495a1.25 1.25 0 0 1-1.96 1.028L14 13.368v-6.74z");
}
</style><path class="xg34p-ark"/>`,
		"fallback": "fluent:video-chevron-down-20-filled",
	});
}

export default Component;
