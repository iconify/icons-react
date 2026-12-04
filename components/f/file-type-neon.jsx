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
		"content": `<style>.x9jsvlb1j {
  fill: var(--svg-color--34d59a, #34d59a);
  d: path("M29.77 2v28l-10.75-9.5v9.32H2.22V2zM5.61 26.45h10.04V13.08L26.4 22.6V5.4L5.6 5.37z");
}
</style><path class="x9jsvlb1j"/>`,
		"fallback": "vscode-icons:file-type-neon",
	});
}

export default Component;
