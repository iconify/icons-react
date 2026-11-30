import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/j/jatt2wbhy.css';
import '../../css/x/x26a8iq1c.css';
import '../../css/n/nkbexobcx.css';
import '../../css/k/k8m_k4b6k.css';
import '../../css/s/s006q5byj.css';
import '../../css/e/ejbrflbca.css';
import '../../css/q/qarlowbia.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGDGUPAU9s" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><g class="jatt2wbhy"><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="x26a8iq1c"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="nkbexobcx"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="k8m_k4b6k"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="s006q5byj"/><path transform="matrix(.62 0 0 .62 4.56 4.56)" class="ejbrflbca"/></g></mask><rect mask="url(#SVGDGUPAU9s)" class="qarlowbia"/></g>`,
		"fallback": "kineticons:align-center-horizontal-filled",
	});
}

export default Component;
