import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/q0yllcclq.css';
import '../../css/z/ztid7wbvv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="q0yllcclq"/><path class="ztid7wbvv"/><path class="q0yllcclq"/></g>`,
		"fallback": "kineticons:mango-duotone",
	});
}

export default Component;
