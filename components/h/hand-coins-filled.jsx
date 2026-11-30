import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/xe28qbbib.css';
import '../../css/n/n-2_xzbsu.css';
import '../../css/m/mten0h8_s.css';
import '../../css/t/t8u_upibo.css';
import '../../css/r/rajdm55ll.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGrl62aeDQ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xe28qbbib"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="n-2_xzbsu"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="mten0h8_s"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="t8u_upibo"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="rajdm55ll"/></g></mask><rect mask="url(#SVGrl62aeDQ)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:hand-coins-filled",
	});
}

export default Component;
