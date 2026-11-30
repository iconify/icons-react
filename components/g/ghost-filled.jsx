import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/i/i7parb8qi.css';
import '../../css/u/uhm2aq0ql.css';
import '../../css/q/qe6iz-a3g.css';
import '../../css/n/n7y6ulbsm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGn9DubheK" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="i7parb8qi"/><path class="uhm2aq0ql"/></mask><g mask="url(#SVGn9DubheK)"><path class="qe6iz-a3g"/><path class="n7y6ulbsm"/></g></g>`,
		"fallback": "kineticons:ghost-filled",
	});
}

export default Component;
