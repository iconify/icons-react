import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/m/m9-_5v7jw.css';
import '../../css/w/ws6y_e2il.css';
import '../../css/v/vajax-0mf.css';
import '../../css/k/k8-kke3lt.css';
import '../../css/l/l8jgbobnz.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGPc9RwdpP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="m9-_5v7jw"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ws6y_e2il"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vajax-0mf"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k8-kke3lt"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="l8jgbobnz"/></g></mask><rect mask="url(#SVGPc9RwdpP)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:chart-bar-stacked-filled",
	});
}

export default Component;
