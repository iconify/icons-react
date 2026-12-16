import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/s/sv0c39bkq.css';
import '../../css/o/ot_1jemuk.css';
import '../../css/k/kwzmn2zav.css';
import '../../css/k/kzmmz7buv.css';
import '../../css/m/mqvnoygrm.css';
import '../../css/o/osf8wi78e.css';
import '../../css/p/prz0eck7p.css';
import '../../css/y/y0mz9tb8y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><defs><linearGradient id="SVGCxoKlcQk" x1="10" x2="14" y1="1.76" y2="22.49" gradientUnits="userSpaceOnUse"><stop offset="0" class="sv0c39bkq"/><stop offset=".4" class="sv0c39bkq"/><stop offset="1" class="ot_1jemuk"/></linearGradient></defs><path class="kwzmn2zav wm-k"/><path class="kzmmz7buv wm-a"/><path class="mqvnoygrm wm-deco"/><path fill="url(#SVGCxoKlcQk)" class="osf8wi78e wm-k"/><path class="prz0eck7p wm-a"/><path class="wm-shadow y0mz9tb8y"/></g>`,
		"fallback": "withicons-valentine:crutch",
	});
}

export default Component;
