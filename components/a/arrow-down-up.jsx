import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/j/jrma3wx4r.css';
import '../../css/l/lz7tj6bbf.css';
import '../../css/u/u73e6o2ib.css';
import '../../css/p/pa-7h7d-z.css';
import '../../css/z/zyhjkob_o.css';
import '../../css/z/zg4c89buj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGModhGeLT" x1="10" x2="14" y1="2.01" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="jrma3wx4r wm-k"/><path class="lz7tj6bbf wm-deco"/><path fill="url(#SVGModhGeLT)" class="u73e6o2ib wm-k"/><path class="pa-7h7d-z wm-shadow"/><path class="wm-shine zyhjkob_o"/><path class="wm-shine zg4c89buj"/></g>`,
		"fallback": "withicons-valentine:arrow-down-up",
	});
}

export default Component;
