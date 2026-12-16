import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/z/z7q768bka.css';
import '../../css/h/hrrfo_32o.css';
import '../../css/y/ymabp6b6h.css';
import '../../css/p/p7shhrbbj.css';
import '../../css/k/ku020t68j.css';
import '../../css/s/s4dqwsbmk.css';
import '../../css/e/elz9hhyns.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGJawSqbnE" cx="7.88" cy="6.46" r="22.52" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="wm-shadow z7q768bka"/><path fill="url(#SVGJawSqbnE)" class="hrrfo_32o wm-k"/><path class="wm-shine ymabp6b6h"/><path class="p7shhrbbj wm-s"/><path class="ku020t68j wm-deco"/><path fill="url(#SVGDCUexbkg)" class="s4dqwsbmk wm-deco"/><path class="elz9hhyns wm-deco"/></g>`,
		"fallback": "withicons-rangoli:music-off",
	});
}

export default Component;
