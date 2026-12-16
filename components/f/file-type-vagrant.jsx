import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":32,"height":32};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.swgwjrbrn {
  fill: var(--svg-color--1868f2, #1868f2);
  d: path("M2 3.12h9.33v6.8l9.34 18.96h-9.34L2 9.92zm18.67 6.8v-6.8H30v6.8l-8.54 17.34l-4.67-9.48z");
}
</style><path class="swgwjrbrn"/>`,
		"fallback": "vscode-icons:file-type-vagrant",
	});
}

export default Component;
