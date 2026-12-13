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
		"content": `<style>.mkh79hjef {
  fill: var(--svg-color--03eab3, #03eab3);
  d: path("m13.55 29.69l-5.88-4.54a3.1 3.1 0 0 1-1.2-2.43V3.54a1.53 1.53 0 0 1 2.46-1.2l5.9 4.53a3 3 0 0 1 1.21 2.44v19.2c-.03 1.23-1.48 1.93-2.49 1.18");
}

.w5n3tpr_a {
  fill: var(--svg-color--d2d2d2, #d2d2d2);
  d: path("M20.13 2H8.06c-.84 0-1.54.67-1.54 1.54v19c0 .85.68 1.55 1.54 1.55h7.98v-2.91H9.38V4.86H20.1a2.57 2.57 0 0 1 2.58 2.57V18.6a2.57 2.57 0 0 1-2.58 2.58h-2.3a.4.4 0 0 0-.39.39v2.1c0 .22.17.39.4.39h2.3a5.43 5.43 0 0 0 5.42-5.43V7.43A5.4 5.4 0 0 0 20.13 2");
}
</style><path class="w5n3tpr_a"/><path class="mkh79hjef"/>`,
		"fallback": "vscode-icons:file-type-phraseapp",
	});
}

export default Component;
