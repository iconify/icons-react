import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/h/hvdve98ms.css';
import '../../css/l/la0gbcc9s.css';
import '../../css/c/clag4bcrt.css';
import '../../css/l/lmjf9l25x.css';
import '../../css/g/grfu9g4qm.css';
import '../../css/c/cingmybgg.css';
import '../../css/i/i34zzibvx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGKyDeTbWw" x1="10.24" x2="14.24" y1="4" y2="21.04" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="hvdve98ms wm-k"/><path class="la0gbcc9s wm-deco"/><path class="clag4bcrt wm-k"/><path fill="url(#SVGKyDeTbWw)" class="lmjf9l25x wm-k"/><path class="grfu9g4qm wm-shadow"/><path class="cingmybgg wm-shine"/><path class="i34zzibvx wm-shine"/></g>`,
		"fallback": "withicons-valentine:elephant",
	});
}

export default Component;
