import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/txtbccv9q.css';
import '../../css/j/j0cg7en4i.css';
import '../../css/r/rajdm55ll.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="txtbccv9q"/><path class="j0cg7en4i"/><path class="rajdm55ll"/></g>`,
		"fallback": "kineticons:route",
	});
}

export default Component;
