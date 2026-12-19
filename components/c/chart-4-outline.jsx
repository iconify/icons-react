import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/cvxyg5bxb.css';
import '../../css/j/jtqj_ubgo.css';
import '../../css/f/f3zyvni9l.css';
import '../../css/d/d3987zbdq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="cvxyg5bxb"/><path class="jtqj_ubgo"/><path class="f3zyvni9l"/><path class="d3987zbdq"/></g>`,
		"fallback": "fmicon:chart-4-outline",
	});
}

export default Component;
