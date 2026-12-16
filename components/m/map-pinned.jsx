import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/u/umvpisbdm.css';
import '../../css/n/nqni-hr9b.css';
import '../../css/m/m6im18b5x.css';
import '../../css/r/rbb2ksbrs.css';
import '../../css/g/giz5kzbzr.css';
import '../../css/v/vaoauac8g.css';
import '../../css/u/u0_ew2z6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWIPAFndQ" x1="10" x2="14" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="umvpisbdm wm-k"/><path class="nqni-hr9b wm-deco"/><path class="m6im18b5x wm-k"/><path fill="url(#SVGWIPAFndQ)" class="rbb2ksbrs wm-k"/><path class="giz5kzbzr wm-shadow"/><path class="vaoauac8g wm-shine"/><path class="u0_ew2z6g wm-shine"/></g>`,
		"fallback": "withicons-valentine:map-pinned",
	});
}

export default Component;
