import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/t29xu2b_r.css';
import '../../css/y/yx4rg5bvr.css';
import '../../css/h/h2-2dgnfu.css';
import '../../css/a/aj9e8upiv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="t29xu2b_r"/><path class="yx4rg5bvr"/><path class="h2-2dgnfu"/><path class="aj9e8upiv"/></g>`,
		"fallback": "kineticons:dollar-duotone",
	});
}

export default Component;
