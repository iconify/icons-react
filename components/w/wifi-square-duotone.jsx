import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/g-zm7bcuf.css';
import '../../css/m/mzq5kjdux.css';
import '../../css/v/vww6wcb0n.css';
import '../../css/v/vuyq2d-kp.css';
import '../../css/p/pp7ebpz1p.css';
import '../../css/x/x-d4azbsh.css';
import '../../css/y/yk0tpm5wi.css';
import '../../css/g/g7faa2bnd.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="g-zm7bcuf"/><path class="mzq5kjdux"/><path class="vww6wcb0n"/><path class="vuyq2d-kp"/></g><path class="pp7ebpz1p"/><path class="x-d4azbsh"/><path class="yk0tpm5wi"/><path class="g7faa2bnd"/></g>`,
		"fallback": "fmicon:wifi-square-duotone",
	});
}

export default Component;
