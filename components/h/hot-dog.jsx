import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/n/nboyrtb4z.css';
import '../../css/k/kj7sa6bfw.css';
import '../../css/u/u7bb1db2z.css';
import '../../css/a/ar3k_pbls.css';
import '../../css/c/ccrnm2b9h.css';
import '../../css/i/i5p41lthw.css';
import '../../css/y/y4790ebeb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGrRWx5bpa" cx="8" cy="8" r="16" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGv2oIJe6Z" x1="0" x2="0" y1="9.8" y2="14.2" gradientUnits="userSpaceOnUse"><stop offset="0" class="np49-gpai"/><stop offset="1" class="qpkhh7b3c"/></linearGradient></defs><path class="nboyrtb4z wm-shadow"/><path fill="url(#SVGrRWx5bpa)" class="kj7sa6bfw wm-k"/><path class="u7bb1db2z wm-k"/><path fill="url(#SVGv2oIJe6Z)" class="ar3k_pbls wm-a"/><path class="ccrnm2b9h wm-a"/><path fill="url(#SVGrRWx5bpa)" class="i5p41lthw wm-k"/><path class="wm-shine y4790ebeb"/></g>`,
		"fallback": "withicons-rangoli:hot-dog",
	});
}

export default Component;
