import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/x/xhfkxpxuw.css';
import '../../css/q/qbwzj0b9u.css';
import '../../css/i/iek24h2lc.css';
import '../../css/m/m2iof_zzj.css';
import '../../css/y/yerbt8ynf.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGEKZgGbcP" cx="6.64" cy="10.42" r="16.42" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="wm-shadow xhfkxpxuw"/><path fill="url(#SVGDCUexbkg)" class="qbwzj0b9u wm-a"/><path fill="url(#SVGEKZgGbcP)" class="iek24h2lc wm-k"/><path class="m2iof_zzj wm-deco"/><path class="wm-deco yerbt8ynf"/></g>`,
		"fallback": "withicons-rangoli:signal-high",
	});
}

export default Component;
