import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/k/kt0c583pp.css';
import '../../css/c/cah0blg2f.css';
import '../../css/j/jk05uqbso.css';
import '../../css/e/e-nterrhx.css';
import '../../css/a/ama0bnbkd.css';
import '../../css/w/wkyoedcqj.css';
import '../../css/s/sse8enbht.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG0CEAfc5L" x1="10" x2="14" y1="1.51" y2="22.42" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="kt0c583pp wm-k"/><path class="cah0blg2f wm-deco"/><path class="jk05uqbso wm-k"/><path fill="url(#SVG0CEAfc5L)" class="e-nterrhx wm-k"/><path class="ama0bnbkd wm-shadow"/><path class="wkyoedcqj wm-shine"/><path class="sse8enbht wm-shine"/></g>`,
		"fallback": "withicons-valentine:contact-round",
	});
}

export default Component;
