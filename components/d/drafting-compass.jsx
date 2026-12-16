import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/v/v269lhbha.css';
import '../../css/x/xx41fgzio.css';
import '../../css/h/hl20uzb9o.css';
import '../../css/f/fkh25jbmh.css';
import '../../css/g/gu7ha_bei.css';
import '../../css/c/cj10fn5_l.css';
import '../../css/q/qn25tac6h.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGBMgeKp9m" x1="10" x2="14" y1="1.51" y2="21.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="v269lhbha wm-k"/><path class="wm-a xx41fgzio"/><path class="hl20uzb9o wm-deco"/><path class="fkh25jbmh wm-k"/><path fill="url(#SVGBMgeKp9m)" class="gu7ha_bei wm-k"/><path class="cj10fn5_l wm-a"/><path class="qn25tac6h wm-shadow"/></g>`,
		"fallback": "withicons-valentine:drafting-compass",
	});
}

export default Component;
