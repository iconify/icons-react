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
		"content": `<style>.do7lvo3tx {
  fill: currentColor;
  d: path("M11.4 12a1.6 1.6 0 0 1 1.6 1.6c0 1.183-.8 2.4-3 2.4s-3-1.217-3-2.4A1.6 1.6 0 0 1 8.6 12zm3.4 0a1.2 1.2 0 0 1 1.2 1.2c0 .888-.6 1.8-2.25 1.8h-.046A3.4 3.4 0 0 0 14 13.6a2.6 2.6 0 0 0-.55-1.6zM4.586 2a1.5 1.5 0 0 1 1.06.44L7.207 4H10.5a2.5 2.5 0 0 1 2.458 2.041a2.5 2.5 0 0 1 1.896 1.627a2.24 2.24 0 0 0-1.216-.138A1.48 1.48 0 0 0 12.496 7h-.917a2.74 2.74 0 0 0-3.157 0h-2.9A2 2 0 0 0 3.79 8l-1.585 2.745a1.5 1.5 0 0 0 1.299 2.25h2.568A2.6 2.6 0 0 0 6 13.6q.001.198.025.4H3.5A2.5 2.5 0 0 1 1 11.5v-7A2.5 2.5 0 0 1 3.5 2zM10 7.5a1.75 1.75 0 1 1 0 3.5a1.75 1.75 0 0 1 0-3.5m4 1a1.25 1.25 0 1 1 0 2.5a1.25 1.25 0 0 1 0-2.5M3.5 3A1.5 1.5 0 0 0 2 4.5v4.6l.924-1.6A3 3 0 0 1 5.52 6h6.393A1.5 1.5 0 0 0 10.5 5H7a.5.5 0 0 1-.354-.146L4.94 3.146A.5.5 0 0 0 4.586 3z");
}
</style><path class="do7lvo3tx"/>`,
		"fallback": "fluent:folder-open-people-16-regular",
	});
}

export default Component;
