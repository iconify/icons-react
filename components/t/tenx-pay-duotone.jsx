import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/y/yovohjbid.css';
import '../../css/o/oafmgkb5g.css';
import '../../css/k/ksj8ylb1r.css';
import '../../css/e/e-ycsdbhc.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="yovohjbid"/><path class="oafmgkb5g"/></g><path class="ksj8ylb1r"/><path class="e-ycsdbhc"/></g>`,
		"fallback": "fmicon:tenx-pay-duotone",
	});
}

export default Component;
