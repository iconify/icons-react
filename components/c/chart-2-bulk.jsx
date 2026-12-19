import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/c/c1gmvpbxq.css';
import '../../css/r/rbvylfwxh.css';
import '../../css/d/d2udjnh1y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="c1gmvpbxq"/><path class="rbvylfwxh"/><path class="d2udjnh1y"/></g>`,
		"fallback": "fmicon:chart-2-bulk",
	});
}

export default Component;
