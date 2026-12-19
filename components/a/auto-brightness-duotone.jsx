import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xt0_0zb4f.css';
import '../../css/t/tnteunbbr.css';
import '../../css/g/gkbnwz1wa.css';
import '../../css/h/hb-ti9b-c.css';
import '../../css/u/uuu_6sbzb.css';
import '../../css/p/p1yhm4bdo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xt0_0zb4f"/><path class="tnteunbbr"/><path class="gkbnwz1wa"/></g><path class="hb-ti9b-c"/><path class="uuu_6sbzb"/><path class="p1yhm4bdo"/></g>`,
		"fallback": "fmicon:auto-brightness-duotone",
	});
}

export default Component;
