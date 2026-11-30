import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/si1p-b0_j.css';
import '../../css/b/bos0j4biy.css';
import '../../css/h/hqu8-q-5e.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGp0v8IloT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="si1p-b0_j"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="bos0j4biy"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="hqu8-q-5e"/></g></mask><rect mask="url(#SVGp0v8IloT)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:margin-vertical-filled",
	});
}

export default Component;
