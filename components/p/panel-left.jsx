import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/p/pgqql6bua.css';
import '../../css/n/np49-gpai.css';
import '../../css/q/qpkhh7b3c.css';
import '../../css/d/d5we7ybdi.css';
import '../../css/o/o_t0dvbvu.css';
import '../../css/k/kzn1-gj-w.css';
import '../../css/q/q9f9w4g6z.css';
import '../../css/e/ex0yxzbwx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><radialGradient id="SVGU00zieBw" cx="7.64" cy="6.46" r="25.2" gradientUnits="userSpaceOnUse"><stop offset="0" class="pgqql6bua"/><stop offset=".3" class="pgqql6bua"/><stop offset="1" class="np49-gpai"/></radialGradient><linearGradient id="SVGDCUexbkg" x1="4" x2="20" y1="3" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="qpkhh7b3c"/><stop offset="1" class="d5we7ybdi"/></linearGradient></defs><path class="o_t0dvbvu wm-shadow"/><path fill="url(#SVGDCUexbkg)" class="kzn1-gj-w wm-a"/><path fill="url(#SVGU00zieBw)" class="q9f9w4g6z wm-k"/><path class="ex0yxzbwx wm-shine"/></g>`,
		"fallback": "withicons-rangoli:panel-left",
	});
}

export default Component;
