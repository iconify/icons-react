import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/u/ukxlsqsce.css';
import '../../css/g/g8hludj1o.css';
import '../../css/k/kaq-9jb9i.css';
import '../../css/m/m0vccobsi.css';
import '../../css/m/m38tbyp1u.css';
import '../../css/r/rmn7kccvl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVG1DtEedzw" cx="8.3" cy="6.18" r="24.06" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="ukxlsqsce wm-shadow"/><path fill="url(#SVG1DtEedzw)" class="g8hludj1o wm-k"/><path class="kaq-9jb9i wm-shine"/><path class="m0vccobsi wm-deco"/><path fill="url(#SVGDCUexbkg)" class="m38tbyp1u wm-deco"/><path class="rmn7kccvl wm-deco"/></g>`,
		"fallback": "withicons-rangoli:boxing-glove",
	});
}

export default Component;
