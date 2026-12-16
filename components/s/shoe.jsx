import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/l/l2n7habae.css';
import '../../css/x/xgf__f7qa.css';
import '../../css/d/dzmbr8fbl.css';
import '../../css/p/pd3ck1bry.css';
import '../../css/f/fvnb_bcfx.css';
import '../../css/a/akbw3db4f.css';
import '../../css/n/nf9wy3dai.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGe6t0MeTg" x1="9.99" x2="13.99" y1="4.5" y2="20.48" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="l2n7habae wm-k"/><path class="wm-deco xgf__f7qa"/><path class="dzmbr8fbl wm-k"/><path fill="url(#SVGe6t0MeTg)" class="pd3ck1bry wm-k"/><path class="fvnb_bcfx wm-shadow"/><path class="akbw3db4f wm-shine"/><path class="nf9wy3dai wm-shine"/></g>`,
		"fallback": "withicons-valentine:shoe",
	});
}

export default Component;
