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
		"content": `<style>.aiuvfcc3p {
  fill: var(--svg-color--3cafce, #3cafce);
  d: path("M29.88 23.87a4.97 4.97 0 1 1-9.07-2.8l-2.64-2.5a4 4 0 0 1-6.07-1.44L8.96 18.5a3.45 3.45 0 1 1-.45-1.09l3.27-1.2a4.03 4.03 0 0 1 3.95-4.9a4 4 0 0 1 1.23.21L18.6 8.4a2.8 2.8 0 1 1 .8.3L18 12.02a4 4 0 0 1 .96 5.72l2.82 2.28a4.94 4.94 0 0 1 8.09 3.84");
}
</style><path class="aiuvfcc3p"/>`,
		"fallback": "vscode-icons:file-type-moleculer",
	});
}

export default Component;
