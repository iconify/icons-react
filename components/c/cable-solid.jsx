import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/r/r67i97bnc.css';
import '../../css/j/jic1nhbbe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="r67i97bnc wm-k"/><path class="jic1nhbbe wm-a"/></g>`,
		"fallback": "withicons:cable-solid",
	});
}

export default Component;
