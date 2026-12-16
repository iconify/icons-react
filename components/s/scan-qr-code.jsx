import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/h/hu83t6bym.css';
import '../../css/z/z4usx6b2f.css';
import '../../css/z/zgn181brc.css';
import '../../css/s/sl3p-sbly.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGWIPAFndQ" x1="10" x2="14" y1="2" y2="22" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="hu83t6bym wm-k"/><path fill="url(#SVGWIPAFndQ)" class="wm-k z4usx6b2f"/><path class="wm-shadow zgn181brc"/><path class="sl3p-sbly wm-shine"/></g>`,
		"fallback": "withicons-valentine:scan-qr-code",
	});
}

export default Component;
