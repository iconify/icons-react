import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/m/mh25sccbi.css';
import '../../css/a/aqhngjluo.css';
import '../../css/u/u_3vuqk7x.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="mh25sccbi"/><path class="aqhngjluo"/><path class="u_3vuqk7x"/></g>`,
		"fallback": "kineticons:merge",
	});
}

export default Component;
