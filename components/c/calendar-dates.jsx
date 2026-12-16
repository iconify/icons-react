import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/r/rn64kfbso.css';
import '../../css/q/qgnv8lb1h.css';
import '../../css/c/c8lesjb7s.css';
import '../../css/d/dp01xpb1v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGIffVac9N" cx="7.64" cy="8.02" r="23.96" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="rn64kfbso wm-shadow"/><path fill="url(#SVGIffVac9N)" class="qgnv8lb1h wm-k"/><path fill="url(#SVGDCUexbkg)" class="c8lesjb7s wm-a"/><path class="dp01xpb1v wm-shine"/></g>`,
		"fallback": "withicons-rangoli:calendar-dates",
	});
}

export default Component;
