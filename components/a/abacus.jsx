import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/p/p1prz_p3a.css';
import '../../css/v/vl8peabvy.css';
import '../../css/m/mnfo4971r.css';
import '../../css/g/gyytzlc5m.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGBYveYcEA" cx="7.2" cy="6.74" r="25.91" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="p1prz_p3a wm-shadow"/><path fill="url(#SVGBYveYcEA)" class="vl8peabvy wm-k"/><path class="mnfo4971r wm-shine"/><path class="gyytzlc5m wm-deco"/></g>`,
		"fallback": "withicons-rangoli:abacus",
	});
}

export default Component;
