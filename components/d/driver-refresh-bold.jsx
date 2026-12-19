import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/z/ztij1obeq.css';
import '../../css/k/k9j5zbbmq.css';
import '../../css/d/d9l787bzb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="ztij1obeq"/><path class="k9j5zbbmq"/><path class="d9l787bzb"/></g>`,
		"fallback": "fmicon:driver-refresh-bold",
	});
}

export default Component;
