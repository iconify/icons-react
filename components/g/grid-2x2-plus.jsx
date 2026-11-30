import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/l/l1f8f8wpk.css';
import '../../css/t/td9izue3p.css';
import '../../css/u/uilgr-blv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="l1f8f8wpk"/><path class="td9izue3p"/><path class="uilgr-blv"/></g>`,
		"fallback": "kineticons:grid-2x2-plus",
	});
}

export default Component;
