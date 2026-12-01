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
		"content": `<style>.phk5iwb1o {
  fill: var(--svg-color--af9347, #af9347);
  d: path("M23.05 12.66a4.3 4.3 0 0 0-4.27 4.27v3.56h-2.14v9.25h12.81V20.5h-2.13v-3.56a4.3 4.3 0 0 0-4.28-4.27m0 1.42a2.84 2.84 0 0 1 2.85 2.83v3.58H20.2v-3.56a2.84 2.84 0 0 1 2.82-2.85Z");
}

.w4bw4xb2w {
  fill: var(--svg-color--574923, #574923);
  d: path("M27.5 5.5h-9.3l-2.1 4.2H4.4v16.8h25.2v-21Zm0 4.2h-8.2l1.1-2.1h7.1Z");
}
</style><path class="w4bw4xb2w"/><path class="phk5iwb1o"/>`,
		"fallback": "vscode-icons:folder-type-certificate",
	});
}

export default Component;
