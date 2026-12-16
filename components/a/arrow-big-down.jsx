import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/m/mmpyqwbbw.css';
import '../../css/y/y99-ql-ph.css';
import '../../css/a/ategs-bgr.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGvxmwQbJF" cx="7.64" cy="6.57" r="25.52" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="mmpyqwbbw wm-shadow"/><path fill="url(#SVGvxmwQbJF)" class="wm-k y99-ql-ph"/><path class="ategs-bgr wm-shine"/></g>`,
		"fallback": "withicons-rangoli:arrow-big-down",
	});
}

export default Component;
