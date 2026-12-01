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
		"content": `<style>.nys4cxb0h {
  fill: var(--svg-color--00a9b9, #00a9b9);
  d: path("M17.57 4.22a2.08 2.08 0 1 1-2.09-2.08a2.1 2.1 0 0 1 2.09 2.08m-2.09 3.73a2.17 2.17 0 1 0 2.18 2.16a2.17 2.17 0 0 0-2.18-2.16m0 5.8A2.25 2.25 0 1 0 17.73 16a2.24 2.24 0 0 0-2.25-2.24m0 5.94a2.16 2.16 0 1 0 2.18 2.16a2.16 2.16 0 0 0-2.18-2.16m0 5.95a2.08 2.08 0 1 0 2.09 2.08a2.1 2.1 0 0 0-2.09-2.08m5.74-17.98a2.45 2.45 0 1 0 2.44 2.44a2.45 2.45 0 0 0-2.44-2.44m0 5.8A2.53 2.53 0 1 0 23.75 16a2.53 2.53 0 0 0-2.53-2.52m0 5.94a2.44 2.44 0 1 0 2.44 2.44a2.45 2.45 0 0 0-2.44-2.44m5.88-6.22a2.8 2.8 0 1 0 2.78 2.8a2.8 2.8 0 0 0-2.78-2.8M9.69 8.24a1.9 1.9 0 1 0 1.88 1.89a1.9 1.9 0 0 0-1.88-1.89m0 5.81a1.98 1.98 0 1 0 1.98 1.98a2 2 0 0 0-1.98-1.98m0 5.95a1.88 1.88 0 1 0 1.88 1.88A1.9 1.9 0 0 0 9.69 20m-5.81-5.7A1.7 1.7 0 1 0 5.56 16a1.7 1.7 0 0 0-1.68-1.7");
}
</style><path class="nys4cxb0h"/>`,
		"fallback": "vscode-icons:file-type-fitbit",
	});
}

export default Component;
