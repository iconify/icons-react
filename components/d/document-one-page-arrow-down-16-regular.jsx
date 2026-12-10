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
		"content": `<style>.bxj9e5b3t {
  fill: currentColor;
  d: path("M10.5 7a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9m.5-6a2 2 0 0 1 2 2v3.6a5.5 5.5 0 0 0-1-.392V3a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h.602q.274.538.656 1H5a2 2 0 0 1-2-2V3a2 2 0 0 1 2-2zm-.5 8a.5.5 0 0 0-.5.5v2.793l-1.146-1.146a.5.5 0 1 0-.708.707l2.002 2.002a.5.5 0 0 0 .35.144h.005a.5.5 0 0 0 .35-.146l2-2a.5.5 0 1 0-.707-.707L11 12.293V9.5a.5.5 0 0 0-.5-.5m-1-5a.5.5 0 0 1 .09.992L9.5 5h-3a.5.5 0 0 1-.09-.992L6.5 4z");
}
</style><path class="bxj9e5b3t"/>`,
		"fallback": "fluent:document-one-page-arrow-down-16-regular",
	});
}

export default Component;
