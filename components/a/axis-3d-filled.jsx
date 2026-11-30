import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/p/pm4cvlhob.css';
import '../../css/g/g82h9sb_i.css';
import '../../css/l/lbomothhx.css';
import '../../css/w/wyo6qccts.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGcUeM2uCi" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="pm4cvlhob"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="g82h9sb_i"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="lbomothhx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="wyo6qccts"/></g></mask><rect mask="url(#SVGcUeM2uCi)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:axis-3d-filled",
	});
}

export default Component;
