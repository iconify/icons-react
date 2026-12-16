import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/l/lra9cdbdr.css';
import '../../css/e/e_adhzb_l.css';
import '../../css/d/djya2p8zc.css';
import '../../css/a/axvy5fbqo.css';
import '../../css/x/xnp2uabjq.css';
import '../../css/n/n4mnx4oyr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGsqpR4dgx" cx="5" cy="12" r="13" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGoFZX5dBj" x1="12" x2="22" y1="1" y2="13" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="lra9cdbdr wm-shadow"/><path fill="url(#SVGoFZX5dBj)" class="e_adhzb_l wm-a"/><path class="djya2p8zc wm-a"/><path fill="url(#SVGsqpR4dgx)" class="axvy5fbqo wm-k"/><path class="wm-k xnp2uabjq"/><path class="n4mnx4oyr wm-shine"/></g>`,
		"fallback": "withicons-rangoli:dices",
	});
}

export default Component;
