import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/l/l2zztcblx.css';
import '../../css/f/fwvcy3bxb.css';
import '../../css/e/eecky977a.css';
import '../../css/r/rei90-uqg.css';
import '../../css/d/dzricabrz.css';
import '../../css/v/vgfc_5blh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="l2zztcblx"/><path class="fwvcy3bxb"/><path class="eecky977a"/></g><path class="rei90-uqg"/><path class="dzricabrz"/><path class="vgfc_5blh"/></g>`,
		"fallback": "fmicon:simcard-3-duotone",
	});
}

export default Component;
