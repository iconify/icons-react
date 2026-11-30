import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/x/xrifsibej.css';
import '../../css/d/d5yu6lbvq.css';
import '../../css/y/y022owxsj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="xrifsibej"/><path class="d5yu6lbvq"/><path class="y022owxsj"/></g>`,
		"fallback": "kineticons:euro",
	});
}

export default Component;
