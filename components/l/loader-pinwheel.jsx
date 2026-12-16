import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/l/ln7k23zuy.css';
import '../../css/n/njyusmbbq.css';
import '../../css/l/lucoonz_m.css';
import '../../css/x/x77mjccwz.css';
import '../../css/d/dn30nzbok.css';
import '../../css/k/kay8babgp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGuJs2DHoP" x1="9.98" x2="13.98" y1="1.5" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="ln7k23zuy wm-k"/><path class="njyusmbbq wm-deco"/><path fill="url(#SVGuJs2DHoP)" class="lucoonz_m wm-k"/><path class="wm-shadow x77mjccwz"/><path class="dn30nzbok wm-shine"/><path class="kay8babgp wm-shine"/></g>`,
		"fallback": "withicons-valentine:loader-pinwheel",
	});
}

export default Component;
