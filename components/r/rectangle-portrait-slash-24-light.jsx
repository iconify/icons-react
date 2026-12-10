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
		"content": `<style>.c0hrc2nug {
  fill: currentColor;
  d: path("M16.75 2A3.25 3.25 0 0 1 20 5.25v13.5A3.25 3.25 0 0 1 16.75 22h-9.5A3.25 3.25 0 0 1 4 18.75V5.25A3.25 3.25 0 0 1 7.25 2zM6.025 20.636c.353.23.773.364 1.225.364h9.5A2.25 2.25 0 0 0 19 18.75V5.25c0-.424-.12-.82-.323-1.158zM7.25 3A2.25 2.25 0 0 0 5 5.25v13.5c0 .424.119.819.322 1.157L17.974 3.363A2.24 2.24 0 0 0 16.75 3z");
}
</style><path class="c0hrc2nug"/>`,
		"fallback": "fluent:rectangle-portrait-slash-24-light",
	});
}

export default Component;
