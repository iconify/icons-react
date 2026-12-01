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
		"content": `<style>.j4-y24b_c {
  fill: var(--svg-color--388bba, #388bba);
  d: path("M29.81 16.05A13.84 13.84 0 0 1 3.34 21.7a9.88 9.88 0 0 0 18.37-7.17a5 5 0 0 0-.4-1.05a5.93 5.93 0 0 0-11.06 4.12a9.88 9.88 0 0 1 18.36-7.16a15 15 0 0 1 .61 1.64a14 14 0 0 1 .6 3.98");
}

.s6r2pyafu {
  fill: var(--svg-color--2eb9db, #2eb9db);
  d: path("M9.81 14.67a10 10 0 0 0 .44 2.91a6 6 0 0 0 .4 1.06a5.93 5.93 0 0 0 11.06-4.11a9.88 9.88 0 0 1-18.37 7.16a15 15 0 0 1-.6-1.64a13.83 13.83 0 0 1 25.88-9.63a9.89 9.89 0 0 0-18.8 4.25");
}
</style><path class="s6r2pyafu"/><path class="j4-y24b_c"/>`,
		"fallback": "vscode-icons:file-type-tuc",
	});
}

export default Component;
