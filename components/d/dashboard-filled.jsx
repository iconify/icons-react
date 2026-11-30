import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/r/rwhli12mf.css';
import '../../css/e/e0_-pb_cg.css';
import '../../css/d/d-2s-qbbv.css';
import '../../css/r/r_c8mikhc.css';
import '../../css/d/dodoedwns.css';
import '../../css/o/o8wt73baz.css';
import '../../css/m/mlyxcpttg.css';
import '../../css/s/smtaiub0b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="rwhli12mf"/><path class="e0_-pb_cg"/><path class="d-2s-qbbv"/><path class="r_c8mikhc"/><path class="dodoedwns"/><path class="o8wt73baz"/><path class="mlyxcpttg"/><path class="smtaiub0b"/></g>`,
		"fallback": "kineticons:dashboard-filled",
	});
}

export default Component;
