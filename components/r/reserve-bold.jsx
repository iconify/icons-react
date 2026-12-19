import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg1vp6bjg.css';
import '../../css/f/fj1u01b1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zg1vp6bjg"/><path class="fj1u01b1v"/></g>`,
		"fallback": "fmicon:reserve-bold",
	});
}

export default Component;
