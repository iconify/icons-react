import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/j/j3itwzsvo.css';
import '../../css/t/t0q6gg6cn.css';
import '../../css/o/o_6zg97ws.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="j3itwzsvo"/><path class="t0q6gg6cn"/><path class="o_6zg97ws"/></g>`,
		"fallback": "fmicon:box-bold",
	});
}

export default Component;
