import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/x/xt0_0zb4f.css';
import '../../css/s/s6w4_tq6v.css';
import '../../css/y/y796nvbap.css';
import '../../css/h/hb-ti9b-c.css';
import '../../css/o/oc0_y5htc.css';
import '../../css/y/y1v-njajs.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="xt0_0zb4f"/><path class="s6w4_tq6v"/><path class="y796nvbap"/></g><path class="hb-ti9b-c"/><path class="oc0_y5htc"/><path class="y1v-njajs"/></g>`,
		"fallback": "fmicon:information-duotone",
	});
}

export default Component;
