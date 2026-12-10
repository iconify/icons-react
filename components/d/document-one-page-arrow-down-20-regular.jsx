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
		"content": `<style>.ykxc4qbli {
  fill: currentColor;
  d: path("M14.5 10a4.5 4.5 0 1 1 0 9a4.5 4.5 0 0 1 0-9M14 2a2 2 0 0 1 2 2v5.208a5.5 5.5 0 0 0-1-.185V4a1 1 0 0 0-1-1H6a1 1 0 0 0-1 1v12a1 1 0 0 0 1 1h3.602q.274.538.656 1H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm.5 10a.5.5 0 0 0-.5.5v2.793l-1.146-1.146a.5.5 0 1 0-.707.707l2.001 2.002a.5.5 0 0 0 .35.144h.005a.5.5 0 0 0 .35-.146l2-2a.5.5 0 1 0-.707-.707L15 15.293V12.5a.5.5 0 0 0-.5-.5m-5.292 1a5.5 5.5 0 0 0-.185 1H7.5a.5.5 0 0 1-.09-.992L7.5 13zm3.001-3.5a5.5 5.5 0 0 0-1.482 1H7.5a.5.5 0 0 1-.09-.992L7.5 9.5zM12.5 6a.5.5 0 0 1 .09.992L12.5 7h-5a.5.5 0 0 1-.09-.992L7.5 6z");
}
</style><path class="ykxc4qbli"/>`,
		"fallback": "fluent:document-one-page-arrow-down-20-regular",
	});
}

export default Component;
