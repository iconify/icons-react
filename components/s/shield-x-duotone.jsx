import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/e/ezzhmbj5r.css';
import '../../css/y/yw01_kqik.css';
import '../../css/f/flq2w3bwj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ezzhmbj5r"/><path class="ezzhmbj5r"/><path class="yw01_kqik"/><path class="flq2w3bwj"/></g>`,
		"fallback": "kineticons:shield-x-duotone",
	});
}

export default Component;
