import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/q/qbcs6nniq.css';
import '../../css/m/mbz4duvjr.css';
import '../../css/r/rhstsgbkl.css';
import '../../css/z/z6lc7cbhb.css';
import '../../css/t/td9izue3p.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="qbcs6nniq"/><path class="mbz4duvjr"/><path class="rhstsgbkl"/><path class="z6lc7cbhb"/><path class="td9izue3p"/></g>`,
		"fallback": "kineticons:mail-plus-duotone",
	});
}

export default Component;
