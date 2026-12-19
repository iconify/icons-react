import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/o/oya1vxbcr.css';
import '../../css/m/m-plg0-nm.css';
import '../../css/t/trbw70b6n.css';
import '../../css/d/dul3lacnj.css';
import '../../css/o/o650u-b3k.css';
import '../../css/v/vy9w6rbpo.css';
import '../../css/f/f_ivi5oif.css';
import '../../css/o/ovti39b1j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="oya1vxbcr"/><path class="m-plg0-nm"/><path class="trbw70b6n"/><path class="dul3lacnj"/></g><path class="o650u-b3k"/><path class="vy9w6rbpo"/><path class="f_ivi5oif"/><path class="ovti39b1j"/></g>`,
		"fallback": "fmicon:ticket-discount-duotone",
	});
}

export default Component;
