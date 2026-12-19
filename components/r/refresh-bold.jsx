import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/v/vbs30mbob.css';
import '../../css/g/g0vhqbc9v.css';
import '../../css/w/wzxz80t2b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="vbs30mbob"/><path class="g0vhqbc9v"/><path class="wzxz80t2b"/></g>`,
		"fallback": "fmicon:refresh-bold",
	});
}

export default Component;
