import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/w/wc_58dbqx.css';
import '../../css/x/x64w0obso.css';
import '../../css/e/e-m1i5bgg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="wc_58dbqx"/><path class="wm-a x64w0obso"/><path class="e-m1i5bgg"/></g>`,
		"fallback": "withicons:square-split-horizontal-duo",
	});
}

export default Component;
