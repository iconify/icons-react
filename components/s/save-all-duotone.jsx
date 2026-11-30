import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/ms_pyhbht.css';
import '../../css/y/yhtsec-5q.css';
import '../../css/g/gcj3mbb0a.css';
import '../../css/t/t3w8yqyck.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ms_pyhbht"/><path class="yhtsec-5q"/><path class="gcj3mbb0a"/><path class="t3w8yqyck"/><path class="ms_pyhbht"/></g>`,
		"fallback": "kineticons:save-all-duotone",
	});
}

export default Component;
