import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rsxfj4bau.css';
import '../../css/x/xoijw_qxb.css';
import '../../css/m/mhemkvj0k.css';
import '../../css/n/n8t3zdbje.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rsxfj4bau"/><path class="xoijw_qxb"/><path class="mhemkvj0k"/><path class="n8t3zdbje"/><path class="rsxfj4bau"/></g>`,
		"fallback": "kineticons:battery-medium-duotone",
	});
}

export default Component;
