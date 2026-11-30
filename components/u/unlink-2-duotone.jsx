import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/plfou0qpu.css';
import '../../css/g/g89s_ztfk.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="plfou0qpu"/><path class="g89s_ztfk"/></g>`,
		"fallback": "kineticons:unlink-2-duotone",
	});
}

export default Component;
