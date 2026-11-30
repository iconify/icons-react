import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/w/w6105m-jv.css';
import '../../css/s/slv365_-o.css';
import '../../css/f/f__nic5ty.css';
import '../../css/l/l1rrnfb8y.css';
import '../../css/h/hb2om2t_r.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGOIZWscRk" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w6105m-jv"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="slv365_-o"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="f__nic5ty"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l1rrnfb8y"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hb2om2t_r"/></g></mask><rect mask="url(#SVGOIZWscRk)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:heading-6-filled",
	});
}

export default Component;
