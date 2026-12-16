import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/t/tqen-u-nb.css';
import '../../css/q/q70kc7b7g.css';
import '../../css/b/b71vtzh-j.css';
import '../../css/z/zdtp54b5b.css';
import '../../css/a/af0n4ab4h.css';
import '../../css/r/rml929bld.css';
import '../../css/d/dwjwajzyb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGNfLaiHdL" x1="10" x2="14" y1="1" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="tqen-u-nb wm-k"/><path class="q70kc7b7g wm-deco"/><path class="b71vtzh-j wm-k"/><path fill="url(#SVGNfLaiHdL)" class="wm-k zdtp54b5b"/><path class="af0n4ab4h wm-shadow"/><path class="rml929bld wm-shine"/><path class="dwjwajzyb wm-shine"/></g>`,
		"fallback": "withicons-valentine:violin",
	});
}

export default Component;
