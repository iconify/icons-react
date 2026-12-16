import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/k/k9-g85mgu.css';
import '../../css/k/k1ak8tbmr.css';
import '../../css/c/cj13o6b0b.css';
import '../../css/w/w_4gy-bms.css';
import '../../css/f/fip93ac1c.css';
import '../../css/m/mo7_dqb8c.css';
import '../../css/i/i1tg1ybhj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="k9-g85mgu"/><path class="k1ak8tbmr wm-k"/><path class="cj13o6b0b wm-a"/><path class="w_4gy-bms wm-s"/><path class="fip93ac1c wm-k"/><path class="mo7_dqb8c wm-a"/><path class="i1tg1ybhj wm-s"/></g>`,
		"fallback": "withicons:pencil-off-sketch",
	});
}

export default Component;
