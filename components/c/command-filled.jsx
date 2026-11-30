import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/a/ayq-8lb_z.css';
import '../../css/q/ql_snrbup.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ayq-8lb_z"/><path class="ql_snrbup"/></g>`,
		"fallback": "kineticons:command-filled",
	});
}

export default Component;
