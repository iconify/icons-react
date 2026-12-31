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

.gwss6qlgc {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-2, 0.2);
  d: path("M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Zm8.225.059a5 5 0 0 0-2.025.797a.02.02 0 0 0 .003-.027a.02.02 0 0 0-.027-.005a4.9 4.9 0 0 0-1.474 1.542c-.006.009-.002.021.007.027s.021.002.027-.007l.014-.022a5 5 0 0 0-.624 1.513q0-.017-.017-.021q-.017 0-.022.015a4.9 4.9 0 0 0-.045 2.044c.004.022.04.02.04-.003c.125.671.386 1.309.766 1.876c-.02-.028-.065-.026-.044.007a4.95 4.95 0 0 0 1.557 1.5q.015.008.026-.005a.02.02 0 0 0-.003-.028a5 5 0 0 0 1.665.649c-.035-.007-.061.028-.024.036a5 5 0 0 0 1.753.034c.023-.005.021-.04-.003-.04a5 5 0 0 0 2.024-.796a.02.02 0 0 0-.002.027a.02.02 0 0 0 .027.003a5 5 0 0 0 1.474-1.541c.013-.02-.017-.041-.032-.023a5 5 0 0 0 .641-1.642a.02.02 0 0 0 .017.022c.01.001.021-.006.023-.016a5 5 0 0 0 .034-1.753c-.004-.024-.042-.021-.04.004a5 5 0 0 0-.798-2.027c.015.02.047-.002.033-.023a4.9 4.9 0 0 0-1.542-1.474c-.021-.014-.042.018-.022.033a5 5 0 0 0-1.643-.642c.023 0 .025-.036.003-.04a5 5 0 0 0-1.75-.034c-.023.005-.021.04.003.04");
}

.gywsbq6_o {
  stroke: currentColor;
  stroke-linecap: round;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
  d: path("M3 7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Zm4 5a5 5 0 1 0 10 0a5 5 0 0 0-10 0m5 0v5");
}
</style><g class="ft5dv1b6b"><path class="gwss6qlgc"/><path class="gywsbq6_o"/></g>`,
		"fallback": "coolicons:gradient-angular-duotone-round",
	});
}

export default Component;
