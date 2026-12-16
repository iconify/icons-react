import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/v/vkzb_uvap.css';
import '../../css/t/th8eh_buj.css';
import '../../css/q/qlwvaqbud.css';
import '../../css/d/dxu395b0h.css';
import '../../css/i/i2woe_v5q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGH8oFSbki" cx="7.64" cy="9.58" r="22.8" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="vkzb_uvap wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="th8eh_buj wm-a"/><path fill="url(#SVGH8oFSbki)" class="qlwvaqbud wm-k"/><path class="dxu395b0h wm-shine"/><path class="i2woe_v5q wm-s"/></g>`,
		"fallback": "withicons-rangoli:trash-x",
	});
}

export default Component;
