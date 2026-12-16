import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/a/axq7gs_7c.css';
import '../../css/b/b-tnccb5l.css';
import '../../css/i/iuozlsb3c.css';
import '../../css/q/qkqny8yvr.css';
import '../../css/r/rp_daz_rr.css';
import '../../css/s/slju-jbmg.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG2odD2dVo" x1="10.25" x2="14.25" y1="3.02" y2="21" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="axq7gs_7c wm-k"/><path class="b-tnccb5l wm-s"/><path class="iuozlsb3c wm-deco"/><path fill="url(#SVG2odD2dVo)" class="qkqny8yvr wm-k"/><path class="rp_daz_rr wm-s"/><path class="slju-jbmg wm-shadow"/></g>`,
		"fallback": "withicons-valentine:heading-4",
	});
}

export default Component;
