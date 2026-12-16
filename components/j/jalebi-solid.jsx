import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/t/tza3rabww.css';
import '../../css/d/dyx9qmb4q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="tza3rabww wm-k"/><path class="dyx9qmb4q wm-deco"/></g>`,
		"fallback": "withicons:jalebi-solid",
	});
}

export default Component;
