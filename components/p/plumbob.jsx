import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/k/kxht82mjx.css';
import '../../css/e/e_igys3gm.css';
import '../../css/v/vpxiv4n9o.css';
import '../../css/l/ldsnthbht.css';
import '../../css/y/y4qhbrbws.css';
import '../../css/q/qfmzolsec.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="kxht82mjx wm-shadow"/><path class="e_igys3gm wm-k"/><path class="vpxiv4n9o wm-k"/><path class="ldsnthbht wm-k"/><path class="wm-shine y4qhbrbws"/><path class="qfmzolsec wm-k"/></g>`,
		"fallback": "withicons-retro:plumbob",
	});
}

export default Component;
