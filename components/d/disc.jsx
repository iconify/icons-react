import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/c/cb_78unzp.css';
import '../../css/k/kq1jz0b_a.css';
import '../../css/r/rg5u3ab4c.css';
import '../../css/g/gi0wlrp0c.css';
import '../../css/u/u51ipjv2v.css';
import '../../css/k/k1pzcs8az.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG5NJoebZu" cx="8" cy="7.5" r="16" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGk7lHDcIQ" x1="9" x2="15" y1="9" y2="15" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="cb_78unzp wm-shadow"/><path fill="url(#SVG5NJoebZu)" class="kq1jz0b_a wm-k"/><path fill="url(#SVGk7lHDcIQ)" class="rg5u3ab4c wm-k"/><path class="gi0wlrp0c wm-k"/><path class="u51ipjv2v wm-shine"/><path class="k1pzcs8az wm-deco"/></g>`,
		"fallback": "withicons-rangoli:disc",
	});
}

export default Component;
