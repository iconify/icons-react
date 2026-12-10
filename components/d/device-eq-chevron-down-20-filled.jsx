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
		"content": `<style>.ych1lwhxz {
  fill: currentColor;
  d: path("M4.5 11a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M11 1.999a.75.75 0 0 1 .75.75v14.5a.75.75 0 0 1-1.5 0v-14.5a.75.75 0 0 1 .75-.75M7.354 14.146a.5.5 0 0 0-.708 0L4.5 16.293l-2.146-2.146a.5.5 0 1 0-.708.707l2.5 2.5a.5.5 0 0 0 .708 0l2.5-2.5a.5.5 0 0 0 0-.707M14.75 5a.75.75 0 0 1 .75.75v8.5a.75.75 0 0 1-1.5 0v-8.5a.75.75 0 0 1 .75-.75m3.5 3a.75.75 0 0 1 .75.75v2.5a.75.75 0 0 1-1.5 0v-2.5a.75.75 0 0 1 .75-.75m-11-3a.75.75 0 0 1 .75.75v5.507a5.5 5.5 0 0 0-1.5-.88V5.749a.75.75 0 0 1 .75-.75m-3.5 3a.75.75 0 0 1 .75.75v1.25a5.5 5.5 0 0 0-1.5.208V8.749a.75.75 0 0 1 .75-.75");
}
</style><path class="ych1lwhxz"/>`,
		"fallback": "fluent:device-eq-chevron-down-20-filled",
	});
}

export default Component;
