import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/j/ju3ftmbxj.css';
import '../../css/g/gh0t3pb-u.css';
import '../../css/x/x2j29jr3d.css';
import '../../css/m/m-epwhb6s.css';
import '../../css/m/mzyu2-m_b.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG8cgrrczU" x1="10" x2="14" y1="1.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="ju3ftmbxj wm-k"/><path class="gh0t3pb-u wm-deco"/><path class="wm-k x2j29jr3d"/><path fill="url(#SVG8cgrrczU)" class="m-epwhb6s wm-k"/><path class="mzyu2-m_b wm-shadow"/></g>`,
		"fallback": "withicons-valentine:sim-card",
	});
}

export default Component;
