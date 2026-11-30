import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/tprycrzwd.css';
import '../../css/x/xv-lyl1mf.css';
import '../../css/t/td-w4-bli.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="tprycrzwd"/><path class="xv-lyl1mf"/><path class="td-w4-bli"/></g>`,
		"fallback": "kineticons:step-back-filled",
	});
}

export default Component;
