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
		"content": `<style>.gipkpbc4o {
  fill: currentColor;
  d: path("M11.5 1A2.5 2.5 0 0 1 14 3.5v9a2.5 2.5 0 0 1-2.5 2.5h-5a2.5 2.5 0 0 1-2.45-2H6.5A2.5 2.5 0 0 0 9 10.5v-4A2.5 2.5 0 0 0 6.5 4H4v-.5A2.5 2.5 0 0 1 6.5 1zM8 10.5A1.5 1.5 0 0 1 6.5 12h-4A1.5 1.5 0 0 1 1 10.5V8h7zM6.5 5A1.5 1.5 0 0 1 8 6.5V7H1v-.5A1.5 1.5 0 0 1 2.5 5z");
}
</style><path class="gipkpbc4o"/>`,
		"fallback": "fluent:window-rectangle-portrait-16-filled",
	});
}

export default Component;
