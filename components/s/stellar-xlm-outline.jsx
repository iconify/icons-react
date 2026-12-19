import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/o/o1w6g_0wp.css';
import '../../css/a/a-r11cc1n.css';
import '../../css/z/z7-290bpq.css';
import '../../css/h/hy_7s5rsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="o1w6g_0wp"/><path class="a-r11cc1n"/><path class="z7-290bpq"/><path class="hy_7s5rsm"/></g>`,
		"fallback": "fmicon:stellar-xlm-outline",
	});
}

export default Component;
