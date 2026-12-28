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
		"content": `<style>.wu1mbqrgk {
  fill: var(--svg-color--ff4438, #ff4438);
  d: path("M28.5 17.34c-1.94 2.44-4.03 5.23-8.22 5.23c-3.73 0-5.13-3.3-5.22-5.98a5.1 5.1 0 0 0 4.91 3.07c4.8-.15 8.1-4.5 8.1-8.44c0-4.73-3.53-8.14-9.65-8.14c-4.37 0-9.8 1.67-13.36 4.3c-.04 2.71 1.47 6.24 2.01 5.85c3.1-2.22 5.54-3.65 7.92-4.37C11.47 12.78 3.03 21.9 2 23.5c.12 1.47 1.94 5.42 2.83 5.42q.38-.01.77-.43a117 117 0 0 0 6.47-7.89c.26 3.62 2.04 8.05 7.01 8.05c4.46 0 8.87-3.22 10.89-10.46c.23-.9-.85-1.59-1.47-.85m-5.08-5.85c0 2.28-2.25 3.4-4.3 3.4c-1.1 0-1.94-.28-2.6-.66q1.81-2.76 3.74-5.8c2.3.4 3.16 1.67 3.16 3.06");
}
</style><path class="wu1mbqrgk"/>`,
		"fallback": "vscode-icons:file-type-redis",
	});
}

export default Component;
