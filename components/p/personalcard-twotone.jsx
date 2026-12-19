import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/k/kvatajbtv.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/s/sbz1-obkm.css';
import '../../css/p/p3r14_13j.css';
import '../../css/e/esjfzntca.css';
import '../../css/r/rbj0t2b4m.css';
import '../../css/g/gxei75_qz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="kvatajbtv"/><g class="n52mgrb1s"><path class="sbz1-obkm"/><path class="p3r14_13j"/><path class="esjfzntca"/><path class="rbj0t2b4m"/><path class="gxei75_qz"/></g></g>`,
		"fallback": "fmicon:personalcard-twotone",
	});
}

export default Component;
