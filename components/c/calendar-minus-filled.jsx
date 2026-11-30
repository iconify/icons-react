import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/pno95hhyp.css';
import '../../css/q/q2x1e72xa.css';
import '../../css/f/fb_pykb9f.css';
import '../../css/h/h0p_4ob-b.css';
import '../../css/q/qsu9n_98r.css';
import '../../css/h/h44rf0b-h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVG1l9i39UB" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="pno95hhyp"/><path class="q2x1e72xa"/><path class="fb_pykb9f"/></mask><g mask="url(#SVG1l9i39UB)"><path class="h0p_4ob-b"/></g><path class="qsu9n_98r"/><path class="h44rf0b-h"/></g>`,
		"fallback": "kineticons:calendar-minus-filled",
	});
}

export default Component;
