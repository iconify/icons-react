import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/v/vf-cmib0i.css';
import '../../css/u/uaw-6bc-q.css';
import '../../css/w/w8wmii22b.css';
import '../../css/v/vmk7neyay.css';
import '../../css/o/oiu-3i4pj.css';
import '../../css/u/uadefenvd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGiVZIncQJ" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="vf-cmib0i"/><path class="uaw-6bc-q"/></mask><g mask="url(#SVGiVZIncQJ)"><path class="w8wmii22b"/><path class="vmk7neyay"/></g><path class="oiu-3i4pj"/><path class="uadefenvd"/></g>`,
		"fallback": "kineticons:mirror-round-filled",
	});
}

export default Component;
