import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/n/nj1n81b7t.css';
import '../../css/w/waw5nouoe.css';
import '../../css/n/n8069i42w.css';
import '../../css/k/ky86j2frq.css';
import '../../css/s/sf440yb7i.css';
import '../../css/o/ogi2itppu.css';
import '../../css/m/mweom5u-g.css';
import '../../css/f/f54t84bmp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG8cgrrczU" x1="10" x2="14" y1="1.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="nj1n81b7t wm-k"/><path class="waw5nouoe wm-a"/><path class="n8069i42w wm-deco"/><path fill="url(#SVG8cgrrczU)" class="ky86j2frq wm-k"/><path class="sf440yb7i wm-a"/><path class="ogi2itppu wm-shadow"/><path class="mweom5u-g wm-shine"/><path class="f54t84bmp wm-shine"/></g>`,
		"fallback": "withicons-valentine:lamp-floor",
	});
}

export default Component;
