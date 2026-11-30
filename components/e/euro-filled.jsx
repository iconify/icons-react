import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/xrifsibej.css';
import '../../css/d/d5yu6lbvq.css';
import '../../css/y/y022owxsj.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGts0ETcQP" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="xrifsibej"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="d5yu6lbvq"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="y022owxsj"/></g></mask><rect mask="url(#SVGts0ETcQP)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:euro-filled",
	});
}

export default Component;
