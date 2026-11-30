import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/u/ugiqjyv1h.css';
import '../../css/k/k2pjhkbse.css';
import '../../css/q/q10ylibvq.css';
import '../../css/l/ldyya2-mi.css';
import '../../css/q/qesonrhoc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGbnuYZ8NH" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="ugiqjyv1h"/></mask><mask id="SVGALjUYbZF" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="k2pjhkbse"/></mask><g mask="url(#SVGbnuYZ8NH)"><path class="q10ylibvq"/><path class="ldyya2-mi"/></g><g mask="url(#SVGALjUYbZF)"><path class="qesonrhoc"/></g></g>`,
		"fallback": "kineticons:handbag-filled",
	});
}

export default Component;
