import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/k/ka05t0bps.css';
import '../../css/r/rw_gpiy_h.css';
import '../../css/m/mx66r9q5s.css';
import '../../css/t/ts3f4uboj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGkpFRGOHv" cx="8.17" cy="18.83" r="15.81" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="ka05t0bps wm-shadow"/><path fill="url(#SVGkpFRGOHv)" class="rw_gpiy_h wm-k"/><path class="mx66r9q5s wm-deco"/><path class="ts3f4uboj wm-deco"/></g>`,
		"fallback": "withicons-rangoli:signal-zero",
	});
}

export default Component;
