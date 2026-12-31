import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.ft5dv1b6b {
  fill: none;
}

.iaz6g4bth {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm4 7a5 5 0 1 0 10 0a5 5 0 0 0-10 0");
}

.wr41d3b8c {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Zm8.221 2.059a5 5 0 0 0-2.018.795q.009-.013-.001-.027a.02.02 0 0 0-.026-.003a4.9 4.9 0 0 0-1.474 1.542c-.012.019.015.04.031.024a5 5 0 0 0-.607 1.486c0-.023-.034-.027-.039-.005a4.9 4.9 0 0 0-.045 2.044a.02.02 0 0 0 .022.016a.02.02 0 0 0 .018-.02c.123.662.382 1.299.754 1.86c-.016-.018-.043.003-.032.024a4.95 4.95 0 0 0 1.557 1.5c.019.012.039-.014.025-.03a5 5 0 0 0 1.641.642c-.022.002-.024.036-.002.04a5 5 0 0 0 1.753.034c.022-.004.022-.034.001-.04a5 5 0 0 0 2.017-.792q-.007.013.003.025a.02.02 0 0 0 .025.001a5 5 0 0 0 1.474-1.541a.02.02 0 0 0-.003-.024a.02.02 0 0 0-.024-.003a5 5 0 0 0 .637-1.631c.005.021.035.019.039-.001a5 5 0 0 0 .034-1.753c-.004-.02-.032-.023-.039-.003a5 5 0 0 0-.792-2.014a.02.02 0 0 0 .024-.005a.02.02 0 0 0 .002-.024a4.9 4.9 0 0 0-1.542-1.474q-.014-.007-.024.003a.02.02 0 0 0-.003.025a5 5 0 0 0-1.635-.638c.021-.004.021-.034 0-.039a5 5 0 0 0-1.75-.034c-.021.004-.023.035-.001.04");
}
</style><g class="ft5dv1b6b"><path class="wr41d3b8c"/><path class="iaz6g4bth"/></g>`,
		"fallback": "coolicons:gradient-radial-duotone",
	});
}

export default Component;
