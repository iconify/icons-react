import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/u/u1v7e60bv.css';
import '../../css/e/epxp-c6nl.css';
import '../../css/r/r63t29ezr.css';
import '../../css/p/pq7f8ab9a.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG4h3eE1iu" cx="7.2" cy="7.58" r="24.23" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="u1v7e60bv wm-shadow"/><path fill="url(#SVG4h3eE1iu)" class="epxp-c6nl wm-k"/><path class="r63t29ezr wm-shine"/><path class="pq7f8ab9a wm-s"/></g>`,
		"fallback": "withicons-rangoli:tickets-plane",
	});
}

export default Component;
