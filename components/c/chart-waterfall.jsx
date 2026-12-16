import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/k/k9kxahbot.css';
import '../../css/i/ia-7yvb-t.css';
import '../../css/n/nxmlhnbxd.css';
import '../../css/g/gychhvcal.css';
import '../../css/a/ack5agbkk.css';
import '../../css/h/h7a5t1tta.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGDL2QZdXt" x1="10" x2="14" y1="4.5" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="k9kxahbot wm-k"/><path class="ia-7yvb-t wm-a"/><path class="nxmlhnbxd wm-deco"/><path fill="url(#SVGDL2QZdXt)" class="gychhvcal wm-k"/><path class="ack5agbkk wm-a"/><path class="h7a5t1tta wm-shadow"/></g>`,
		"fallback": "withicons-valentine:chart-waterfall",
	});
}

export default Component;
