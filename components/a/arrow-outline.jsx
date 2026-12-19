import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/f/figdlbb9k.css';
import '../../css/d/dfez7cc8e.css';
import '../../css/o/o8z9glbdm.css';
import '../../css/m/mt51nlbjf.css';
import '../../css/n/nangov3oi.css';
import '../../css/k/kyl02ebix.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="figdlbb9k"/><path class="dfez7cc8e"/><path class="o8z9glbdm"/><path class="mt51nlbjf"/><path class="nangov3oi"/><path class="kyl02ebix"/></g>`,
		"fallback": "fmicon:arrow-outline",
	});
}

export default Component;
