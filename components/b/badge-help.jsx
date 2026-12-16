import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/v/vhjv_1bux.css';
import '../../css/w/w4-nn8hbh.css';
import '../../css/x/x_3rytbmz.css';
import '../../css/j/j0txxhmro.css';
import '../../css/n/n77jd2b1q.css';
import '../../css/e/e5t5j33_q.css';
import '../../css/z/zoctaccxe.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGn12SaeCO" x1="10" x2="14" y1="1.01" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="vhjv_1bux wm-k"/><path class="w4-nn8hbh wm-deco"/><path class="wm-k x_3rytbmz"/><path fill="url(#SVGn12SaeCO)" class="j0txxhmro wm-k"/><path class="n77jd2b1q wm-shadow"/><path class="e5t5j33_q wm-shine"/><path class="wm-shine zoctaccxe"/></g>`,
		"fallback": "withicons-valentine:badge-help",
	});
}

export default Component;
