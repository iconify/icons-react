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
		"content": `<style>.fd-t7ubgc {
  fill: var(--svg-color--231f20, #231f20);
  fill-rule: evenodd;
  d: path("M2.19 7.67a1 1 0 0 1 .98-.78h.3L14 9.44a7 7 0 0 0 3.94 0L28.48 6.9a1 1 0 0 1 .29 0A1 1 0 0 1 29 8.86L18.4 11.4a1.8 1.8 0 0 0-1.46 1.78v1.3a3.3 3.3 0 0 0 .5 1.71l4.02 6.2a1.34 1.34 0 0 0 2.1.2l4.41-4.73a1 1 0 0 1 1.48 1.37l-4.4 4.72a3.36 3.36 0 0 1-5.28-.45l-3.65-5.65a.24.24 0 0 0-.3-.07l-.08.07l-3.62 5.65a3.36 3.36 0 0 1-5.28.45l-4.39-4.72a1 1 0 0 1 .05-1.42a1 1 0 0 1 1.43.05l4.39 4.72a1.35 1.35 0 0 0 1.9.07a1 1 0 0 0 .2-.25l4.02-6.2a3 3 0 0 0 .54-1.73V13.2a1.84 1.84 0 0 0-1.43-1.79L2.96 8.86a1 1 0 0 1-.77-1.2");
}
</style><path class="fd-t7ubgc"/>`,
		"fallback": "vscode-icons:file-type-light-toit",
	});
}

export default Component;
