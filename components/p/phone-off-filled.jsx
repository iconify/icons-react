import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/s/siq-obbpx.css';
import '../../css/u/uwo_1614e.css';
import '../../css/l/lq81h7l0p.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGZQ1HLNPF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="siq-obbpx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="uwo_1614e"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lq81h7l0p"/></g></mask><rect mask="url(#SVGZQ1HLNPF)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:phone-off-filled",
	});
}

export default Component;
