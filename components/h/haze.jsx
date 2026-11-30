import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/g/g09r838-q.css';
import '../../css/d/dae-iqbwf.css';
import '../../css/w/w57m1rbdq.css';
import '../../css/w/waj3xvbex.css';
import '../../css/n/nrqokgbed.css';
import '../../css/m/mbp_w6jfq.css';
import '../../css/p/psuc6porc.css';
import '../../css/l/lovzk-b0h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="g09r838-q"/><path class="dae-iqbwf"/><path class="w57m1rbdq"/><path class="waj3xvbex"/><path class="nrqokgbed"/><path class="mbp_w6jfq"/><path class="psuc6porc"/><path class="lovzk-b0h"/></g>`,
		"fallback": "kineticons:haze",
	});
}

export default Component;
