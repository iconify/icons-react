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
		"content": `<style>.b6r4ib_hl {
  fill: var(--svg-color--27272a, #27272a);
  d: path("M13 6.98a.73.73 0 0 1-.4 1a9.3 9.3 0 0 0-6.32 8.65v.73H2.12v-.73c0-5.61 3.69-10.41 8.88-12.31a.73.73 0 0 1 .9.37zM2.12 18.75h4.16v11.08H2.12zm27.71-2.12v.73h-4.15v-.73a9.3 9.3 0 0 0-6.31-8.65a.73.73 0 0 1-.42-1l1.1-2.3a.73.73 0 0 1 .9-.36c5.2 1.9 8.88 6.7 8.88 12.31m-4.15 2.12h4.15v11.08h-4.15z");
}

.ukllpcbrc {
  fill: var(--svg-color--ffc905, #ffc905);
  d: path("M18.61 2.3a.73.73 0 0 1 .56 1.03l-.2.42l-1.54 3.23a.7.7 0 0 1-.7.41q-.37-.02-.75-.02t-.75.02a.7.7 0 0 1-.7-.4l-1.55-3.24l-.2-.42a.73.73 0 0 1 .56-1.03a20 20 0 0 1 5.27 0m5.68 14.33v13.2h-4.16v-13.2c0-2.18-1.86-3.95-4.15-3.95s-4.16 1.77-4.16 3.95v13.2H7.67v-13.2c0-4.37 3.72-7.91 8.3-7.91s8.32 3.54 8.32 7.91");
}
</style><path class="b6r4ib_hl cls-1"/><path class="cls-2 ukllpcbrc"/>`,
		"fallback": "vscode-icons:file-type-light-rome",
	});
}

export default Component;
