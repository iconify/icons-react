import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/x/xm6r3zk5p.css';
import '../../css/c/c0e6521ud.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="xm6r3zk5p"/><path class="c0e6521ud"/></g>`,
		"fallback": "fmicon:arrow-bottom-bulk",
	});
}

export default Component;
