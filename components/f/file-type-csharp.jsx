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
		"content": `<style>.g-l-v6ylu {
  fill: var(--svg-color--368832, #368832);
  d: path("M19.78 7h2.53v2.52h2.52V6.99h2.53v2.53h2.52v2.52h-2.53v2.52h2.53v2.53h-2.53v2.52h-2.52V17.1h-2.52v2.52h-2.53V17.1h-2.52v-2.53h2.52v-2.52h-2.52V9.52h2.52Zm2.53 7.57h2.52v-2.53h-2.52Zm-7.57 9.18a10 10 0 0 1-4.6.9a7.5 7.5 0 0 1-5.83-2.31a8.7 8.7 0 0 1-2.12-6.15a9.3 9.3 0 0 1 2.38-6.65a8 8 0 0 1 6.2-2.55a11 11 0 0 1 3.96.63v3.7a6.7 6.7 0 0 0-3.68-1.02a4.8 4.8 0 0 0-3.66 1.51A5.8 5.8 0 0 0 6 15.91a5.7 5.7 0 0 0 1.32 3.95a4.5 4.5 0 0 0 3.53 1.47a7 7 0 0 0 3.88-1.1Z");
}
</style><path class="g-l-v6ylu"/>`,
		"fallback": "vscode-icons:file-type-csharp",
	});
}

export default Component;
