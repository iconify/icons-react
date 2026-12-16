import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/b/brtldp8_k.css';
import '../../css/a/asbf74b0g.css';
import '../../css/h/heb2w0b9i.css';
import '../../css/p/p7shhrbbj.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG9aYNWdXo" cx="7.36" cy="6.86" r="23.42" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="brtldp8_k wm-shadow"/><path fill="url(#SVG9aYNWdXo)" class="asbf74b0g wm-k"/><path class="heb2w0b9i wm-shine"/><path class="p7shhrbbj wm-s"/></g>`,
		"fallback": "withicons-rangoli:megaphone-off",
	});
}

export default Component;
