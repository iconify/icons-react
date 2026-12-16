import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/i/iw11z9b-a.css';
import '../../css/r/rqifd0-ev.css';
import '../../css/j/jo0bufbzw.css';
import '../../css/o/ohvou2lvf.css';
import '../../css/h/h9pcysb6c.css';
import '../../css/y/y9gr2oxdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGXIsJXbnG" cx="7.2" cy="6.36" r="23.71" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="iw11z9b-a wm-shadow"/><path fill="url(#SVGXIsJXbnG)" class="rqifd0-ev wm-k"/><path class="jo0bufbzw wm-k"/><path class="ohvou2lvf wm-k"/><path class="h9pcysb6c wm-shine"/><path class="wm-s y9gr2oxdn"/></g>`,
		"fallback": "withicons-rangoli:banknote-arrow-up",
	});
}

export default Component;
