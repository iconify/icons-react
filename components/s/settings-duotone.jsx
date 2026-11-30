import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/py_jzccei.css';
import '../../css/e/ed30sxbls.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="py_jzccei"/><path class="py_jzccei"/><path class="ed30sxbls"/></g>`,
		"fallback": "kineticons:settings-duotone",
	});
}

export default Component;
