import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/d/dfdznmv6n.css';
import '../../css/u/u3-5-thut.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="dfdznmv6n"/><path class="u3-5-thut"/></g>`,
		"fallback": "fmicon:kanban-bulk",
	});
}

export default Component;
