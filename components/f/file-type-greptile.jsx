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
		"content": `<style>.pwjm9ccdi {
  fill: var(--svg-color--28e99f, #28e99f);
  d: path("m19.8 5.32l-4.9 4.41l-3.38 2.9l4.35 4.08l4.57-3.9L16.9 9.5l3.76-3.38l7.3 6.83L15.7 23.43L4 12.48L16.24 2zm-3.48 19.12l11.9-10.34v5.56L16.31 30zM3.78 13.66L15.31 24.4v5.56L3.78 19.22z");
}
</style><path class="pwjm9ccdi"/>`,
		"fallback": "vscode-icons:file-type-greptile",
	});
}

export default Component;
