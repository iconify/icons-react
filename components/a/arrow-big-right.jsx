import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/r/r4tmoccxr.css';
import '../../css/x/xa3tk0b3r.css';
import '../../css/f/fndbs0bvi.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGwLYCRd9N" cx="7.78" cy="6.46" r="25.52" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient></defs><path class="r4tmoccxr wm-shadow"/><path fill="url(#SVGwLYCRd9N)" class="wm-k xa3tk0b3r"/><path class="fndbs0bvi wm-shine"/></g>`,
		"fallback": "withicons-rangoli:arrow-big-right",
	});
}

export default Component;
