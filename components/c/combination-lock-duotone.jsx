import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/b/bo-i7gt-d.css';
import '../../css/w/wf9r_nbba.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="bo-i7gt-d secondary"/><path class="primary wf9r_nbba"/></g>`,
		"fallback": "iconaut:combination-lock-duotone",
	});
}

export default Component;
