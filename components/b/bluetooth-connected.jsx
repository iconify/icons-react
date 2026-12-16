import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/s/slp_2bt6z.css';
import '../../css/q/qqbot9b-i.css';
import '../../css/l/lipp2llip.css';
import '../../css/j/jy33yvfxd.css';
import '../../css/e/e827gubtn.css';
import '../../css/o/o09ucqolx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGModhGeLT" x1="10" x2="14" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="slp_2bt6z wm-k"/><path class="qqbot9b-i wm-deco"/><path fill="url(#SVGModhGeLT)" class="lipp2llip wm-k"/><path class="jy33yvfxd wm-shadow"/><path class="e827gubtn wm-shine"/><path class="o09ucqolx wm-shine"/></g>`,
		"fallback": "withicons-valentine:bluetooth-connected",
	});
}

export default Component;
