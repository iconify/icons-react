import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/b/bad53hbhd.css';
import '../../css/h/hzlzlscjm.css';
import '../../css/z/zq54uqe6y.css';
import '../../css/y/ydrlxv6-r.css';
import '../../css/h/hkkimlbkp.css';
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
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGn12SaeCO" x1="10" x2="14" y1="1.01" y2="23" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="bad53hbhd wm-k"/><path class="hzlzlscjm wm-deco"/><path class="wm-k zq54uqe6y"/><path fill="url(#SVGn12SaeCO)" class="wm-k ydrlxv6-r"/><path class="hkkimlbkp wm-shadow"/><path class="e5t5j33_q wm-shine"/><path class="wm-shine zoctaccxe"/></g>`,
		"fallback": "withicons-valentine:badge-plus",
	});
}

export default Component;
