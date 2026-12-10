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
		"content": `<style>.vmt-9ac_i {
  fill: currentColor;
  d: path("M17.5 12a5.5 5.5 0 1 1 0 11a5.5 5.5 0 0 1 0-11m.25-10A2.25 2.25 0 0 1 20 4.25v7.248a6.5 6.5 0 0 0-1.5-.422V4.25a.75.75 0 0 0-.75-.75H6.25a.75.75 0 0 0-.75.75v15.5c0 .414.336.75.75.75h5.483a6.5 6.5 0 0 0 1.079 1.5H6.25A2.25 2.25 0 0 1 4 19.75V4.25A2.25 2.25 0 0 1 6.25 2zm-.25 12a.5.5 0 0 0-.5.5v4.793l-1.646-1.646a.5.5 0 1 0-.707.707l2.5 2.5a.5.5 0 0 0 .707 0l2.5-2.5a.5.5 0 1 0-.707-.707L18 19.293V14.5a.5.5 0 0 0-.5-.5m-6.185 1.5q-.234.718-.294 1.5H7.75a.75.75 0 0 1 0-1.5zM16.25 11q.166.002.31.068a6.47 6.47 0 0 0-3.212 1.432H7.75a.75.75 0 0 1 0-1.5zm0-4.5a.75.75 0 0 1 0 1.5h-8.5a.75.75 0 0 1 0-1.5z");
}
</style><path class="vmt-9ac_i"/>`,
		"fallback": "fluent:document-one-page-arrow-down-24-regular",
	});
}

export default Component;
