import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/o/o_t2hhb8k.css';
import '../../css/c/c3rrglq4m.css';
import '../../css/r/r63t29ezr.css';
import '../../css/k/k8kiuobey.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG4h3eE1iu" cx="7.2" cy="7.58" r="24.23" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="o_t2hhb8k wm-shadow"/><path fill="url(#SVG4h3eE1iu)" class="c3rrglq4m wm-k"/><path class="r63t29ezr wm-shine"/><path class="k8kiuobey wm-s"/></g>`,
		"fallback": "withicons-rangoli:ticket-check",
	});
}

export default Component;
