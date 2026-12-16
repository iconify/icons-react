import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/i/iqm68mbdu.css';
import '../../css/b/bz1pvj5iw.css';
import '../../css/p/p7wzubc7q.css';
import '../../css/u/un27p_bvi.css';
import '../../css/i/i1hw95bnc.css';
import '../../css/d/dhij1nbhh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGFXzhPeEy" x1="10" x2="14" y1="1.52" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="iqm68mbdu wm-k"/><path class="bz1pvj5iw wm-deco"/><path fill="url(#SVGFXzhPeEy)" class="p7wzubc7q wm-k"/><path class="un27p_bvi wm-shadow"/><path class="i1hw95bnc wm-shine"/><path class="dhij1nbhh wm-shine"/></g>`,
		"fallback": "withicons-valentine:boxing-glove",
	});
}

export default Component;
