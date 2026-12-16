import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/z/zt-tqqxoo.css';
import '../../css/s/siv_bsrfa.css';
import '../../css/p/pm2sprb_r.css';
import '../../css/o/o2bj_fb1i.css';
import '../../css/c/cp-ektmmr.css';
import '../../css/h/h69vuubee.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow zt-tqqxoo"/><path class="siv_bsrfa"/><path class="pm2sprb_r"/><path class="o2bj_fb1i"/><path class="cp-ektmmr"/><path class="h69vuubee"/></g>`,
		"fallback": "withicons-retro:message-square-more",
	});
}

export default Component;
