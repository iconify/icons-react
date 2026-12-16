import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/u/uvn0uhbdl.css';
import '../../css/j/j07w2rb6s.css';
import '../../css/q/qfmmz86zd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="uvn0uhbdl wm-k"/><path class="j07w2rb6s wm-k"/><path class="qfmmz86zd wm-k"/></g>`,
		"fallback": "withicons:stocking-solid",
	});
}

export default Component;
