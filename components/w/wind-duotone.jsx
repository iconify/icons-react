import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/h/hmq7x9bdo.css';
import '../../css/x/x01k6w01p.css';
import '../../css/v/vy-ngabkc.css';
import '../../css/c/c-vxirbwa.css';
import '../../css/o/o3m4ppb4l.css';
import '../../css/q/qpfhcv_ir.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="hmq7x9bdo"/><path class="x01k6w01p"/><path class="vy-ngabkc"/></g><path class="c-vxirbwa"/><path class="o3m4ppb4l"/><path class="qpfhcv_ir"/></g>`,
		"fallback": "fmicon:wind-duotone",
	});
}

export default Component;
