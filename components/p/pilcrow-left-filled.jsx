import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/o/olqp5-9mh.css';
import '../../css/q/q673k7q_p.css';
import '../../css/w/w7htkxb5b.css';
import '../../css/v/vjj8uwtux.css';
import '../../css/z/z-j2n9nxq.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGXR7oWb3L" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="olqp5-9mh"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="q673k7q_p"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="w7htkxb5b"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="vjj8uwtux"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="z-j2n9nxq"/></g></mask><rect mask="url(#SVGXR7oWb3L)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:pilcrow-left-filled",
	});
}

export default Component;
