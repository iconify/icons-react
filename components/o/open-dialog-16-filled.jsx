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
		"content": `<style>.stuusnb7a {
  fill: currentColor;
  d: path("M6.22 6.22a.75.75 0 0 1 1.06 0l5.22 5.22V8.75a.75.75 0 0 1 1.5 0v4.5a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1 0-1.5h2.69L6.22 7.28a.75.75 0 0 1 0-1.06M12.25 2a.75.75 0 0 1 0 1.5h-7.5c-.69 0-1.25.56-1.25 1.25v7.5a.75.75 0 0 1-1.5 0v-7.5A2.75 2.75 0 0 1 4.75 2z");
}
</style><path class="stuusnb7a"/>`,
		"fallback": "fluent:open-dialog-16-filled",
	});
}

export default Component;
