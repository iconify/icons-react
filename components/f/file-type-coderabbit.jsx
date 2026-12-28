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
		"content": `<style>.how39ac2n {
  fill: var(--svg-color--ff570a, #ff570a);
  d: path("M16 2a14 14 0 1 1 0 28a14 14 0 0 1 0-28m-2.55 3.77c.61 4.47 3.11 3.3 4.59 6.4c0-.01-2.5-3.48-6.58-2.2c0 0 1.49 3.21 5.9 3.87c0 0 .35 1.24.46 1.46c-.01 0-6.8-3.63-8.86 3.34c-1.53-.36-2.05 1.35-.28 2.52c0 0 .3-1.22 1.03-1.58c0 0-1.57 1.8.28 3.94h6.62c.16-.27.87-1.7-.89-2.78c1.24-.02 2.25 2.37 3.33 2.8h1.57a1 1 0 0 0-.1-.89c-.4-.47-1.28-.41-1.27-1.29c.3-4.08 6.27-2.83 6.08-7.74c0 0-1.92-2.52-4.34-2.67c-1.56-.1-1.94.12-2 .28a6.26 6.26 0 0 0-5.54-5.46");
}
</style><path class="how39ac2n"/>`,
		"fallback": "vscode-icons:file-type-coderabbit",
	});
}

export default Component;
