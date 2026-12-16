import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/i/i2gr5qb9y.css';
import '../../css/f/fjyvx7f3c.css';
import '../../css/y/y81ck8bnr.css';
import '../../css/x/xdmwxpwnq.css';
import '../../css/c/cdzumj01t.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGFXzhPeEy" x1="10" x2="14" y1="1.52" y2="22.5" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="i2gr5qb9y wm-k"/><path class="fjyvx7f3c wm-deco"/><path class="wm-k y81ck8bnr"/><path fill="url(#SVGFXzhPeEy)" class="wm-k xdmwxpwnq"/><path class="cdzumj01t wm-shadow"/></g>`,
		"fallback": "withicons-valentine:shield-ellipsis",
	});
}

export default Component;
