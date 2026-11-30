import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/r/rqz573eio.css';
import '../../css/l/lof0wdbyk.css';
import '../../css/y/y_sdx878n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="ik_uxnbab"/><path class="ik_uxnbab"/><path class="rqz573eio"/><path class="lof0wdbyk"/><path class="y_sdx878n"/></g>`,
		"fallback": "kineticons:zoom-in-duotone",
	});
}

export default Component;
