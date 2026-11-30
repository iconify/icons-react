import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/w/w6105m-jv.css';
import '../../css/s/slv365_-o.css';
import '../../css/f/f__nic5ty.css';
import '../../css/l/l1rrnfb8y.css';
import '../../css/h/hb2om2t_r.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="w6105m-jv"/><path class="slv365_-o"/><path class="f__nic5ty"/><path class="l1rrnfb8y"/><path class="hb2om2t_r"/></g>`,
		"fallback": "kineticons:heading-6-duotone",
	});
}

export default Component;
