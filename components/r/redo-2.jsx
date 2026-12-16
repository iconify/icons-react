import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/o/owzb9ibvt.css';
import '../../css/l/lkzs0ccim.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="owzb9ibvt"/><path class="lkzs0ccim"/></g>`,
		"fallback": "withicons-retro:redo-2",
	});
}

export default Component;
