import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/o/oay7ss5fz.css';
import '../../css/j/jnq-q_b6i.css';
import '../../css/v/vognxi5hq.css';
import '../../css/i/ik_uxnbab.css';
import '../../css/r/rqz573eio.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGyChq9b5y" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="oay7ss5fz"/><path class="jnq-q_b6i"/></mask><g mask="url(#SVGyChq9b5y)"><path class="vognxi5hq"/><path class="ik_uxnbab"/></g><path class="rqz573eio"/></g>`,
		"fallback": "kineticons:zoom-in-filled",
	});
}

export default Component;
