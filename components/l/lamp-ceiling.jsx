import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/k/kix220z-i.css';
import '../../css/c/c-ksk1bjk.css';
import '../../css/n/n06u5mb1i.css';
import '../../css/i/i5f2vzq-y.css';
import '../../css/n/nk-cuvwzi.css';
import '../../css/z/zzh_o7uhy.css';
import '../../css/t/tzcui1b9g.css';
import '../../css/f/ftdevnbox.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVG9O6llbaj" x1="10" x2="14" y1="1.5" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="kix220z-i wm-k"/><path class="c-ksk1bjk wm-a"/><path class="n06u5mb1i wm-deco"/><path fill="url(#SVG9O6llbaj)" class="i5f2vzq-y wm-k"/><path class="nk-cuvwzi wm-a"/><path class="wm-shadow zzh_o7uhy"/><path class="tzcui1b9g wm-shine"/><path class="ftdevnbox wm-shine"/></g>`,
		"fallback": "withicons-valentine:lamp-ceiling",
	});
}

export default Component;
