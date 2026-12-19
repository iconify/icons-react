import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/zg1vp6bjg.css';
import '../../css/t/tpyjszbvj.css';
import '../../css/e/eswtx4b2q.css';
import '../../css/y/ylp01-7yc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="zg1vp6bjg"/><path class="tpyjszbvj"/><path class="eswtx4b2q"/><path class="ylp01-7yc"/></g>`,
		"fallback": "fmicon:reserve-bulk",
	});
}

export default Component;
