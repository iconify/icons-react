import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqdmp5bks.css';
import '../../css/p/p59fa62cn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yqdmp5bks"/><path class="p59fa62cn"/></g>`,
		"fallback": "fmicon:logout-2-bold",
	});
}

export default Component;
