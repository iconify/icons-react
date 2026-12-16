import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/l/l-jng-p_l.css';
import '../../css/r/r71c7ybyi.css';
import '../../css/x/x-rvgi-tu.css';
import '../../css/p/pgw1vedbo.css';
import '../../css/h/ho_vr_bkk.css';
import '../../css/b/b6bt637zz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGBDdsrPwG" cx="10.38" cy="8.69" r="20.12" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="l-jng-p_l wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="r71c7ybyi wm-a"/><path fill="url(#SVGBDdsrPwG)" class="wm-k x-rvgi-tu"/><path class="pgw1vedbo wm-shine"/><path class="ho_vr_bkk wm-deco"/><path class="b6bt637zz wm-deco"/></g>`,
		"fallback": "withicons-rangoli:chart-histogram",
	});
}

export default Component;
