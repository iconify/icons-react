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
		"content": `<style>.djl6awbhq {
  fill: currentColor;
  d: path("M4.5 11a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M11 1.999a.5.5 0 0 1 .5.5v15a.5.5 0 0 1-1 0v-15a.5.5 0 0 1 .5-.5M7.354 14.146a.5.5 0 0 0-.708 0L4.5 16.293l-2.146-2.146a.5.5 0 1 0-.708.707l2.5 2.5a.5.5 0 0 0 .708 0l2.5-2.5a.5.5 0 0 0 0-.707M14.5 5a.5.5 0 0 1 .5.5v9a.5.5 0 0 1-1 0v-9a.5.5 0 0 1 .5-.5m3 3a.5.5 0 0 1 .5.5v3a.5.5 0 0 1-1 0v-3a.5.5 0 0 1 .5-.5m-10-3a.5.5 0 0 1 .5.5v5.757a5.5 5.5 0 0 0-1-.656V5.499a.5.5 0 0 1 .5-.5m-3 3a.5.5 0 0 1 .5.5v1.524a5.6 5.6 0 0 0-1 0V8.499a.5.5 0 0 1 .5-.5");
}
</style><path class="djl6awbhq"/>`,
		"fallback": "fluent:device-eq-chevron-down-20-regular",
	});
}

export default Component;
