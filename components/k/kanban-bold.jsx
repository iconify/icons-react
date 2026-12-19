import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dfdznmv6n.css';
import '../../css/a/ae4bzbbqx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dfdznmv6n"/><path class="ae4bzbbqx"/></g>`,
		"fallback": "fmicon:kanban-bold",
	});
}

export default Component;
