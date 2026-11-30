import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/d/dz7tpbbts.css';
import '../../css/k/kk0-csx8q.css';
import '../../css/g/gb_dnfwpz.css';
import '../../css/z/ze_zgdbna.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGTUFr8bPT" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="dz7tpbbts"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="kk0-csx8q"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="gb_dnfwpz"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ze_zgdbna"/></g></mask><rect mask="url(#SVGTUFr8bPT)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:repeat-filled",
	});
}

export default Component;
