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
		"content": `<style>.f0wia1bgd {
  fill: currentColor;
  d: path("M11.4 12a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4A1.6 1.6 0 0 1 8.6 12zm3.4 0a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 14 13.6a2.6 2.6 0 0 0-.55-1.6zM8.418 7.003a2.745 2.745 0 0 0-.469 4.079A2.6 2.6 0 0 0 6 13.6q.001.197.025.398h-3.02c-1.54 0-2.501-1.667-1.732-3l1.584-2.745a2.5 2.5 0 0 1 2.166-1.25zM10 7.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5M4.587 2.003a1.5 1.5 0 0 1 1.06.438l1.561 1.562h3.293a2.5 2.5 0 0 1 2.45 2H5.023a3.5 3.5 0 0 0-3.03 1.75L1 9.469V4.503a2.5 2.5 0 0 1 2.5-2.5zm8.41 5c.538 0 1.006.204 1.354.526a2.24 2.24 0 0 0-1.86.553a2.76 2.76 0 0 0-.908-1.08z");
}
</style><path class="f0wia1bgd"/>`,
		"fallback": "fluent:folder-open-people-16-filled",
	});
}

export default Component;
